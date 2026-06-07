import { Navigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import Footer from '../../components/Footer'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import ProjectDailyChart from '../../components/projects/ProjectDailyChart'
import ProjectDetailHero from '../../components/projects/ProjectDetailHero'
import ProjectFilesChart from '../../components/projects/ProjectFilesChart'
import ProjectHourlyChart from '../../components/projects/ProjectHourlyChart'
import ProjectPeriodTabs from '../../components/projects/ProjectPeriodTabs'
import ProjectSessionStats from '../../components/projects/ProjectSessionStats'
import Blat from '../../components/projects/Blat'
import { useAuth } from '../../lib/useAuth'
import { useProjectDetailData } from '../../lib/useProjectDetailData'

function Projects() {
  const { isAuthenticated } = useAuth()
  const { ProjectName } = useParams<{ ProjectName: string }>()
  const decodedProjectName = decodeURIComponent(ProjectName ?? '')
  const {
    changePeriod,
    dailyData,
    error,
    fileData,
    hourlyData,
    isLoading,
    selectedPeriod,
    summary,
  } = useProjectDetailData(decodedProjectName, isAuthenticated, 'week')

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

  if (!isAuthenticated) return <Navigate to="/login" replace />

  const isEmpty =
    summary.totalTime === 0 &&
    summary.totalLines === 0 &&
    fileData.length === 0 &&
    dailyData.length === 0

  return (
    <>
      <div className="dashboard-layout">
        <Menu />
        <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
          <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />
          <div className="dashboard-main">
            <div className="dashboard-main__content dashboard-page">
              <main className="project-page">
                <div className="project-page-inner">
                  {error ? (
                    <div className="projects-empty-state">
                      <p>{error}</p>
                    </div>
                  ) : isLoading ? (
                    <div className="projects-empty-state">
                      <p>Loading project...</p>
                    </div>
                  ) : isEmpty ? (
                    <div className="projects-empty-state">
                      <p>Project not found.</p>
                    </div>
                  ) : (
                    <div className="project-detail-layout">
                      <div className="project-top-header">
                        <div>
                          {summary.ideName && <p className="project-ide-name">{summary.ideName}</p>}
                          <ProjectDetailHero
                            path={summary.path}
                            projectName={decodedProjectName}
                          />
                        </div>
                        <div className="project-page-header">
                          <ProjectPeriodTabs
                            selected={selectedPeriod}
                            onChange={changePeriod}
                          />
                        </div>
                      </div>
                      <ProjectFilesChart data={fileData} />
                      <section className="project-detail-grid">
                        <div className="project-chart-wrapper">
                          <div className="project-chart-header">
                            <h2 className="dashboard-echarts-title">Time by day</h2>
                            <ProjectSessionStats
                              totalTime={summary.totalTime}
                              lastActivity={summary.lastActivity}
                            />
                          </div>
                          <ProjectDailyChart data={dailyData} />
                        </div>
                        <div className="project-chart-wrapper">
                          <div className="project-chart-header">
                            <h2 className="dashboard-echarts-title">Time by hour</h2>
                            <Blat lastActivity={summary.lastActivity} />
                          </div>
                          <ProjectHourlyChart data={hourlyData} />
                        </div>
                      </section>
                    </div>
                  )}
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Projects