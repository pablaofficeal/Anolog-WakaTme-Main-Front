import { useState } from 'react'
import type { FC } from 'react'
import NotificationsTabs from './NotificationsTabs'
import NotificationListItem from './NotificationListItem'
import NotificationDetail from './NotificationDetail'
import { useNotifications, type Notification } from '../../lib/getmynotifications'

const NotificationsPageContent: FC = () => {
  const { notifications, isLoading, error, markAsRead, markAllAsRead, unreadCount } = useNotifications()
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all')
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)

  const filteredNotifications = notifications.filter(notif => {
    if (activeTab === 'unread') return !notif.is_read
    return true
  })

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification)
    if (!notification.is_read) {
      markAsRead(notification.id)
    }
  }

  const handleBack = () => {
    setSelectedNotification(null)
  }

  if (error) {
    return <div className="error-message">{error}</div>
  }

  if (isLoading) {
    return <p>Loading notifications...</p>
  }

  if (notifications.length === 0) {
    return <p>You have no notifications yet.</p>
  }

  return (
    <div className="notifications-layout">
      <div className="notifications-sidebar">
        <NotificationsTabs 
          activeTab={activeTab} 
          unreadCount={unreadCount} 
          onTabChange={setActiveTab} 
        />
        <div className="notifications-list">
          {filteredNotifications.map((notif) => (
            <NotificationListItem
              key={notif.id}
              notification={notif}
              isSelected={selectedNotification?.id === notif.id}
              onClick={() => handleNotificationClick(notif)}
            />
          ))}
        </div>
      </div>
      <div className="notifications-main">
        <NotificationDetail 
          notification={selectedNotification} 
          onBack={handleBack}
          onMarkAsRead={markAsRead}
        />
      </div>
    </div>
  )
}

export default NotificationsPageContent