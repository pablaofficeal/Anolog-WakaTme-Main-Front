import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { consumePostAuthRedirect, setPostAuthRedirect } from './postAuthRedirect'
import { apiFetch, getErrorMessage } from './useApi'
import { type OAuthProvider, useAuth } from './useAuth'

const getStringField = (value: unknown) => (typeof value === 'string' ? value : '')

const getUserLabel = (user: Record<string, unknown> | null) => {
  if (!user) return { avatar: '', email: '', name: '' }
  return {
    avatar: getStringField(user.avatar),
    email: getStringField(user.email),
    name: getStringField(user.name),
  }
}

export const usePluginAuth = () => {
  const location = useLocation()
  const { initOAuth, isAuthenticated, user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [authorized, setAuthorized] = useState(false)

  const userCode = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('code') || ''
  }, [location.search])

  const userLabel = useMemo(() => getUserLabel(user), [user])

  const currentUrl = useMemo(
    () => `${location.pathname}${location.search}`,
    [location.pathname, location.search],
  )

  useEffect(() => {
    setError('')
    setAuthorized(false)

    if (!userCode) {
      setError('Confirmation code not found in URL')
    }
  }, [userCode])

  useEffect(() => {
    if (!isAuthenticated) return
    if (!userCode) return

    const storedRedirect = consumePostAuthRedirect()
    if (storedRedirect && storedRedirect !== currentUrl) {
      window.location.replace(storedRedirect)
    }
  }, [currentUrl, isAuthenticated, userCode])

  const startOAuth = async (provider: OAuthProvider) => {
    setIsLoading(true)
    setError('')

    try {
      setPostAuthRedirect(currentUrl)
      const result = await initOAuth(provider)
      if (!result.success) {
        setError(result.error || 'Error initializing OAuth')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const authorizePlugin = async (captchaToken: string) => {
    if (!userCode) {
      setError('Confirmation code is missing')
      return
    }

    if (!captchaToken) {
      setError('Please complete captcha verification')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      await apiFetch('/api/auth/device/authorize', {
        method: 'POST',
        body: JSON.stringify({ captcha_token: captchaToken, user_code: userCode }),
      })

      setAuthorized(true)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to confirm authorization'))
    } finally {
      setIsLoading(false)
    }
  }

  return {
    authorized,
    authorizePlugin,
    currentUrl,
    error,
    isAuthenticated,
    isLoading,
    startOAuth,
    userCode,
    userLabel,
  }
}