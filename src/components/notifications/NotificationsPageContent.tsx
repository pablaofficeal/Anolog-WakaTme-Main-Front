import { useState } from 'react'
import type { FC } from 'react'
import NotificationsTabs from './NotificationsTabs'
import NotificationListItem from './NotificationListItem'
import { useNotifications } from '../../lib/getmynotifications'

const NotificationsPageContent: FC = () => {
  const { notifications, isLoading, error, markAsRead, unreadCount } = useNotifications()
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all')

  const filteredNotifications = notifications.filter(notif => {
    if (activeTab === 'unread') return !notif.is_read
    return true
  })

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
    <div className="notifications-full-layout">
      <NotificationsTabs 
        activeTab={activeTab} 
        unreadCount={unreadCount} 
        onTabChange={setActiveTab} 
      />
      <div className="notifications-list-grid">
        {filteredNotifications.map((notif) => (
          <NotificationListItem
            key={notif.id}
            notification={notif}
          />
        ))}
      </div>
    </div>
  )
}

export default NotificationsPageContent