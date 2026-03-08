export const useApi = () => {
  const config = useRuntimeConfig()
  const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'

  const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const token = useCookie('auth_token')
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...(options.headers as Record<string, string> || {})
    }

    if (token.value) {
      headers['Authorization'] = `Bearer ${token.value}`
    }

    const response = await fetch(`${backendUrl}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include' 
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Ошибка сервера' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  return {
    apiFetch,
    backendUrl
  }
}

