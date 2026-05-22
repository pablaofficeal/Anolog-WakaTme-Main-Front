import { useCallback, useEffect, useState } from 'react'
import { apiFetch, getErrorMessage } from './useApi'
import { useAuth } from './useAuth'

export type Notification = {
  id: number
  title: string
  message: string
  created_at: string
  updated_at: string | null
  // можно добавить позже: isRead, type, link и т.д.
}

type NotificationsResponse = {
  notifications?: Notification[]
  [key: string]: unknown
}

const NOTIFICATIONS_ENDPOINT = '/v10/api/v1/api/get/my/all/notifications/'
const NOTIFICATION_BY_ID_ENDPOINT = '/v10/api/v1/api/get/my/notification/by/id/'

export const getMyAllNotifications = async (): Promise<Notification[]> => {
  const data = await apiFetch<NotificationsResponse>(NOTIFICATIONS_ENDPOINT)
  return Array.isArray(data.notifications) ? data.notifications : []
}

export const getMyNotificationById = async (id: number | string): Promise<Notification | null> => {
  try {
    const data = await apiFetch<Notification>(`${NOTIFICATION_BY_ID_ENDPOINT}${id}`)
    return data
  } catch (error) {
    if (getErrorMessage(error).includes('404')) {
      return null
    }
    throw error
  }
}

// ==================== Основной хук ====================

export const useNotifications = (enabled = true) => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string>('')

  const fetchNotifications = useCallback(async (silent = false) => {
    if (!enabled || !user) {
      setNotifications([])
      setIsLoading(false)
      return
    }

    if (!silent) setIsLoading(true)
    setError('')

    try {
      const data = await getMyAllNotifications()
      setNotifications(data)
    } catch (err) {
      const message = getErrorMessage(err, 'Не удалось загрузить уведомления')
      setError(message)
      console.error('Notifications fetch error:', err)
    } finally {
      if (!silent) setIsLoading(false)
    }
  }, [enabled, user])

  // Первоначальная загрузка
  useEffect(() => {
    void fetchNotifications()
  }, [fetchNotifications])

  const refetch = useCallback(() => fetchNotifications(false), [fetchNotifications])

  const markAsRead = useCallback(async (id: number) => {
    // Пока заглушка — если потом добавишь endpoint
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, /* isRead: true */ } : n)
    )
  }, [])

  const removeNotification = useCallback((id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  return {
    notifications,
    isLoading,
    error,
    refetch,
    markAsRead,
    removeNotification,
    hasUnread: notifications.length > 0, // можно улучшить потом
  }
}