import { Navigate, useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import Footer from '../../components/Footer'
import NotificationDetail from '../../components/notifications/NotificationDetail'
import { useAuth } from '../../lib/useAuth'
import { getMyAllNotifications, type Notification } from '../../lib/getmynotifications'
import '../../assets/css/notification.css'

function NotificationPage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const { notificationId } = useParams<{ notificationId: string }>()
  const [notification, setNotification] = useState<Notification | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const saved = localStorage.getItem('sidebar-open')
    return saved !== null ? JSON.parse(saved) : true
  })

  const toggleSidebar = () => {
    setIsSidebarOpen((prev: boolean) => {
      const newState = !prev
      localStorage.setItem('sidebar-open', JSON.stringify(newState))
      return newState
    })
  }

  const handleMarkAsRead = (id: number) => {
    if (notification && !notification.is_read) {
      setNotification({ ...notification, is_read: true })
    }
  }

  useEffect(() => {
    const fetchNotification = async () => {
      if (!isAuthenticated || !notificationId) return
      setIsLoading(true)
      try {
        const notifications = await getMyAllNotifications()
        const found = notifications.find(n => n.id === Number(notificationId))
        if (found && !found.is_read) {
          setNotification({ ...found, is_read: true })
        } else {
          setNotification(found || null)
        }
      } catch (err) {
        setError('Failed to load notification')
      } finally {
        setIsLoading(false)
      }
    }
    fetchNotification()
  }, [isAuthenticated, notificationId])

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <div className="dashboard-layout">
      <Menu />
      <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">

            <div className="nd-page">
              <button className="nd-back" onClick={() => navigate('/notifications')}>
                ← Back
              </button>

              {isLoading && (
                <div className="nd-loading">Loading...</div>
              )}

              {!isLoading && (error || !notification) && (
                <div className="nd-error">{error || 'Notification not found'}</div>
              )}

              {!isLoading && notification && (
                <NotificationDetail
                  notification={notification}
                  onBack={() => navigate('/notifications')}
                  onMarkAsRead={handleMarkAsRead}
                />
              )}
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default NotificationPage