export const useStats = () => {
  const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const config = useRuntimeConfig()
      const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'
    const authToken = useCookie('auth_token')
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...(options.headers as Record<string, string> || {})
    }

    if (authToken.value) {
      headers['Authorization'] = `Bearer ${authToken.value}`
    }

    const response = await fetch(`${backendUrl}${endpoint}`, {
      ...options,
      headers
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Error server' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  const getDashboardStats = async () => {
    try {
      const data = await apiFetch('/api/stats/dashboard')
      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const getActivityHistory = async (period: string = 'week') => {
    try {
      const data = await apiFetch(`/api/stats/activity?period=${period}`)
      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const getLanguageStats = async () => {
    try {
      const data = await apiFetch('/api/stats/languages')
      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const getTimeStats = async (period: string = 'week') => {
    try {
      const data = await apiFetch(`/api/stats/time?period=${period}`)
      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  return {
    getDashboardStats,
    getActivityHistory,
    getLanguageStats,
    getTimeStats
  }
}

