import { useState, useCallback, useEffect } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import { useAuth } from './useAuth'

export type Notification = {
  id: number
  title: string
  message: string
  created_at: string
  updated_at: string | null
  is_read: boolean
}

export const getMyAllNotifications = async (): Promise<Notification[]> => {
  try {
    const data = await apiFetch<Notification[] | { notifications?: Notification[] }>(
      '/v10/api/v1/api/get/my/all/notifications/'
    )
    if (Array.isArray(data)) {
      return data.map(n => ({ ...n, is_read: n.is_read ?? false }))
    }

    if (data && typeof data === 'object' && Array.isArray(data.notifications)) {
      return data.notifications.map(n => ({ ...n, is_read: n.is_read ?? false }))
    }

    return []
  } catch (error) {
    console.error('Failed to fetch notifications:', error)
    throw error
  }
}

// Только локальное управление (API на бэкенде не поддерживает эти действия, поэтому изменения только на клиенте)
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

  const handleMarkAsRead = useCallback(async (id: number) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, is_read: true } : n
    ))
  }, [])

  const handleMarkAllAsRead = useCallback(async () => {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
  }, [])
 
  const handleDelete = useCallback(async (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  return {
    notifications,
    isLoading,
    error,
    refetch: fetchNotifications,
    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,
    unreadCount: notifications.filter(n => !n.is_read).length
  }
}