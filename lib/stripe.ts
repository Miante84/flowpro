import Stripe from 'stripe'
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' })
export const PLANS = {
  pro: { name: 'Pro', priceId: process.env.STRIPE_PRICE_PRO!, price: 19 },
  enterprise: { name: 'Enterprise', priceId: process.env.STRIPE_PRICE_ENTERPRISE!, price: 49 },
} as const
