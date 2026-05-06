import { Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import { formatStatsTime } from '../lib/useDashboardStatsData'
import { useAuth } from '../lib/useAuth'
import { useProjectStatsData } from '../lib/useProjectStatsData'

function Projects() {
  const { isAuthenticated } = useAuth()
  const { ProjectName } = useParams<{ ProjectName: string }>()
  const { error, isLoading, projects } = useProjectStatsData(isAuthenticated, 'week')
  const decodedProjectName = decodeURIComponent(ProjectName ?? '')
  const project = projects.find((item) => item.projectName === decodedProjectName)

  if (!isAuthenticated) return <Navigate to="/login" replace />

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
          ) : !project ? (
            <div className="projects-empty-state">
              <p>Project not found.</p>
            </div>
          ) : (
            <section className="project-detail-card">
              <p className="project-detail-kicker">Project</p>
              <h1 className="project-detail-title">{project.projectName}</h1>
              <p className="project-detail-time">{formatStatsTime(project.value)}</p>
              <div className="project-detail-grid">
                <div className="project-detail-item">
                  <span className="project-detail-label">Path</span>
                  <span className="project-detail-value">{project.path || 'No path'}</span>
                </div>
                <div className="project-detail-item">
                  <span className="project-detail-label">Last activity</span>
                  <span className="project-detail-value">{project.createdAt || 'No date'}</span>
                </div>
                <div className="project-detail-item">
                  <span className="project-detail-label">Email</span>
                  <span className="project-detail-value">{project.email || 'No email'}</span>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Projects
