import { useAuth } from '../../lib/useAuth'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import { useState } from 'react'


function TeamDashboard() {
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
            <div style={{ display: "none" }}>
                <Menu />
            </div>
            <div className={`dashboard-app ${!isSidebarOpen ? 'sidebar-collapsed' : ''}`}>
                <DashboardSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

                <div className="dashboard-main">
                    <div className="dashboard-main--content">
                        <div className="dashboard-page">
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TeamDashboard