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
import LineCode from '../components/dashboard/LineCode'
import TimeCode from '../components/dashboard/TimeCode'
import { useDashboardStatsData } from '../lib/useDashboardStatsData'
import ProfileActivityHeatmap from '../components/profile/ProfileActivityHeatmap'
import ProjectMainContainers from '../components/projects/ProjectMainContainers'

const getUserName = (user: AuthUser | null) => {
  if (!user) return 'User'
  const name = user.name
  return typeof name === 'string' && name.trim() ? name : 'User'
}

function Dashboard() {
  const { isAuthenticated, user } = useAuth()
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
  const {
    error: summaryError,
    isLoading: summaryLoading,
    stats: summaryStats,
  } = useDashboardStatsData(isAuthenticated)
  const {
    error: langError,
    isLoading: langLoading,
    stats,
    period: langPeriod,
    changePeriod: changeLangPeriod,
  } = useLanguageStatsData(isAuthenticated)

  const {
    data: activityDatas,
    error: activityErrors,
    isLoading: isActivityLoading,
  } = useActivityData(isAuthenticated, 'year')

  const showSummaryGrid = !summaryLoading && !summaryError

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
    <>
      <Menu />
      <main className="dashboard-page">
        <section className={`dashboard-top-layout${showSummaryGrid ? '' : ' is-summary-hidden'}`}>
          <div className="dashboard-top-aside">
            <LanguageDonutCard
              error={langError}
              isLoading={langLoading}
              stats={stats}
              period={langPeriod}
              onChangePeriod={changeLangPeriod}
            />
          </div>

          {showSummaryGrid ? (
            <div className="dashboard-summary-grid">
              <TimeCode value={summaryStats.todayTime} />
              <LineCode totalLines={summaryStats.totalLines} />
            </div>
          ) : null}
        </section>
        <div className="profile-content">
          <ProfileActivityHeatmap
            data={activityDatas}
            error={activityErrors}
            isLoading={isActivityLoading}
          />

          {activityErrors ? <p className="form-message form-message-error profile-page-error">{activityErrors}</p> : null}
        </div>

        <section className="dashboard-charts-section">
          <ActivityChartCard
            data={activityData}
            error={activityError}
            isLoading={activityLoading}
            selectedPeriod={activityPeriod}
            onChangePeriod={changeActivityPeriod}
          />
          <TimeChartCard
            data={timeData}
            error={timeError}
            isLoading={timeLoading}
            selectedPeriod={timePeriod}
            onChangePeriod={changeTimePeriod}
          />
        </section>
      </main>
        <ProjectMainContainers />
      <Footer />
    </>
  )
}

export default Dashboard
