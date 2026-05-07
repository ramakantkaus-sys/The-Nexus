import DodoPayments from 'dodopayments'

export const dodo = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY || 'build_dummy_token',
  environment: (process.env.DODO_PAYMENTS_ENVIRONMENT as 'test_mode' | 'live_mode') ?? 'test_mode',
})

export const DODO_PRODUCT_IDS = {
  starter_monthly: process.env.NEXT_PUBLIC_DODO_PRODUCT_STARTER_MONTHLY!,
  starter_annual:  process.env.NEXT_PUBLIC_DODO_PRODUCT_STARTER_ANNUAL!,
  growth_monthly:  process.env.NEXT_PUBLIC_DODO_PRODUCT_GROWTH_MONTHLY!,
  growth_annual:   process.env.NEXT_PUBLIC_DODO_PRODUCT_GROWTH_ANNUAL!,
  // One-time Products
  PSYCHE_OS_PERSONAL: process.env.NEXT_PUBLIC_DODO_PRODUCT_PSYCHE_PERSONAL!,
  PSYCHE_OS_PROFESSIONAL: process.env.NEXT_PUBLIC_DODO_PRODUCT_PSYCHE_PROFESSIONAL!,
} as const

export type DodoProductKey = keyof typeof DODO_PRODUCT_IDS

export const PRODUCT_METADATA = {
  starter_monthly: { name: 'Starter', price: 497, billing: 'monthly' as const, type: 'subscription' as const },
  starter_annual:  { name: 'Starter', price: 397, billing: 'annual' as const, type: 'subscription' as const },
  growth_monthly:  { name: 'Growth', price: 997, billing: 'monthly' as const, type: 'subscription' as const },
  growth_annual:   { name: 'Growth', price: 797, billing: 'annual' as const, type: 'subscription' as const },
  PSYCHE_OS_PERSONAL: { name: 'PSYCHE OS Personal', price: 14, type: 'one-time' as const },
  PSYCHE_OS_PROFESSIONAL: { name: 'PSYCHE OS Professional', price: 59, type: 'one-time' as const },
} as const
