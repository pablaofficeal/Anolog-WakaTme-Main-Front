import type { FC } from 'react'

type NotificationsTabsProps = {
  activeTab: 'all' | 'unread'
  unreadCount: number
  onTabChange: (tab: 'all' | 'unread') => void
}

const NotificationsTabs: FC<NotificationsTabsProps> = ({ activeTab, unreadCount, onTabChange }) => {
  return (
    <div className="notifications-tabs">
      <button
        className={`notifications-tab ${activeTab === 'all' ? 'active' : ''}`}
        onClick={() => onTabChange('all')}
      >
        All
      </button>
      <button
        className={`notifications-tab ${activeTab === 'unread' ? 'active' : ''}`}
        onClick={() => onTabChange('unread')}
      >
        Unread ({unreadCount})
      </button>
    </div>
  )
}

export default NotificationsTabs