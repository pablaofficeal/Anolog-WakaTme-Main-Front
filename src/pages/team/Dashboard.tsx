import { useAuth } from '../../lib/useAuth'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import { useState, useEffect } from 'react'
import { getList, ListSubscriptionsResponse } from '../../lib/api/billing'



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

    const [list, setList] = useState<ListSubscriptionsResponse>()

    useEffect(() => {
        let mounted = true
        getList()
            .then((data) => {
                if (mounted) setList(data)
            })
            .catch((err) => {
                console.error('getList error', err)
            })
        return () => {
            mounted = false
        }
    }, [])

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
                            <h1>Product List</h1>    
                            <div className="product-list">
                                {list?.plans.map((subscription) => (
                                    <div className="product-card" key={subscription.id}>
                                        <div className="product-card__header">
                                            <h1>{subscription.name}</h1>
                                            <h1>{subscription.amount}</h1>
                                        </div>
                                        <div className="product-card__body">
                                            <h1>{subscription.product_id}</h1>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TeamDashboard