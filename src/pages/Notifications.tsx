import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import Footer from '../components/Footer'

import { 
  beginDashboardEntryLoader, 
  completeDashboardEntryLoader, 
  DASHBOARD_ENTRY_LOADER_MS, 
  getDashboardEntryLoaderState 
} from '../lib/dashboardEntryLoader'

import { useAuth } from '../lib/useAuth'
import { useNotifications, type Notification } from '../lib/getmynotifications'

function Notifications() {
  const { isAuthenticated } = useAuth()
  const { notifications, isLoading, error, refetch } = useNotifications()

  const [showEntryLoader, setShowEntryLoader] = useState(
    () => getDashboardEntryLoaderState(DASHBOARD_ENTRY_LOADER_MS).shouldShow,
  )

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

  useEffect(() => {
    if (!isAuthenticated || !showEntryLoader) return

    const remainingMs = beginDashboardEntryLoader(DASHBOARD_ENTRY_LOADER_MS)
    if (remainingMs <= 0) {
      completeDashboardEntryLoader()
      setShowEntryLoader(false)
      return
    }

    const timerId = window.setTimeout(() => {
      completeDashboardEntryLoader()
      setShowEntryLoader(false)
    }, remainingMs)

    return () => window.clearTimeout(timerId)
  }, [isAuthenticated, showEntryLoader])

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (showEntryLoader) return <ScreenLoader />

  return (
    <div className="dashboard-layout">
      <Menu />

      <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">
            <div className="dashboard-page__header">
              <h1>Notifications</h1>
              <button onClick={refetch} className="btn-refresh">
                Refresh
              </button>
            </div>

            {error && <div className="error-message">{error}</div>}

            {isLoading ? (
              <p>Loading notifications...</p>
            ) : notifications.length === 0 ? (
              <p>You have no notifications yet.</p>
            ) : (
              <div className="notifications-list">
                {notifications.map((notif: Notification) => (
                  <div key={notif.id} className="notification-card">
                    <h3>{notif.title}</h3>
                    <p>{notif.message}</p>
                    <small>
                      {new Date(notif.created_at).toLocaleDateString('en-US', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Notifications