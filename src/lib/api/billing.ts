import { API_CONFIG } from '../configs/api'

export type SubscriptionPlan = {
    id: string
    product_id: string
    name: string
    amount: number
    currency: string
    interval: string
}

export type ListSubscriptionsResponse = {
    plans: SubscriptionPlan[]
}

export type CreateSubscriptionResponse = {
    message: string
    checkout_url: string
    checkout_session_id: string
}

export type CreateTeamSubscriptionResponse = {
    checkout_url: string
    session_id: string
}

export type TeamSubscription = {
    UUID: string
    name: string
    amount: number
    currency: string
    interval: string
}

/*

*/
export const getList = async (): Promise<ListSubscriptionsResponse> => {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.BILLING_ENDPOINTS.LIST_SUBSCRIPTIONS}`
    const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
    })
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }
    const data = (await response.json()) as ListSubscriptionsResponse
    return data
}

export const createIndividualSubscription = async (): Promise<CreateSubscriptionResponse> => {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.BILLING_ENDPOINTS.INDIVIDUAL_BILLING}`
    const response = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
    })
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }
    const data = (await response.json()) as CreateSubscriptionResponse
    return data
}

export const createTeamSubscription = async (teamUUID: string): Promise<CreateTeamSubscriptionResponse> => {
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.BILLING_ENDPOINTS.TEAM_BILLING}`
    const response = await fetch(url, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ teamUUID }),
    })
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }
    const data = (await response.json()) as CreateTeamSubscriptionResponse
    return data
}