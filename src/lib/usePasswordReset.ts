import { useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'

type StatusType = '' | 'error' | 'success'

type ResetResponse = {
  message?: string
}

const REQUEST_ENDPOINTS = [
  '/v1/api/password/reset',
  '/v7/api/v1/api/password/reset',
]

const CONFIRM_ENDPOINTS = [
  '/v1/api/password/reset/confirm',
  '/v7/api/v1/api/password/reset/confirm',
]

const isNotFoundError = (error: unknown) => {
  const message = getErrorMessage(error, '').toLowerCase()
  return message.includes('404') || message.includes('not found')
}

const requestFirstAvailable = async <T>(
  endpoints: string[],
  options: RequestInit,
) => {
  let lastError: unknown = null

  for (const endpoint of endpoints) {
    try {
      return await apiFetch<T>(endpoint, options)
    } catch (error) {
      lastError = error

      if (isNotFoundError(error)) {
        continue
      }

      throw error
    }
  }

  throw lastError ?? new Error('Password reset endpoint is unavailable')
}

export const usePasswordReset = (token: string) => {
  const [confirmPassword, setConfirmPasswordValue] = useState('')
  const [email, setEmailValue] = useState('')
  const [isCompleted, setIsCompleted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [newPassword, setNewPasswordValue] = useState('')
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState<StatusType>('')

  const setEmail = (value: string) => {
    setEmailValue(value)
    setStatusMessage('')
    setStatusType('')
  }

  const setNewPassword = (value: string) => {
    setNewPasswordValue(value)
    setStatusMessage('')
    setStatusType('')
  }

  const setConfirmPassword = (value: string) => {
    setConfirmPasswordValue(value)
    setStatusMessage('')
    setStatusType('')
  }

  const requestReset = async () => {
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      setStatusMessage('Enter the email attached to your account')
      setStatusType('error')
      return
    }

    setIsSubmitting(true)
    setStatusMessage('')
    setStatusType('')

    try {
      const response = await requestFirstAvailable<ResetResponse>(REQUEST_ENDPOINTS, {
        body: JSON.stringify({ email: trimmedEmail }),
        method: 'POST',
      })

      setStatusMessage(
        response.message || 'If this email is registered, a reset link has been sent',
      )
      setStatusType('success')
    } catch (error) {
      setStatusMessage(getErrorMessage(error, 'Failed to send reset link'))
      setStatusType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const confirmReset = async () => {
    const normalizedToken = token.trim()

    if (!normalizedToken) {
      setStatusMessage('Reset token is missing')
      setStatusType('error')
      return
    }

    if (!newPassword || !confirmPassword) {
      setStatusMessage('Fill in both password fields')
      setStatusType('error')
      return
    }

    if (newPassword.length < 8) {
      setStatusMessage('Password must be at least 8 characters')
      setStatusType('error')
      return
    }

    if (newPassword !== confirmPassword) {
      setStatusMessage('Passwords do not match')
      setStatusType('error')
      return
    }

    setIsSubmitting(true)
    setStatusMessage('')
    setStatusType('')

    try {
      const response = await requestFirstAvailable<ResetResponse>(CONFIRM_ENDPOINTS, {
        body: JSON.stringify({
          new_password: newPassword,
          token: normalizedToken,
        }),
        method: 'POST',
      })

      setConfirmPasswordValue('')
      setIsCompleted(true)
      setNewPasswordValue('')
      setStatusMessage(response.message || 'Password has been successfully changed')
      setStatusType('success')
    } catch (error) {
      setStatusMessage(getErrorMessage(error, 'Failed to reset password'))
      setStatusType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    confirmPassword,
    confirmReset,
    email,
    isCompleted,
    isSubmitting,
    newPassword,
    requestReset,
    setConfirmPassword,
    setEmail,
    setNewPassword,
    statusMessage,
    statusType,
  }
}
