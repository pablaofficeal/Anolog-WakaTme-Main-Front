import { Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import ProjectDailyChart from '../components/projects/ProjectDailyChart'
import ProjectDetailHero from '../components/projects/ProjectDetailHero'
import ProjectFilesChart from '../components/projects/ProjectFilesChart'
import ProjectHourlyChart from '../components/projects/ProjectHourlyChart'
import ProjectOverviewCards from '../components/projects/ProjectOverviewCards'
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
      <Menu />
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
                onChangePeriod={changePeriod}
                path={summary.path}
                projectName={decodedProjectName}
                selectedPeriod={selectedPeriod}
              />
              <ProjectOverviewCards summary={summary} />
              <section className="project-detail-grid">
                <ProjectDailyChart data={dailyData} />
                <ProjectHourlyChart data={hourlyData} />
              </section>
              <ProjectFilesChart data={fileData} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Projects
