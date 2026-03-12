import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import ActivityChartCard from '../components/dashboard/ActivityChartCard'
import LanguageDonutCard from '../components/dashboard/LanguageDonutCard'
import Menu from '../components/Menu'
import TimeChartCard from '../components/dashboard/TimeChartCard'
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
import { useActivityData } from '../lib/useActivityData'
import { useTimeData } from '../lib/useTimeData'
import Footer from '../components/Footer'
import React from 'react'

const getUserName = (user: AuthUser | null) => {
  if (!user) return 'User'
  const name = user.name
  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Profile() {
  const { isAuthenticated, user } = useAuth()
  const { error: langError, isLoading: langLoading, stats } = useLanguageStatsData(isAuthenticated)
  const {
    data: activityData,
    error: activityError,
    isLoading: activityLoading,
    selectedPeriod: activityPeriod,
    changePeriod: changeActivityPeriod,
  } = useActivityData(isAuthenticated)
  const {
    data: timeData,
    error: timeError,
    isLoading: timeLoading,
    selectedPeriod: timePeriod,
    changePeriod: changeTimePeriod,
  } = useTimeData(isAuthenticated)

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
    return () => { window.clearTimeout(timerId) }
  }, [isAuthenticated, showEntryLoader])

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (showEntryLoader) return <ScreenLoader />


    const { isAuthenticated, user } = useAuth()
    if (!isAuthenticated) return <Navigate to="/login" replace />
    return (
        <>
            <Menu />
            <section className="page">
                <section className="card">
                    <h1>Profile {getUserName(user)}</h1>
                </section>
            </section>
            <Footer />
        </>
    );
}

export default Profile;
