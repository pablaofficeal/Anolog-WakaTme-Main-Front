import type { FC } from 'react'
import type { Notification } from '../../lib/getmynotifications'

type NotificationDetailProps = {
  notification: Notification | null
  onBack: () => void
  onMarkAsRead: (id: number) => void
}

const NotificationDetail: FC<NotificationDetailProps> = ({ notification, onBack, onMarkAsRead }) => {
  if (!notification) {
    return (
      <div className="notification-detail-empty">
        <p>Select a notification to view its content</p>
      </div>
    )
  }

  const handleOpen = () => {
    if (!notification.is_read) {
      onMarkAsRead(notification.id)
    }
  }

  return (
    <div className="notification-detail" onMouseEnter={handleOpen}>
      <button className="notification-detail__back" onClick={onBack}>
        ← Back to list
      </button>
      <div className="notification-detail__header">
        <h2>{notification.title}</h2>
        <div className="notification-detail__date">
          {new Date(notification.created_at).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
      <div className="notification-detail__content">
        <p>{notification.message}</p>
      </div>
    </div>
  )
}

export default NotificationDetail