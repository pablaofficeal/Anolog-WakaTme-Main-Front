import { useEffect, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'

type SettingsState = {
  email: string
  name: string
  newPassword: string
  oldPassword: string
}

type SettingsStatus = {
  message: string
  type: '' | 'error' | 'success'
}

type CurrentUserResponse = {
  email?: string
  name?: string
}

const initialSettingsState: SettingsState = {
  email: '',
  name: '',
  newPassword: '',
  oldPassword: '',
}

const initialStatus: SettingsStatus = {
  message: '',
  type: '',
}

export const useSettingsPage = () => {
  const [settings, setSettings] = useState<SettingsState>(initialSettingsState)
  const [status, setStatus] = useState<SettingsStatus>(initialStatus)
  const [savingName, setSavingName] = useState(false)
  const [savingEmail, setSavingEmail] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)

  const getSettings = async () => {
    try {
      const data = await apiFetch<CurrentUserResponse>('/api/auth/me')

      setSettings((current) => ({
        ...current,
        email: data.email || '',
        name: data.name || '',
        newPassword: '',
        oldPassword: '',
      }))
    } catch {
      setStatus({
        message: 'Loading data error',
        type: 'error',
      })
    }
  }

  const ChangeName = async () => {
    setStatus(initialStatus)

    try {
      setSavingName(true)
      await apiFetch('/api/user/update-name', {
        body: JSON.stringify({ name: settings.name }),
        method: 'PUT',
      })

      setStatus({
        message: 'Name changed successfully',
        type: 'success',
      })
    } catch (error) {
      setStatus({
        message: getErrorMessage(error, 'Failed to update name'),
        type: 'error',
      })
    } finally {
      setSavingName(false)
    }
  }

  const ChangeEmail = async () => {
    setStatus(initialStatus)

    try {
      setSavingEmail(true)
      await apiFetch('/api/user/change-email', {
        body: JSON.stringify({ email: settings.email }),
        method: 'PUT',
      })

      setStatus({
        message: 'Email changed successfully',
        type: 'success',
      })
    } catch (error) {
      setStatus({
        message: getErrorMessage(error, 'Failed to change email'),
        type: 'error',
      })
    } finally {
      setSavingEmail(false)
    }
  }

  const ChangePassword = async () => {
    setStatus(initialStatus)

    if (!settings.oldPassword || !settings.newPassword) {
      setStatus({
        message: 'Please fill in all password fields',
        type: 'error',
      })
      return
    }

    try {
      setSavingPassword(true)
      await apiFetch('/api/change-password', {
        body: JSON.stringify({
          new_password: settings.newPassword,
          old_password: settings.oldPassword,
        }),
        method: 'PUT',
      })

      setSettings((current) => ({
        ...current,
        newPassword: '',
        oldPassword: '',
      }))

      setStatus({
        message: 'Password changed successfully',
        type: 'success',
      })
    } catch (error) {
      setStatus({
        message: getErrorMessage(error, 'Failed to change password'),
        type: 'error',
      })
    } finally {
      setSavingPassword(false)
    }
  }

  useEffect(() => {
    void getSettings()
  }, [])

  return {
    ChangeEmail,
    ChangeName,
    ChangePassword,
    getSettings,
    savingEmail,
    savingName,
    savingPassword,
    setSettings,
    settings,
    status,
  }
}
