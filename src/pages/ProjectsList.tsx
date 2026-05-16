import { Navigate, useState } from 'react-router-dom'
import Menu from '../components/Menu'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import Footer from '../components/Footer'
import ProjectMainContainers from '../components/projects/ProjectMainContainers'
import { useAuth } from '../lib/useAuth'

function ProjectsList() {
  const { isAuthenticated } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <div className="dashboard-layout">
      <Menu />
      <div className="dashboard-app">
        <div className="dashboard-sidebar-wrapper">
          <button 
            className="sidebar-toggle-btn" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-expanded={sidebarOpen}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? '←' : '→'}
          </button>
          {sidebarOpen && <DashboardSidebar />}
        </div>

        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">
            <h1 className="page-title">All Projects</h1>
            <ProjectMainContainers />
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default ProjectsList