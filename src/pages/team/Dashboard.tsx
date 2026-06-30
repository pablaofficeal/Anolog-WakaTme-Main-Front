import { useAuth } from '../../lib/useAuth'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import { useState } from 'react'


function TeamDashboard({dashboardData}: {dashboardData: any}) {
  const { isAuthenticated } = useAuth()
  const {
    avatarUrl,
    error,
    formatDate,
    formatTime,
    isLoading,
    publicProfile,
    stats,
    topCoderData,
    userInitials,
    userLabel,
  } = dashboardData()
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
    

    return (
        <>
            <Menu />
            <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
                <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

                <div className="dashboard-main">
                    <div className="dashboard-main--content">
                        <div className="dashboard-page">
                            <h1>Team Dashboard</h1>
                            <p>User: {userLabel.name}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TeamDashboard