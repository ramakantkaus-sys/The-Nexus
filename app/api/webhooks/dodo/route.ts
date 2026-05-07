export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

import { NextRequest } from 'next/server'
import { Webhooks } from '@dodopayments/nextjs'
import { updateProfile, upsertSubscription } from '@/lib/db'
import { sendWelcomeSequence, sendProductConfirmation, sendAdminPaymentNotification } from '@/lib/emailSequences'
import { PRODUCT_METADATA, DodoProductKey } from '@/lib/dodo'

export async function POST(req: NextRequest) {
  const handler = Webhooks({
    webhookKey: process.env.DODO_PAYMENTS_WEBHOOK_KEY || 'dGVzdF9zZWNyZXRfZm9yX2J1aWxkX3B1cnBvc2VzX29ubHk=',

    onSubscriptionActive: async (payload) => {
      const sub = payload as any
      const clerkUserId = sub.metadata?.clerk_user_id
      if (!clerkUserId) return

      if (sub.customer?.id) {
        await updateProfile(clerkUserId, {
          dodo_customer_id: sub.customer.id,
        })
      }

      await upsertSubscription(clerkUserId, {
        dodo_subscription_id: sub.subscription_id ?? sub.id,
        dodo_customer_id: sub.customer?.id ?? null,
        plan: sub.metadata?.plan ?? null,
        billing: sub.metadata?.billing ?? null,
        status: 'active',
        current_period_start: sub.current_period_start ?? null,
        current_period_end: sub.next_payment_date ?? null,
        amount: sub.recurring_pre_tax_amount ?? null,
        currency: sub.currency ?? 'USD',
        cancel_at_period_end: false,
      })

      if (sub.customer?.email) {
        await sendWelcomeSequence(sub.customer.email)
      }
    },

    onSubscriptionRenewed: async (payload) => {
      const sub = payload as any
      const clerkUserId = sub.metadata?.clerk_user_id
      if (!clerkUserId) return

      await upsertSubscription(clerkUserId, {
        dodo_subscription_id: sub.subscription_id ?? sub.id,
        dodo_customer_id: sub.customer?.id ?? null,
        plan: sub.metadata?.plan ?? null,
        billing: sub.metadata?.billing ?? null,
        status: 'active',
        current_period_start: sub.current_period_start ?? null,
        current_period_end: sub.next_payment_date ?? null,
        amount: sub.recurring_pre_tax_amount ?? null,
        currency: sub.currency ?? 'USD',
        cancel_at_period_end: false,
      })
    },

    onSubscriptionCancelled: async (payload) => {
      const sub = payload as any
      const clerkUserId = sub.metadata?.clerk_user_id
      if (!clerkUserId) return

      await upsertSubscription(clerkUserId, {
        dodo_subscription_id: sub.subscription_id ?? sub.id,
        dodo_customer_id: sub.customer?.id ?? null,
        plan: sub.metadata?.plan ?? null,
        billing: sub.metadata?.billing ?? null,
        status: 'cancelled',
        current_period_start: null,
        current_period_end: null,
        cancel_at_period_end: true,
        amount: null,
        currency: sub.currency ?? 'USD',
      })
    },

    onSubscriptionExpired: async (payload) => {
      const sub = payload as any
      const clerkUserId = sub.metadata?.clerk_user_id
      if (!clerkUserId) return

      await upsertSubscription(clerkUserId, {
        dodo_subscription_id: sub.subscription_id ?? sub.id,
        dodo_customer_id: sub.customer?.id ?? null,
        plan: sub.metadata?.plan ?? null,
        billing: sub.metadata?.billing ?? null,
        status: 'cancelled',
        current_period_start: null,
        current_period_end: null,
        cancel_at_period_end: true,
        amount: null,
        currency: sub.currency ?? 'USD',
      })
    },

    onPaymentSucceeded: async (payload) => {
      const payment = payload as any
      const productKey = payment.metadata?.product_key as DodoProductKey
      const metadata = productKey ? PRODUCT_METADATA[productKey] : null

      console.log('Payment succeeded:', payment.payment_id, productKey)

      if (productKey && metadata) {
        const customerEmail = payment.customer?.email
        const clerkUserId = payment.metadata?.clerk_user_id

        // 1. Send confirmation to customer
        if (customerEmail) {
          await sendProductConfirmation(
            customerEmail,
            metadata.name,
            `$${metadata.price}`,
            payment.customer?.name ?? undefined
          )
        }

        // 2. Send notification to admin
        await sendAdminPaymentNotification(
          metadata.name,
          `$${metadata.price}`,
          customerEmail ?? 'unknown@email.com',
          clerkUserId
        )

        // 3. Update profile if clerkUserId is present
        if (clerkUserId && payment.customer?.id) {
          await updateProfile(clerkUserId, {
            dodo_customer_id: payment.customer.id,
          })
        }
      }
    },

    onPaymentFailed: async (payload) => {
      const payment = payload as any
      console.log('Payment failed:', payment.payment_id)
    },
  })

  return handler(req)
}
