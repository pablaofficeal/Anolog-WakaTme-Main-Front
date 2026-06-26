import { useState } from 'react'
import {
  apiFetch,
  deleteCookie,
  getBackendUrl,
  getCookie,
  getErrorMessage,
  readJsonCookie,
  setCookie,
} from '../useApi'
import { API_CONFIG } from '../configs/api'

export const AUTH_COOKIE_MAX_AGE = 60 * 60 * 24 * 7

export type OAuthProvider = 'github' | 'google' | 'telegram'

export type AuthUser = Record<string, unknown>

export type AuthResponse = {
  token?: string
  user?: AuthUser
}

export type AuthResult<T> =
  | { data: T; success: true }
  | { error: string; success: false }

type OAuthInitResponse = {
  auth_url?: string
  bot_username?: string
  callback_url?: string
  domain?: string
}

type TelegramAuthUser = {
  auth_date: number | string
  first_name?: string
  hash?: string
  id: number | string
  last_name?: string
  photo_url?: string
  username?: string
}

declare global {
  interface Window {
    __telegramAuthMessageHandler__?: (event: MessageEvent) => void
    onTelegramAuth?: (user: TelegramAuthUser) => Promise<void> | void
  }
}

const getIsSecure = () =>
  typeof window !== 'undefined' && window.location.protocol === 'https:'

const persistAuthCookies = (data: AuthResponse) => {
  if (data.token) {
    setCookie('auth_token', data.token, {
      maxAge: AUTH_COOKIE_MAX_AGE,
      sameSite: 'lax',
      secure: getIsSecure(),
    })
  }

  if (data.user) {
    setCookie('user', JSON.stringify(data.user), {
      maxAge: AUTH_COOKIE_MAX_AGE,
      sameSite: 'lax',
      secure: getIsSecure(),
    })
  }
}

const clearStorageBucket = (storage: Storage) => {
  const keysToRemove: string[] = []

  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index)

    if (key && (key.includes('auth') || key.includes('token') || key.includes('user'))) {
      keysToRemove.push(key)
    }
  }

  keysToRemove.forEach((key) => storage.removeItem(key))
}

const clearAuthPersistence = () => {
  if (typeof window === 'undefined') {
    return
  }

  localStorage.removeItem('auth_token')
  localStorage.removeItem('user')
  sessionStorage.removeItem('auth_token')
  sessionStorage.removeItem('user')

  clearStorageBucket(localStorage)
  clearStorageBucket(sessionStorage)

  deleteCookie('auth_token')
  deleteCookie('user')

  const hostname = window.location.hostname

  if (hostname) {
    deleteCookie('auth_token', { domain: hostname })
    deleteCookie('user', { domain: hostname })
  }
}

export const handleOAuthProviderCallback = (
  provider: Exclude<OAuthProvider, 'telegram'>,
  params: URLSearchParams,
) => {
  const errorParam = params.get('error')
  const code = params.get('code')

  if (errorParam) {
    return {
      error: errorParam,
      success: false,
    } satisfies AuthResult<never>
  }

  if (!code) {
    return {
      error: 'no_code',
      success: false,
    } satisfies AuthResult<never>
  }

  const redirectUrl = `${getBackendUrl()}/api/auth/${provider}/callback?code=${encodeURIComponent(code)}`

  if (typeof window !== 'undefined') {
    window.location.href = redirectUrl
  }

  return {
    data: { redirectUrl },
    success: true,
  } satisfies AuthResult<{ redirectUrl: string }>
}

export const handleTelegramOAuthCallback = (params: URLSearchParams) => {
  const errorParam = params.get('error')
  const id = params.get('id')
  const firstName = params.get('first_name')
  const authDate = params.get('auth_date')

  if (errorParam) {
    return {
      error: errorParam,
      success: false,
    } satisfies AuthResult<never>
  }

  if (!id || !firstName || !authDate) {
    return {
      error: 'missing_data',
      success: false,
    } satisfies AuthResult<never>
  }

  const backendParams = new URLSearchParams({
    auth_date: authDate,
    first_name: firstName,
    hash: params.get('hash') || '',
    id,
    last_name: params.get('last_name') || '',
    photo_url: params.get('photo_url') || '',
    username: params.get('username') || '',
  })

  const redirectUrl = `${getBackendUrl()}/api/auth/telegram/callback?${backendParams.toString()}`

  if (typeof window !== 'undefined') {
    window.location.href = redirectUrl
  }

  return {
    data: { redirectUrl },
    success: true,
  } satisfies AuthResult<{ redirectUrl: string }>
}

const ensureTelegramWidgetContainer = () => {
  let widgetContainer = document.getElementById('telegram-login-widget')

  if (!widgetContainer) {
    widgetContainer = document.createElement('div')
    widgetContainer.id = 'telegram-login-widget'
    widgetContainer.style.position = 'fixed'
    widgetContainer.style.top = '50%'
    widgetContainer.style.left = '50%'
    widgetContainer.style.transform = 'translate(-50%, -50%)'
    widgetContainer.style.zIndex = '10000'
    widgetContainer.style.background = 'white'
    widgetContainer.style.padding = '20px'
    widgetContainer.style.borderRadius = '8px'
    widgetContainer.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)'
    document.body.appendChild(widgetContainer)
  }

  widgetContainer.innerHTML = ''

  return widgetContainer
}

const initTelegramWidget = (
  botUsername: string,
  _callbackUrl: string,
  _domain?: string,
) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error('Telegram auth is only available in the browser')
  }

  const hostname = window.location.hostname

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    throw new Error(
      'Error: Telegram auth is only available in the browser',
    )
  }

  const widgetContainer = ensureTelegramWidgetContainer()

  window.onTelegramAuth = async (user: TelegramAuthUser) => {
    if (!user || !user.id) {
      throw new Error('Error: Invalid data from Telegram')
    }

    widgetContainer.remove()

    const params = new URLSearchParams({
      auth_date: String(user.auth_date),
      first_name: user.first_name || '',
      hash: user.hash || '',
      id: String(user.id),
      last_name: user.last_name || '',
      photo_url: user.photo_url || '',
      username: user.username || '',
    })

    const redirectUrl = `${getBackendUrl()}/api/auth/telegram/callback?${params.toString()}`
    window.location.href = redirectUrl
  }

  if (window.__telegramAuthMessageHandler__) {
    window.removeEventListener('message', window.__telegramAuthMessageHandler__)
  }

  window.__telegramAuthMessageHandler__ = (event: MessageEvent) => {
    if (event.origin !== 'https://oauth.telegram.org') {
      return
    }

    let payload = event.data

    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload)
      } catch {
        return
      }
    }

    if (payload && payload.event === 'auth_user' && payload.auth_data && window.onTelegramAuth) {
      window.onTelegramAuth({
        auth_date: payload.auth_data.auth_date,
        first_name: payload.auth_data.first_name || '',
        hash: payload.auth_data.hash || '',
        id: payload.auth_data.id,
        last_name: payload.auth_data.last_name || '',
        photo_url: payload.auth_data.photo_url || '',
        username: payload.auth_data.username || '',
      })
    }
  }

  window.addEventListener('message', window.__telegramAuthMessageHandler__)

  const widgetScript = document.createElement('script')
  widgetScript.async = true
  widgetScript.src = 'https://telegram.org/js/telegram-widget.js?22'
  widgetScript.setAttribute('data-telegram-login', botUsername)
  widgetScript.setAttribute('data-size', 'large')
  widgetScript.setAttribute('data-onauth', 'onTelegramAuth(user)')
  widgetScript.setAttribute('data-request-access', 'write')
  widgetContainer.appendChild(widgetScript)
}

export const useAuth = () => {
  const [token, setToken] = useState<string | null>(() => getCookie('auth_token'))
  const [user, setUser] = useState<AuthUser | null>(() => readJsonCookie<AuthUser>('user'))

  const syncAuthState = (data: AuthResponse) => {
    persistAuthCookies(data)
    setToken(data.token ?? null)
    setUser(data.user ?? null)
  }

  const login = async (
    email: string,
    password: string,
    captchaToken: string,
  ): Promise<AuthResult<AuthResponse>> => {
    try {
      const data = await apiFetch<AuthResponse>('/api/auth/login', {
        body: JSON.stringify({ captcha_token: captchaToken, email, password }),
        method: 'POST',
      })

      syncAuthState(data)

      return { data, success: true }
    } catch (error) {
      return {
        error: getErrorMessage(error, 'Login error'),
        success: false,
      }
    }
  }

  const register = async (
    email: string,
    password: string,
    name: string,
    captchaToken: string,
  ): Promise<AuthResult<AuthResponse>> => {
    try {
      const data = await apiFetch<AuthResponse>('/api/auth/register', {
        body: JSON.stringify({ captcha_token: captchaToken, email, name, password }),
        method: 'POST',
      })

      syncAuthState(data)

      return { data, success: true }
    } catch (error) {
      return {
        error: getErrorMessage(error, 'Registration error'),
        success: false,
      }
    }
  }

  const logout = (redirectPath = '/login') => {
    clearAuthPersistence()
    setToken(null)
    setUser(null)
    deleteCookie('Hyjtiejfbgh_session_id')

    if (typeof window !== 'undefined') {
      window.location.href = redirectPath
    }
  }

  const getCurrentUser = async (): Promise<AuthResult<AuthUser>> => {
    try {
      const data = await apiFetch<AuthUser>('/api/auth/me')

      setUser(data)
      setCookie('user', JSON.stringify(data), {
        maxAge: AUTH_COOKIE_MAX_AGE,
        sameSite: 'lax',
        secure: getIsSecure(),
      })

      return { data, success: true }
    } catch (error) {
      return {
        error: getErrorMessage(error, 'Failed to load current user'),
        success: false,
      }
    }
  }

  const initOAuth = async (
    provider: OAuthProvider,
  ): Promise<AuthResult<OAuthInitResponse>> => {
    try {
      if (provider === 'telegram') {
        const data = await apiFetch<OAuthInitResponse>('/api/auth/telegram/init', {
          method: 'GET',
        })

        if (!data.bot_username || !data.callback_url) {
          throw new Error('Error get data for Telegram')
        }

        initTelegramWidget(data.bot_username, data.callback_url, data.domain)
        return { data, success: true }
      }

      const data = await apiFetch<OAuthInitResponse>(`/api/auth/${provider}/init`, {
        method: 'GET',
      })

      if (data.auth_url && typeof window !== 'undefined') {
        window.location.href = data.auth_url
      }

      return { data, success: true }
    } catch (error) {
      return {
        error: getErrorMessage(error, 'Error initializing OAuth'),
        success: false,
      }
    }
  }

  const handleOAuthCallback = (
    provider: Exclude<OAuthProvider, 'telegram'>,
    searchParams = new URLSearchParams(
      typeof window !== 'undefined' ? window.location.search : '',
    ),
  ) => handleOAuthProviderCallback(provider, searchParams)

  const handleTelegramCallback = (
    searchParams = new URLSearchParams(
      typeof window !== 'undefined' ? window.location.search : '',
    ),
  ) => handleTelegramOAuthCallback(searchParams)

  return {
    apiFetch,
    getCurrentUser,
    handleOAuthCallback,
    handleTelegramCallback,
    initOAuth,
    isAuthenticated: Boolean(token),
    login,
    logout,
    register,
    token,
    user,
  }
}