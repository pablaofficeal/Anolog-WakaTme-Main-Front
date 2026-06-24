import type { FC } from 'react'
import type { Notification } from '../../lib/getmynotifications'

type NotificationDetailProps = {
  notification: Notification | null
  onBack: () => void
  onMarkAsRead: (id: number) => void
}

const NotificationDetail: FC<NotificationDetailProps> = ({ notification, onBack, onMarkAsRead }) => {
  if (!notification) return null

  const handleOpen = () => {
    if (!notification.is_read) onMarkAsRead(notification.id)
  }

  return (
    <div className="nd-card" onMouseEnter={handleOpen}>
      <div className="nd-card__header">
        <h1 className="nd-card__title">{notification.title}</h1>
        <div className="nd-card__meta">
          <span className="nd-card__date">
            {new Date(notification.created_at).toLocaleDateString('en-US', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>
      <div className="nd-card__body">
        <p>{notification.message}</p>
      </div>
    </div>
  )
}

export default NotificationDetail