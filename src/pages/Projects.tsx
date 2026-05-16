import { Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import ProjectDailyChart from '../components/projects/ProjectDailyChart'
import ProjectDetailHero from '../components/projects/ProjectDetailHero'
import ProjectFilesChart from '../components/projects/ProjectFilesChart'
import ProjectHourlyChart from '../components/projects/ProjectHourlyChart'
import ProjectPeriodTabs from '../components/projects/ProjectPeriodTabs'
import ProjectSessionStats from '../components/projects/ProjectSessionStats'
import Blat from '../components/projects/Blat'
import { useAuth } from '../lib/useAuth'
import { useProjectDetailData } from '../lib/useProjectDetailData'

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
        <div className="dashboard-app">
          <DashboardSidebar />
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
                      <ProjectDetailHero
                        path={summary.path}
                        projectName={decodedProjectName}
                      />
                      <div className="project-page-header">
                        <ProjectPeriodTabs
                          selected={selectedPeriod}
                          onChange={changePeriod}
                        />
                      </div>
                      <ProjectFilesChart data={fileData} />
                      <div className="project-charts-section">
                        <div className="project-charts-header">
                          <h2 className="dashboard-echarts-title">Time by day
                            <ProjectSessionStats
                              totalTime={summary.totalTime}
                              lastActivity={summary.lastActivity}
                            /></h2>

                          <h2 className="dashboard-echarts-title">Time by hour
                            <Blat lastActivity={summary.lastActivity} />
                          </h2>
                        </div>
                        <section className="project-detail-grid">
                          <ProjectDailyChart data={dailyData} />
                          <ProjectHourlyChart data={hourlyData} />
                        </section>
                      </div>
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
