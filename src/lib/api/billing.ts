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

export type CreateSubscriptionResponse = {
    message: string
    checkout_url: string
    checkout_session_id: string
}


/*
package subscriptions

import (
	helpers "Analog-WakaTime-Billing-Service/api/subscriptions/helpers"
	"Analog-WakaTime-Billing-Service/configs"
	"Analog-WakaTime-Billing-Service/db"
	"Analog-WakaTime-Billing-Service/models"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/stripe/stripe-go/v85"
	checkoutsession "github.com/stripe/stripe-go/v85/checkout/session"
	"gorm.io/gorm"
)

func CreateSubscription(c *gin.Context) {
	userUUID, exists := c.Get("userUUID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Not authorized"})
		return
	}

	var user models.User
	if err := db.DB.Where("uuid = ?", userUUID).First(&user).Error; err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "DB error: " + err.Error()})
		return
	}

	if user.StripeCustomerID == "" {
		c.JSON(http.StatusPreconditionFailed, gin.H{"error": "User has no Stripe Customer ID. Please contact support."})
		return
	}

	stripe.Key = configs.ConfigGetTestStripeKey()
	priceID := strings.TrimSpace(configs.ConfigGetStripeCheckoutPriceID())
	if priceID == "" || priceID == "price_replace_me" {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Stripe checkout price ID is not configured",
		})
		return
	}

	successURL := strings.TrimSpace(configs.ConfigGetStripeCheckoutSuccessURL())
	cancelURL := strings.TrimSpace(configs.ConfigGetStripeCheckoutCancelURL())
	if successURL == "" || cancelURL == "" {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Stripe checkout redirect URLs are not configured"})
		return
	}

	params := &stripe.CheckoutSessionParams{
		Customer:   stripe.String(user.StripeCustomerID),
		Mode:       stripe.String(string(stripe.CheckoutSessionModeSubscription)),
		SuccessURL: stripe.String(successURL),
		CancelURL:  stripe.String(cancelURL),
		LineItems: []*stripe.CheckoutSessionLineItemParams{
			{
				Price:    stripe.String(priceID),
				Quantity: stripe.Int64(1),
			},
		},
	}

	session, err := checkoutsession.New(params)
	if err != nil {
		if stripeErr, ok := err.(*stripe.Error); ok {
			if stripeErr.Code == stripe.ErrorCodeResourceMissing && stripeErr.Param == "line_items[0][price]" {
				c.JSON(http.StatusBadRequest, gin.H{
					"error": "Invalid fixed Stripe price ID in backend config",
				})
				return
			}
			if helpers.IsStripeCurrencyConflict(err, stripeErr) {
				c.JSON(http.StatusConflict, gin.H{
					"error": "Currency conflict for this Stripe customer. Use a fixed price with the same currency as existing active customer billing objects.",
				})
				return
			}
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Stripe checkout session error: " + err.Error()})
		return
	}

	if strings.TrimSpace(session.URL) == "" {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Stripe did not return checkout URL"})
		return
	}

	if err := helpers.PersistPendingSubscription(user.UUID, user.StripeCustomerID, priceID, session); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Checkout session created in Stripe, but failed to persist local subscription: " + err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message":             "Checkout session created",
		"checkout_url":        session.URL,
		"checkout_session_id": session.ID,
	})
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