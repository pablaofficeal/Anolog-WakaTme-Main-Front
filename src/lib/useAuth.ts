export const useAuth = () => {
  const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 * 7 }) 
  const user = useCookie('user', { maxAge: 60 * 60 * 24 * 7 })
  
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
      headers,
      credentials: 'include'
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Error server' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  const isAuthenticated = computed(() => !!token.value)

  const login = async (email: string, password: string) => {
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })

      token.value = data.token
      user.value = data.user

      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const register = async (email: string, password: string, name: string) => {
    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, name })
      })

      token.value = data.token
      user.value = data.user

      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
      sessionStorage.removeItem('auth_token')
      sessionStorage.removeItem('user')
      
      Object.keys(localStorage).forEach(key => {
        if (key.includes('auth') || key.includes('token') || key.includes('user')) {
          localStorage.removeItem(key)
        }
      })
      Object.keys(sessionStorage).forEach(key => {
        if (key.includes('auth') || key.includes('token') || key.includes('user')) {
          sessionStorage.removeItem(key)
        }
      })
    }
    
    token.value = null
    user.value = null
    
    const tokenCookie = useCookie('auth_token', { 
      maxAge: -1,
      sameSite: 'lax',
      secure: false
    })
    const userCookie = useCookie('user', { 
      maxAge: -1,
      sameSite: 'lax',
      secure: false
    })
    tokenCookie.value = null
    userCookie.value = null
    
    if (typeof document !== 'undefined') {
      document.cookie = 'auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      document.cookie = 'user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      const hostname = window.location.hostname
      document.cookie = `auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${hostname};`
      document.cookie = `user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${hostname};`
    }
    
    const isAuth = useState('isAuthenticated')
    if (isAuth) {
      isAuth.value = false
    }
    
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    } else {
      navigateTo('/login')
    }
  }

  const getCurrentUser = async () => {
    try {
      const data = await apiFetch('/api/auth/me')
      user.value = data
      return { success: true, data }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const initOAuth = async (provider: 'github' | 'google' | 'telegram') => {
    try {
      const config = useRuntimeConfig()
      const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'
      
      if (provider === 'telegram') {
        const response = await fetch(`${backendUrl}/api/auth/telegram/init`, {
          method: 'GET',
          headers: {
            'ngrok-skip-browser-warning': 'true'
          },
          credentials: 'include'
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Error server' }))
          throw new Error(errorData.error || errorData.message || `HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        if (data.bot_username && data.callback_url) {
          initTelegramWidget(data.bot_username, data.callback_url, data.domain)
        } else {
          throw new Error('Error get data for Telegram')
        }
        return { success: true, data }
      } else {
        const response = await fetch(`${backendUrl}/api/auth/${provider}/init`, {
          method: 'GET',
          headers: {
            'ngrok-skip-browser-warning': 'true'
          },
          credentials: 'include'
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ message: 'Error server' }))
          throw new Error(errorData.error || errorData.message || `HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        if (data.auth_url) {
          window.location.href = data.auth_url
        }
        return { success: true, data }
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const initTelegramWidget = (botUsername: string, callbackUrl: string, domain?: string) => {
    const currentDomain = window.location.hostname
    
    if (!document.getElementById('telegram-login-script')) {
      const script = document.createElement('script')
      script.id = 'telegram-login-script'
      script.src = 'https://telegram.org/js/telegram-widget.js?22'  
      script.async = true
      document.body.appendChild(script)
    }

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

    const pageOrigin = window.location.origin
    const hostname = window.location.hostname
    
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      alert('Error: Telegram Login Widget not works on localhost. Use public domain (ngrok, devtunnels and etc.)')
      return
    }
    
    
    if ((window as any).onTelegramAuth) {
      delete (window as any).onTelegramAuth
    }
    
    ;(window as any).onTelegramAuth = async (user: any) => {
      
      if (!user || !user.id) {
        alert('Error: Invalid data from Telegram')
        if (widgetContainer) {
          widgetContainer.remove()
        }
        return
      }
      
      
      if (widgetContainer) {
        widgetContainer.remove()
      }
      
      const params = new URLSearchParams({
        id: user.id.toString(),
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        username: user.username || '',
        photo_url: user.photo_url || '',
        auth_date: user.auth_date.toString(),
        hash: user.hash || ''
      })
      
      const config = useRuntimeConfig()
      const router = useRouter()
      const frontendUrl = window.location.origin
      const frontendCallbackUrl = `/api/auth/telegram/callback?${params.toString()}`
      
      
      try {
        await navigateTo(frontendCallbackUrl)
      } catch (error) {
        console.error('❌ [Telegram Auth] Error redirect through navigateTo:', error)
        window.location.href = `${frontendUrl}${frontendCallbackUrl}`
      }
      
    }
    
    
    const widgetScript = document.createElement('script')
    widgetScript.async = true
    widgetScript.src = 'https://telegram.org/js/telegram-widget.js?22'
    widgetScript.setAttribute('data-telegram-login', botUsername)
    widgetScript.setAttribute('data-size', 'large')
    widgetScript.setAttribute('data-onauth', 'onTelegramAuth')
    widgetScript.setAttribute('data-request-access', 'write')
    
    widgetScript.onload = () => {
    }
    
    widgetScript.onerror = (error) => {
    }
    
    widgetContainer.appendChild(widgetScript)
    
    setTimeout(() => {
      const widgetIframe = widgetContainer.querySelector('iframe')
      if (!widgetIframe) {
      }
    }, 3000)
    
    window.addEventListener('message', (event) => {
      if (event.origin !== 'https://oauth.telegram.org') {
        return
      }
      
      let data = event.data
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch (e) {
          return
        }
      }
      
      if (data && data.event === 'auth_user' && data.auth_data) {
        const userData = {
          id: data.auth_data.id,
          first_name: data.auth_data.first_name || '',
          last_name: data.auth_data.last_name || '',
          username: data.auth_data.username || '',
          photo_url: data.auth_data.photo_url || '',
          auth_date: data.auth_data.auth_date,
          hash: data.auth_data.hash || ''
        }
        
        if ((window as any).onTelegramAuth) {
          ;(window as any).onTelegramAuth(userData)
        }
      }
    })
    
  }

  return {
    isAuthenticated,
    user: readonly(user),
    token: readonly(token),
    apiFetch,
    login,
    register,
    logout,
    getCurrentUser,
    initOAuth
  }
}

