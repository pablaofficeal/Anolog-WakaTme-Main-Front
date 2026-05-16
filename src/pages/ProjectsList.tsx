import { Navigate } from 'react-router-dom'
import Menu from '../components/Menu'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import Footer from '../components/Footer'
import ProjectsPageContent from '../components/projects/ProjectsPageContent'
import { useAuth } from '../lib/useAuth'

function ProjectsList() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <div className="dashboard-layout">
      <Menu />
      <div className="dashboard-app">
        <DashboardSidebar />

        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">
            <ProjectsPageContent />
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default ProjectsList