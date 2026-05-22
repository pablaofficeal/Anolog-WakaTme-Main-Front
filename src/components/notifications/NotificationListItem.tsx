import type { FC } from 'react'
import type { Notification } from '../../lib/getmynotifications'

type NotificationListItemProps = {
  notification: Notification
  isSelected: boolean
  onClick: () => void
}

const NotificationListItem: FC<NotificationListItemProps> = ({ notification, isSelected, onClick }) => {
  return (
    <div 
      className={`notification-list-item ${!notification.is_read ? 'unread' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="notification-list-item__indicator" />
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
    </div>
  )
}

export default NotificationListItem