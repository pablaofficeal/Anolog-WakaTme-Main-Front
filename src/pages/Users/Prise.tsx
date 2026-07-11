import { useAuth } from '../../lib/useAuth'
import Menu from '../../components/Menu'
import { useState, useEffect } from 'react'
import { getList, ListSubscriptionsResponse, SubscriptionPlan, CreateSubscriptionResponse, createIndividualSubscription } from '../../lib/api/billing'



function TeamDashboard() {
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

    const [createSubscription, setCreateSubscription] = useState<CreateSubscriptionResponse>()
    

    const handleCreateSubscription = (subscription: SubscriptionPlan) => {
        createIndividualSubscription()
            .then((data) => {
                console.log(data)
            })
            .catch((err) => {
                console.error('createIndividualSubscription error', err)
            })
    }

    return (
        <>
            <div>
                <Menu />
            </div>
                <div className="prise-page">
                    <div className="prise-page--content">
                        <div className="prise-page">
                            <h1>Product List</h1>    
                            <div className="product-list">
                                {list?.plans.map((subscription) => (
                                    <div className="product-card" key={subscription.id}>
                                        <div className="product-card__header">
                                            <h2>{subscription.name}</h2>
                                            <h3>{subscription.amount}</h3>
                                        </div>
                                        <div className="product-card__body">
                                            <button className="product-card__button" onClick={() => handleCreateSubscription(subscription)}>Buy</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
        </>
    );
}

export default TeamDashboard