import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import LanguagesCard from '../components/dashboard/LanguagesCard'
import Menu from '../components/Menu'
import LanguageDonutCard from '../components/dashboard/LanguageDonutCard'
import WelcomeCard from '../components/dashboard/WelcomeCard'
import ScreenLoader from '../components/ScreenLoader'
import {
  beginDashboardEntryLoader,
  completeDashboardEntryLoader,
  DASHBOARD_ENTRY_LOADER_MS,
  getDashboardEntryLoaderState,
} from '../lib/dashboardEntryLoader'
import { type AuthUser, useAuth } from '../lib/useAuth'
import { useLanguageStatsData } from '../lib/useLanguageStatsData'

const getUserName = (user: AuthUser | null) => {
  if (!user) {
    return 'User'
  }

  const name = user.name

  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Dashboard() {
  const { isAuthenticated, user } = useAuth()
  const { error, isLoading, stats } = useLanguageStatsData(isAuthenticated)
  const [showEntryLoader, setShowEntryLoader] = useState(
    () => getDashboardEntryLoaderState(DASHBOARD_ENTRY_LOADER_MS).shouldShow,
  )

  useEffect(() => {
    if (!isAuthenticated || !showEntryLoader) {
      return
    }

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

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (showEntryLoader) {
    return <ScreenLoader />
  }

  return (
    <>
      <Menu />
      <main className="dashboard-page">
        <WelcomeCard name={getUserName(user)} />
        <section className="dashboard-insights-grid">
          <LanguagesCard error={error} isLoading={isLoading} stats={stats} />
          <LanguageDonutCard error={error} isLoading={isLoading} stats={stats} />
        </section>
      </main>
    </>
  )
}

export default Dashboard
