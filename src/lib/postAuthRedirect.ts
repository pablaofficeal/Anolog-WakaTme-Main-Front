const STORAGE_KEY = 'analog_post_auth_redirect'

export const setPostAuthRedirect = (path: string) => {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, path)
  } catch {
  }
}

export const consumePostAuthRedirect = (): string | null => {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    if (value) {
      window.localStorage.removeItem(STORAGE_KEY)
    }
    return value
  } catch {
    return null
  }
}

