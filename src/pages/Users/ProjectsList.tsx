import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import Footer from '../../components/Footer'
import ProjectsPageContent from '../../components/projects/ProjectsPageContent'
import { useAuth } from '../../lib/useAuth'

function ProjectsList() {
  const { isAuthenticated } = useAuth()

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

  return (
    <div className="dashboard-layout">
      <Menu />
      <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
        <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

        <div className="dashboard-main">
          <div className="dashboard-main__content dashboard-page">
            <ProjectsPageContent />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default ProjectsList