const DEFAULT_API_URL = 'https://testingmyproject.space'
const ONE_WEEK_IN_SECONDS = 60 * 60 * 24 * 7

const trimTrailingSlash = (value = '') => value.replace(/\/+$/, '')

const configuredApiUrl = trimTrailingSlash(import.meta.env.VITE_API_URL || '')
const apiBaseUrl = configuredApiUrl || (import.meta.env.DEV ? '' : DEFAULT_API_URL)

const buildApiUrl = (endpoint) => {
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  return `${apiBaseUrl}${normalizedEndpoint}`
}

const parseResponseBody = async (response) => {
  const rawBody = await response.text()

  if (!rawBody) {
    return null
  }

  try {
    return JSON.parse(rawBody)
  } catch {
    return { message: rawBody }
  }
}

const setCookie = (name, value) => {
  if (typeof document === 'undefined') {
    return
  }

  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${ONE_WEEK_IN_SECONDS}; SameSite=Lax`
}

export async function apiFetch(endpoint, options = {}) {
  const { headers: customHeaders = {}, ...restOptions } = options

  const response = await fetch(buildApiUrl(endpoint), {
    ...restOptions,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...customHeaders,
    },
  })

  const data = await parseResponseBody(response)

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || `Request failed with status ${response.status}`,
    )
  }

  return data
}

export function persistAuthSession(data) {
  if (typeof window === 'undefined' || !data) {
    return
  }

  if (data.token) {
    window.localStorage.setItem('auth_token', data.token)
    setCookie('auth_token', data.token)
  }

  if (data.user) {
    const serializedUser = JSON.stringify(data.user)

    window.localStorage.setItem('user', serializedUser)
    setCookie('user', serializedUser)
  }
}

export function registerUser({ email, password, name }) {
  return apiFetch('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, name }),
  })
}

export function initOAuth(provider) {
  return apiFetch(`/api/auth/${provider}/init`, {
    method: 'GET',
  })
}
