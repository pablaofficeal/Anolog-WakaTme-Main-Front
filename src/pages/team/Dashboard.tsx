import { useAuth } from '../../lib/useAuth'
import Menu from '../../components/Menu'
import DashboardSidebar from '../../components/dashboard/DashboardSidebar'
import { useState } from 'react'
import { getList, ListSubscriptionsResponse } from '../../lib/api/getlist'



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
                                            <h2 className="product-card__title">{subscription.name}</h2>
                                            <p className="product-card__price">{subscription.amount}</p>
                                        </div>
                                        <div className="product-card__body">
                                            <p className="product-card__description">{subscription.description}</p>
                                        </div>
                                        <div className="product-card__footer">
                                            <button className="product-card__button">Buy</button>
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