import { useCallback, useEffect, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import { useAuth } from './useAuth'

export type Notification = {
  id: number
  title: string
  message: string
  created_at: string
  updated_at: string | null
}

export const getMyAllNotifications = async (): Promise<Notification[]> => {
  try {
    const data = await apiFetch<Notification[] | { notifications?: Notification[] }>(
      '/v10/api/v1/api/get/my/all/notifications/'
    )
    if (Array.isArray(data)) {
      return data
    }

    if (data && typeof data === 'object' && Array.isArray(data.notifications)) {
      return data.notifications
    }

    return []
  } catch (error) {
    console.error('Failed to fetch notifications:', error)
    throw error
  }
}

export const useNotifications = () => {
  const { isAuthenticated } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) {
      setNotifications([])
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const data = await getMyAllNotifications()
      setNotifications(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load notifications'))
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated])

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  return {
    notifications,
    isLoading,
    error,
    refetch: fetchNotifications,
  }
}