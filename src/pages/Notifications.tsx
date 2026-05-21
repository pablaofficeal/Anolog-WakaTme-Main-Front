import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import { beginDashboardEntryLoader, completeDashboardEntryLoader, DASHBOARD_ENTRY_LOADER_MS, getDashboardEntryLoaderState, } from '../lib/dashboardEntryLoader'
import { useAuth } from '../lib/useAuth'
import Footer from '../components/Footer'

function Notifications() {
  const { isAuthenticated } = useAuth()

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

    return () => {
      window.clearTimeout(timerId)
    }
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
            <h1>Notifications</h1>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Notifications