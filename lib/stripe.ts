import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia' as any, // Bypass strict version type if mismatch village
  typescript: true,
})

export const STRIPE_PRICE_IDS = {
  starter_monthly: process.env.STRIPE_STARTER_MONTHLY_PRICE_ID!,
  starter_annual:  process.env.STRIPE_STARTER_ANNUAL_PRICE_ID!,
  growth_monthly:  process.env.STRIPE_GROWTH_MONTHLY_PRICE_ID!,
  growth_annual:   process.env.STRIPE_GROWTH_ANNUAL_PRICE_ID!,
} as const

export type StripePlanKey = keyof typeof STRIPE_PRICE_IDS
