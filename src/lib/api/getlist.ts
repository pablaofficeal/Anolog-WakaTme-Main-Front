import { API_CONFIG } from '../configs/api'

 export type ListSubscriptionsResponse = {
    plans: {
        id: string
        product_id: string
        name: string
        amount: number
        currency: string
        interval: string
    }[]
}


/*
{
  "plans": [
    {
      "id": "price_1TkAkYIxBSVQpz6R5elXJpEF",
      "product_id": "prod_Uje2RQ8j5E6jVM",
      "name": "",
      "amount": 10,
      "currency": "usd",
      "interval": "month"
    },
    {
      "id": "price_1TMUIBIxBSVQpz6RTFszApnf",
      "product_id": "prod_ULAdO0Qdoc1jNe",
      "name": "",
      "amount": 10000,
      "currency": "usd",
      "interval": "month"
    }
  ]
}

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