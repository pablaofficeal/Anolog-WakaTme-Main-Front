import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import ActivityChartCard from '../../components/dashboard/ActivityChartCard'
import CodingIntensityCard from '../../components/dashboard/CodingIntensityCard'
import DashboardHeader from '../../components/dashboard/DashboardHeader'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import DashboardSummaryCards from '../../components/dashboard/DashboardSummaryCards'
import LanguageDonutCard from '../../components/dashboard/LanguageDonutCard'
import IDEAcktiviti from '../../components/dashboard/IDEAcktiviti'
import Menu from '../../components/Menu'
import ScreenLoader from '../../components/ScreenLoader'
import { beginDashboardEntryLoader, completeDashboardEntryLoader, DASHBOARD_ENTRY_LOADER_MS, getDashboardEntryLoaderState, } from '../../lib/dashboardEntryLoader'
import { computeCodingStreak, formatPrimaryTechStack } from '../../lib/dashboardUtils'
import { useAuth } from '../../lib/useAuth'
import { useLanguageStatsData } from '../../lib/useLanguageStatsData'
import { useIDEStatsData } from '../../lib/useIDEStatsData'
import { useActivityData } from '../../lib/useActivityData'
import { useTimeData } from '../../lib/useTimeData'
import { useDashboardStatsData } from '../../lib/useDashboardStatsData'
import Footer from '../../components/Footer'
// import DashboardHitMap from '../components/dashboard/HitMap'
import MyTopLanguages from '../../components/dashboard/MyTopLanguages'
import TimeChartCard from '../../components/dashboard/TimeChartCard'
import ProjectMainContainers from '../../components/projects/ProjectMainContainers'

function Dashboard() {
  const { isAuthenticated } = useAuth()
  const {
    data: activityData,
    error: activityError,
    isLoading: activityLoading,
    selectedPeriod: activityPeriod,
    changePeriod: changeActivityPeriod,
  } = useActivityData(isAuthenticated, 'week')

  const {
    data: intensityData,
    error: intensityError,
    isLoading: intensityLoading,
  } = useActivityData(isAuthenticated, 'week')

  const {
    error: summaryError,
    isLoading: summaryLoading,
    stats: summaryStats,
  } = useDashboardStatsData(isAuthenticated)

  const {
    error: langError,
    isLoading: langLoading,
    stats: langStats,
    period: langPeriod,
    changePeriod: changeLangPeriod,
  } = useLanguageStatsData(isAuthenticated)

  // Отдельный хук для MyTopLanguages - свое собственное состояние!
  const {
    error: myLangError,
    isLoading: myLangLoading,
    stats: myLangStats,
    period: myLangPeriod,
    changePeriod: changeMyLangPeriod,
  } = useLanguageStatsData(isAuthenticated)

  const {
    error: ideError,
    isLoading: ideLoading,
    stats: ideStats,
    period: idePeriod,
    changePeriod: changeIdePeriod,
  } = useIDEStatsData(isAuthenticated)

  const {
    data: heatmapData,
    error: heatmapError,
    isLoading: heatmapLoading,
  } = useActivityData(isAuthenticated, 'year')

  const {
    data: timeData,
    error: timeError,
    isLoading: timeLoading,
    selectedPeriod: timePeriod,
    changePeriod: changeTimePeriod,
  } = useTimeData(isAuthenticated, 'day')

  const streakDays = useMemo(() => computeCodingStreak(heatmapData), [heatmapData])
  const primaryStack = useMemo(() => formatPrimaryTechStack(langStats), [langStats])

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

  const summaryBusy = summaryLoading && !summaryError

  return (
    <div className="dashboard-layout">
      <Menu />

      <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">
            <DashboardHeader />

            <DashboardSummaryCards
              totalTime={summaryStats.totalTime}
              streakDays={streakDays}
              primaryStack={primaryStack}
              isLoading={summaryBusy || langLoading}
            />


            <section className="dashboard-charts-grid">
              <ActivityChartCard
                data={activityData}
                error={activityError}
                isLoading={activityLoading}
                selectedPeriod={activityPeriod}
                onChangePeriod={changeActivityPeriod}
              />
              <LanguageDonutCard
                error={langError}
                isLoading={langLoading}
                stats={langStats}
                period={langPeriod}
                onChangePeriod={changeLangPeriod}
              />
              <CodingIntensityCard
                data={intensityData}
                error={intensityError}

                isLoading={intensityLoading}
              />
              <TimeChartCard
                data={timeData}
                error={timeError}
                isLoading={timeLoading}
                selectedPeriod={timePeriod}
                onChangePeriod={changeTimePeriod}
              />
              <IDEAcktiviti
                error={ideError}
                isLoading={ideLoading}
                stats={ideStats}
                period={idePeriod}
                onChangePeriod={changeIdePeriod}
              />
              <MyTopLanguages
                error={myLangError}
                isLoading={myLangLoading}
                stats={myLangStats}
                period={myLangPeriod}
                onChangePeriod={changeMyLangPeriod}
              />
            </section>
            <section className="dashboard-projects-block" id="projects">
              <ProjectMainContainers />
            </section>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Dashboard