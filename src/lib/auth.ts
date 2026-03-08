export type RegisterPayload = {
  email: string
  name: string
  password: string
}

export type RegisterResponse = {
  error?: string
  message?: string
  token?: string
  user?: unknown
}

const DEFAULT_API_HEADERS: HeadersInit = {
  'Content-Type': 'application/json',
  'ngrok-skip-browser-warning': 'true',
}

const parseJsonSafely = async <T>(response: Response): Promise<T | null> => {
  const raw = await response.text()

  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export const registerUser = async (
  payload: RegisterPayload,
): Promise<RegisterResponse> => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: DEFAULT_API_HEADERS,
    credentials: 'include',
    body: JSON.stringify(payload),
  })

  const data = await parseJsonSafely<RegisterResponse>(response)

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || `Request failed with status ${response.status}`,
    )
  }

  return data ?? {}
}

export const persistAuthSession = (data: RegisterResponse): void => {
  if (typeof window === 'undefined') {
    return
  }

  if (data.token) {
    window.localStorage.setItem('auth_token', data.token)
  }

  if (data.user) {
    window.localStorage.setItem('user', JSON.stringify(data.user))
  }
}
