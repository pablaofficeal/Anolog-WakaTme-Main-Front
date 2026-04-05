import { useCallback, useEffect, useMemo, useState } from 'react'
import { getErrorMessage } from './useApi'
import { useAuth } from './useAuth'

export type DeleteAccountStatus =
  | 'none'
  | 'requested'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'cancelled'
  | 'deleted'

const getNumberField = (value: unknown) => {
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export const useDeleteAccount = () => {
  const { apiFetch, user } = useAuth()

  const [deleteStatus, setDeleteStatus] = useState<DeleteAccountStatus>('none')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const userId = useMemo(() => {
    const record = (user ?? {}) as Record<string, unknown>
    return getNumberField(record.id)
  }, [user])

  const refreshDeleteStatus = useCallback(async () => {
    try {
      const result = await apiFetch<{ status?: string }>(
        '/v4/api/v1/api/what/is/my/status/delete/my/account/',
        { method: 'GET' },
      )
      const status = (result?.status || 'none') as DeleteAccountStatus
      setDeleteStatus(status)
    } catch {
      setDeleteStatus('none')
    }
  }, [apiFetch])

  useEffect(() => {
    let isActive = true

    setIsLoading(true)
    void refreshDeleteStatus()
      .catch(() => {})
      .finally(() => {
        if (!isActive) return
        setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [refreshDeleteStatus])

  const startDeleteAccount = useCallback(async () => {
    if (userId == null) {
      setError('User id missing')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      await apiFetch('/v4/api/v1/api/start/users/delete/', {
        method: 'POST',
        body: JSON.stringify({ user_id: userId }),
      })
      await refreshDeleteStatus()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to send delete request'))
    } finally {
      setIsSubmitting(false)
    }
  }, [apiFetch, refreshDeleteStatus, userId])

  const stopDeleteAccount = useCallback(async () => {
    if (userId == null) {
      setError('User id missing')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      await apiFetch('/v4/api/v1/api/stop/delete/my/account/', {
        method: 'POST',
        body: JSON.stringify({ user_id: userId }),
      })
      await refreshDeleteStatus()
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to stop delete request'))
    } finally {
      setIsSubmitting(false)
    }
  }, [apiFetch, refreshDeleteStatus, userId])

  return {
    deleteStatus,
    error,
    isLoading,
    isSubmitting,
    startDeleteAccount,
    stopDeleteAccount,
  }
}
