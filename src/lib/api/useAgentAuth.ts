import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { apiFetch, getBackendUrl, getErrorMessage } from '../useApi'
import { type OAuthProvider, useAuth } from '../useAuth'
import { consumePostAuthRedirect, setPostAuthRedirect } from '../postAuthRedirect'
import { API_CONFIG } from '../configs/api'

type DeviceAuthStatus = 'pending' | 'authorized' | 'expired' | 'denied'

type DeviceAuthResponse = {
  status: DeviceAuthStatus
  token?: string
}

type DeviceAuthInitResponse = {
  device_code: string
  user_code: string
  verification_url: string
  expires_in: number
  interval: number
}

type UserInfo = {
  avatar: string
  email: string
  name: string
  id?: string
  username?: string
}

const extractUserInfo = (user: Record<string, unknown> | null): UserInfo => {
  if (!user) {
    return { avatar: '', email: '', name: '' }
  }

  const getString = (value: unknown): string =>
    typeof value === 'string' ? value : ''

  return {
    avatar: getString(user.avatar),
    email: getString(user.email),
    id: getString(user.id),
    name: getString(user.name),
    username: getString(user.username),
  }
}

export const useAgentAuth = () => {
  const location = useLocation()
  const { initOAuth, isAuthenticated, user } = useAuth()

  // State
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [authStatus, setAuthStatus] = useState<DeviceAuthStatus>('pending')
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [deviceCode, setDeviceCode] = useState<string>('')
  const [verificationUrl, setVerificationUrl] = useState<string>('')

  // Refs для управления pollингом
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const pollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Extract user code from URL
  const userCode = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('code') || ''
  }, [location.search])

  const userInfo = useMemo(() => extractUserInfo(user), [user])

  const currentUrl = useMemo(
    () => `${location.pathname}${location.search}`,
    [location.pathname, location.search],
  )

  // Очистка сессии
  const clearSession = useCallback(() => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current)
      pollIntervalRef.current = null
    }
    if (pollTimeoutRef.current) {
      clearTimeout(pollTimeoutRef.current)
      pollTimeoutRef.current = null
    }
  }, [])

  // Полинг статуса авторизации девайса
  const pollDeviceAuthStatus = useCallback(
    async (deviceCodeValue: string, expiresIn: number, interval: number) => {
      let pollCount = 0
      const maxPolls = Math.ceil(expiresIn / interval)

      const performPoll = async () => {
        try {
          const baseUrl = getBackendUrl()
          const pollUrl = `${baseUrl}${API_CONFIG.AUTH_ENDPOINTS.AGENT_AUTH_POLL}?device_code=${encodeURIComponent(deviceCodeValue)}`
          
          const response = await fetch(pollUrl, {
            method: 'GET',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
          })

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
          }

          const data = (await response.json()) as DeviceAuthResponse

          if (data.status === 'authorized' && data.token) {
            setAuthStatus('authorized')
            setIsAuthorized(true)
            clearSession()
            return
          }

          if (data.status === 'pending') {
            pollCount++
            if (pollCount < maxPolls) {
              pollTimeoutRef.current = setTimeout(performPoll, interval * 1000)
            } else {
              setAuthStatus('expired')
              setError('Authorization request expired')
              clearSession()
            }
          }
        } catch (err) {
          const errorMsg = getErrorMessage(err, 'Failed to check authorization status')
          setError(errorMsg)
          setAuthStatus('denied')
          clearSession()
        }
      }

      performPoll()
    },
    [clearSession],
  )

  // Инициализация авторизации девайса
  const initializeDeviceAuth = useCallback(async () => {
    setIsLoading(true)
    setError('')
    setAuthStatus('pending')
    setIsAuthorized(false)

    try {
      const baseUrl = getBackendUrl()
      const initUrl = `${baseUrl}${API_CONFIG.AUTH_ENDPOINTS.AGENT_AUTH}`
      
      const response = await fetch(initUrl, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const data = (await response.json()) as DeviceAuthInitResponse

      if (!data.device_code || !data.user_code) {
        throw new Error('Invalid device auth initialization response')
      }

      setDeviceCode(data.device_code)
      setVerificationUrl(data.verification_url)

      // Запускаем полинг
      pollDeviceAuthStatus(
        data.device_code,
        data.expires_in,
        data.interval,
      )
    } catch (err) {
      const errorMsg = getErrorMessage(
        err,
        'Failed to initialize device authorization',
      )
      setError(errorMsg)
      setAuthStatus('denied')
    } finally {
      setIsLoading(false)
    }
  }, [pollDeviceAuthStatus])

  // OAuth авторизация
  const authorizeWithOAuth = useCallback(
    async (provider: OAuthProvider) => {
      setIsLoading(true)
      setError('')

      try {
        setPostAuthRedirect(currentUrl)
        const result = await initOAuth(provider)

        if (!result.success) {
          setError(result.error || `Failed to initialize ${provider} OAuth`)
        }
      } catch (err) {
        setError(
          getErrorMessage(err, `Failed to initialize ${provider} authorization`),
        )
      } finally {
        setIsLoading(false)
      }
    },
    [initOAuth, currentUrl],
  )

  // Подтверждение авторизации девайса при наличии userCode
  const confirmDeviceAuthorization = useCallback(
    async (captchaToken: string) => {
      if (!userCode) {
        setError('Confirmation code (user code) is missing')
        return
      }

      if (!captchaToken) {
        setError('CAPTCHA verification is required')
        return
      }

      setIsLoading(true)
      setError('')

      try {
        const baseUrl = getBackendUrl()
        const authorizeUrl = `${baseUrl}${API_CONFIG.API_CALLBACKS.AGENT_AUTH_AUTHORIZE}`
        
        const response = await fetch(authorizeUrl, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            captcha_token: captchaToken,
            user_code: userCode,
          }),
        })

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        setAuthStatus('authorized')
        setIsAuthorized(true)
      } catch (err) {
        const errorMsg = getErrorMessage(
          err,
          'Failed to authorize device with confirmation code',
        )
        setError(errorMsg)
        setAuthStatus('denied')
      } finally {
        setIsLoading(false)
      }
    },
    [userCode],
  )

  // Обработка редиректа после авторизации
  useEffect(() => {
    if (!isAuthenticated) return
    if (!userCode) return

    const storedRedirect = consumePostAuthRedirect()
    if (storedRedirect && storedRedirect !== currentUrl) {
      window.location.replace(storedRedirect)
    }
  }, [currentUrl, isAuthenticated, userCode])

  // Проверка наличия userCode при загрузке
  useEffect(() => {
    if (!userCode) {
      setError('Confirmation code not found in URL')
      setAuthStatus('pending')
    }
  }, [userCode])

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      clearSession()
    }
  }, [clearSession])

  return {
    // State
    authStatus,
    currentUrl,
    deviceCode,
    error,
    isAuthenticated,
    isAuthorized,
    isLoading,
    userCode,
    userInfo,
    verificationUrl,

    // Methods
    authorizeWithOAuth,
    clearSession,
    confirmDeviceAuthorization,
    initializeDeviceAuth,
  }
}