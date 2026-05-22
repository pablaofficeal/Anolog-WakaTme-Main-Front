import { Link } from 'react-router-dom'
import type { FC } from 'react'
import type { Notification } from '../../lib/getmynotifications'

type NotificationListItemProps = {
  notification: Notification
}

const NotificationListItem: FC<NotificationListItemProps> = ({ notification }) => {
  return (
    <Link
      to={`/notifications/${notification.id}`}
      className={`notification-list-item ${!notification.is_read ? 'unread' : ''}`}
    >
      <div className="notification-list-item__content">
        <h3>{notification.title}</h3>
        <p>{notification.message.slice(0, 80)}...</p>
        <small>
          {new Date(notification.created_at).toLocaleDateString('en-US', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          })}
        </small>
      </div>
    </Link>
  )
}

export default NotificationListItem