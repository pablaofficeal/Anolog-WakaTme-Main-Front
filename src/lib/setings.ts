export const useSettingsPage = () => {
  const settings = ref({
    name: '',
    email: '',
    oldPassword: '',
    newPassword: ''
  })

  const status = reactive({
    type: '',
    message: ''
  })

  const savingName = ref(false)
  const savingEmail = ref(false)
  const savingPassword = ref(false)

  const apiFetch = async (endpoint: string, options: RequestInit = {}): Promise<any> => {
    const config = useRuntimeConfig()
    const backendUrl = config.public.apiUrl || 'https://testingmyproject.space'
    const authToken = useCookie('auth_token')

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...(options.headers as Record<string, string> || {})
    }

    if (authToken.value) {
      headers.Authorization = `Bearer ${authToken.value}`
    }

    const response = await fetch(`${backendUrl}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include'
    })

    if (!response.ok) {
      const parsedError = await response.json().catch(() => ({ message: 'Server error' }))
      throw new Error(parsedError.message || parsedError.error || `Error: ${response.status}`)
    }

    return response.json()
  }

  const getSettings = async () => {
    try {
      const data = await apiFetch('/api/auth/me')
      settings.value = {
        name: data.name || '',
        email: data.email || '',
        oldPassword: '',
        newPassword: ''
      }
    } catch {
      status.type = 'error'
      status.message = 'Loading data error'
    }
  }

  const ChangeName = async () => {
    status.message = ''
    try {
      savingName.value = true
      await apiFetch('/api/user/update-name', {
        method: 'PUT',
        body: JSON.stringify({ name: settings.value.name })
      })
      status.type = 'success'
      status.message = 'Name changed successfully'
    } catch (caughtError: any) {
      status.type = 'error'
      status.message = caughtError.message || 'Failed to update name'
    } finally {
      savingName.value = false
    }
  }

  const ChangeEmail = async () => {
    status.message = ''
    try {
      savingEmail.value = true
      await apiFetch('/api/user/change-email', {
        method: 'PUT',
        body: JSON.stringify({ email: settings.value.email })
      })
      status.type = 'success'
      status.message = 'Email changed successfully'
    } catch (caughtError: any) {
      status.type = 'error'
      status.message = caughtError.message || 'Failed to change email'
    } finally {
      savingEmail.value = false
    }
  }

  const ChangePassword = async () => {
    status.message = ''
    if (!settings.value.oldPassword || !settings.value.newPassword) {
      status.type = 'error'
      status.message = 'Please fill in all password fields'
      return
    }

    try {
      savingPassword.value = true
      await apiFetch('/api/change-password', {
        method: 'PUT',
        body: JSON.stringify({
          old_password: settings.value.oldPassword,
          new_password: settings.value.newPassword
        })
      })
      status.type = 'success'
      status.message = 'Password changed successfully'
      settings.value.oldPassword = ''
      settings.value.newPassword = ''
    } catch (caughtError: any) {
      status.type = 'error'
      status.message = caughtError.message || 'Failed to change password'
    } finally {
      savingPassword.value = false
    }
  }

  onMounted(() => {
    getSettings()
  })

  return {
    settings,
    status,
    savingName,
    savingEmail,
    savingPassword,
    ChangeName,
    ChangeEmail,
    ChangePassword
  }
}
