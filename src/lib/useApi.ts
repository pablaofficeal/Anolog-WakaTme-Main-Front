/// <reference types="vite/client" />

const DEFAULT_API_URL = 'https://testingmyproject.space'
declare const __TURNSTILE_SITE_KEY__: string

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string
    readonly VITE_TURNSTILE_SITE_KEY?: string
  }
}

type CookieSameSite = 'lax' | 'strict' | 'none'

type CookieOptions = {
  domain?: string
  expires?: Date
  maxAge?: number
  path?: string
  sameSite?: CookieSameSite
  secure?: boolean
}

type ErrorPayload = {
  error?: string
  message?: string
}

const normalizeEndpoint = (endpoint: string) =>
  endpoint.startsWith('/') ? endpoint : `/${endpoint}`

const formatSameSite = (sameSite: CookieSameSite) =>
  sameSite.charAt(0).toUpperCase() + sameSite.slice(1)

export const getBackendUrl = () =>
  (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '')

export const getTurnstileSiteKey = () =>
  (__TURNSTILE_SITE_KEY__ || '').trim()

export const getErrorMessage = (
  error: unknown,
  fallback = 'Unknown error',
): string => {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}

export const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') {
    return null
  }

  const cookiePrefix = `${name}=`
  const match = document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(cookiePrefix))

  if (!match) {
    return null
  }

  return decodeURIComponent(match.slice(cookiePrefix.length))
}

export const readJsonCookie = <T>(name: string): T | null => {
  const value = getCookie(name)

  if (!value) {
    return null
  }

  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

export const setCookie = (
  name: string,
  value: string,
  options: CookieOptions = {},
): void => {
  if (typeof document === 'undefined') {
    return
  }

  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `path=${options.path ?? '/'}`,
  ]

  if (typeof options.maxAge === 'number') {
    parts.push(`max-age=${options.maxAge}`)
  }

  if (options.expires) {
    parts.push(`expires=${options.expires.toUTCString()}`)
  }

  if (options.sameSite) {
    parts.push(`SameSite=${formatSameSite(options.sameSite)}`)
  }

  if (options.secure) {
    parts.push('Secure')
  }

  if (options.domain) {
    parts.push(`domain=${options.domain}`)
  }

  document.cookie = parts.join('; ')
}

export const deleteCookie = (
  name: string,
  options: Pick<CookieOptions, 'domain' | 'path'> = {},
): void => {
  setCookie(name, '', {
    ...options,
    expires: new Date(0),
    maxAge: 0,
  })
}

export const parseResponseBody = async <T>(response: Response): Promise<T | null> => {
  const raw = await response.text()

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as T
  } catch {
    return raw as T
  }
}

const getResponseErrorMessage = (
  data: ErrorPayload | string | null,
  status: number,
): string => {
  if (typeof data === 'string' && data) {
    return data
  }

  if (data && typeof data === 'object') {
    return data.message || data.error || `HTTP error! status: ${status}`
  }

  return `HTTP error! status: ${status}`
}

export const apiFetch = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(options.headers ?? {})
  const token = getCookie('auth_token')
  const user = readJsonCookie<Record<string, unknown>>('user')
  const requestUrl = `${getBackendUrl()}${normalizeEndpoint(endpoint)}`

  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  headers.set('ngrok-skip-browser-warning', 'true')

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const userId = user && typeof user === 'object' ? (user.uuid || user.id) : null
  if (userId != null && !headers.has('id')) {
    headers.set('id', String(userId))
  }

  const response = await fetch(requestUrl, {
    ...options,
    headers,
    credentials: options.credentials ?? 'include',
  })

  const data = await parseResponseBody<T | ErrorPayload | string>(response)

  if (!response.ok) {
    throw new Error(getResponseErrorMessage(data as ErrorPayload | string | null, response.status))
  }

  return (data ?? {}) as T
}

export const useApi = () => ({
  apiFetch,
  backendUrl: getBackendUrl(),
})