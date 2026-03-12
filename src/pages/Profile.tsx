import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Menu from '../components/Menu'
import ScreenLoader from '../components/ScreenLoader'
import {
  beginDashboardEntryLoader,
  completeDashboardEntryLoader,
  DASHBOARD_ENTRY_LOADER_MS,
  getDashboardEntryLoaderState,
} from '../lib/dashboardEntryLoader'
import { type AuthUser, useAuth } from '../lib/useAuth'
import Footer from '../components/Footer'

const getUserName = (user: AuthUser | null) => {
  if (!user) return 'User'
  const name = user.name
  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Profile() {
  const { isAuthenticated, user } = useAuth()

  const [showEntryLoader, setShowEntryLoader] = useState(
    () => getDashboardEntryLoaderState(DASHBOARD_ENTRY_LOADER_MS).shouldShow,
  )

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
    <main className="layout">
      <Menu />
      <section className="page">
        <section className="card">
          <h1>Profile {getUserName(user)}</h1>
        </section>
        <section className="card">
          
        </section>
      </section>
      <Footer />
    </main>
  )
}

export default Profile
