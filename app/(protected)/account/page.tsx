import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import {
  getProfileByClerkId,
  getActiveSubscription
} from '@/lib/db'
import { ManageSubscriptionButton } from '@/components/account/ManageSubscriptionButton'
import { CreditCard, Shield, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Account | The Paradox',
  robots: { index: false, follow: false },
}

export default async function AccountPage() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const [profile, subscription] = await Promise.all([
    getProfileByClerkId(userId),
    getActiveSubscription(userId),
  ])

  const hasActiveSubscription = subscription?.status === 'active'
  const planName = subscription?.plan
    ? subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)
    : null

  const formatDate = (dateStr: string | null) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString('en-US', {
          month: 'long', day: 'numeric', year: 'numeric'
        })
      : '—'

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700,
          color: 'var(--text-primary)', letterSpacing: '-0.02em',
          lineHeight: 1.1, marginBottom: '6px',
        }}>
          Account & Billing
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)' }}>
          Manage your profile, subscription, and billing details.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>

        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

          {/* Subscription card */}
          <div style={{
            background: hasActiveSubscription
              ? 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16,185,129,0.06) 0%, var(--bg-elevated) 60%)'
              : 'var(--bg-elevated)',
            border: hasActiveSubscription
              ? '1px solid rgba(16,185,129,0.2)'
              : '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '28px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <CreditCard size={18} color={hasActiveSubscription ? 'var(--green)' : 'var(--text-tertiary)'} />
              <h2 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Subscription
              </h2>
            </div>

            {hasActiveSubscription && subscription ? (
              <>
                {/* Plan badge */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                  borderRadius: 'var(--radius-full)', padding: '6px 14px',
                  marginBottom: '20px',
                }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)' }} />
                  <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--green)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    {planName} · Active
                  </span>
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                  {[
                    { label: 'Billing', value: subscription.billing === 'annual' ? 'Annual (billed yearly)' : 'Monthly' },
                    { label: 'Amount', value: subscription.amount ? `$${(subscription.amount / 100).toFixed(0)}/mo` : '—' },
                    { label: 'Current period started', value: formatDate(subscription.current_period_start) },
                    { label: 'Next payment', value: formatDate(subscription.current_period_end) },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>{label}</span>
                      <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: 'var(--text-secondary)' }}>{value}</span>
                    </div>
                  ))}
                </div>

                {/* Manage button */}
                <ManageSubscriptionButton />

                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '12px' }}>
                  Manage billing, download invoices, update payment method, or cancel via the Dodo Payments customer portal.
                </p>
              </>
            ) : (
              <>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
                  You don't have an active plan. Start with a free AI audit to find out what's right for your business.
                </p>
                <Link href="/pricing" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
                  fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '14px',
                  padding: '12px 24px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                }}>
                  View Plans <ArrowUpRight size={14} />
                </Link>
              </>
            )}
          </div>

          {/* Business profile summary */}
          {profile && (
            <div style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-xl)',
              padding: '28px',
            }}>
              <h2 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
                Business Info
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Business', value: profile.business_name },
                  { label: 'Role', value: profile.role },
                  { label: 'Industry', value: profile.industry?.replace('_', ' ') },
                  { label: 'Country', value: profile.country },
                  { label: 'Revenue', value: profile.monthly_revenue },
                  { label: 'Team', value: profile.team_size },
                ].filter(({ value }) => value).map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>{label}</span>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Support card */}
          <div style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '28px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Shield size={18} color="var(--cyan-200)" />
              <h2 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Need Help?
              </h2>
            </div>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
              For anything system-related, billing disputes, or refund requests — email directly. Response within 24 hours.
            </p>
            <a href="mailto:rkaus@theparadox.online" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-full)',
              padding: '10px 20px', textDecoration: 'none',
              fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700,
              color: 'var(--cyan-200)',
            }}>
              rkaus@theparadox.online
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
