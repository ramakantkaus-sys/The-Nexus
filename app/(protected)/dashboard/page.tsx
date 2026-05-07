import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import {
  getProfileByClerkId,
  getProjectsByClerkId,
  getActiveSubscription
} from '@/lib/db'
import { Zap, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | The Paradox',
  robots: { index: false, follow: false },
}

export default async function DashboardPage() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const [profile, projects, subscription] = await Promise.all([
    getProfileByClerkId(userId),
    getProjectsByClerkId(userId),
    getActiveSubscription(userId),
  ])

  const hasActiveSubscription = subscription?.status === 'active'
  const liveProjects = projects.filter(p => p.status === 'live')

  const greeting = (() => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  })()

  const name = profile?.first_name ?? 'there'

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(24px, 3vw, 36px)',
          fontWeight: 700, color: 'var(--text-primary)',
          letterSpacing: '-0.02em', lineHeight: 1.1,
          marginBottom: '6px',
        }}>
          {greeting}, {name}.
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)' }}>
          {liveProjects.length > 0
            ? `${liveProjects.length} system${liveProjects.length > 1 ? 's' : ''} live and running.`
            : hasActiveSubscription
              ? 'Your system is being set up. Hang tight.'
              : 'Your dashboard is ready. Start with a free audit.'
          }
        </p>
      </div>

      {/* Status bar — only show if subscribed */}
      {hasActiveSubscription && (
        <div style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '20px 24px',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--green)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {subscription.plan} plan · active
            </span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '24px' }}>
            {subscription.current_period_end && (
              <div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)', margin: '0 0 2px' }}>NEXT BILLING</p>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
                  {new Date(subscription.current_period_end).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            )}
            {subscription.amount && (
              <div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)', margin: '0 0 2px' }}>AMOUNT</p>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--text-secondary)', margin: 0 }}>
                  ${(subscription.amount / 100).toFixed(0)}/mo
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* No subscription CTA */}
      {!hasActiveSubscription && (
        <div style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(110,231,247,0.06) 0%, var(--bg-elevated) 60%)',
          border: '1px solid var(--border-accent)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px',
          marginBottom: '32px',
          textAlign: 'center',
        }}>
          <Zap size={28} color="var(--cyan-200)" style={{ marginBottom: '12px' }} />
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '8px' }}>
            No active plan yet.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 24px' }}>
            Start with a free AI audit. It's 15 minutes and tells you exactly what your business would get.
          </p>
          <Link href="/book" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
            fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px',
            padding: '14px 28px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
          }}>
            Book Free AI Audit <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {/* Active AI Systems */}
      {projects.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '16px' }}>
            Your AI Systems
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {projects.map((project) => {
              const statusColor = project.status === 'live'
                ? 'var(--green)'
                : project.health === 'issue'
                ? 'var(--red)'
                : 'var(--cyan-200)'

              const statusLabel = project.status === 'live' ? 'Live'
                : project.status === 'building' ? 'Building'
                : project.status === 'testing' ? 'Testing'
                : project.status === 'deploying' ? 'Deploying'
                : project.status === 'scoping' ? 'Scoping'
                : project.status

              return (
                <div key={project.id} style={{
                  background: 'var(--bg-elevated)',
                  border: `1px solid ${project.status === 'live' ? 'rgba(16,185,129,0.2)' : 'var(--border-default)'}`,
                  borderRadius: 'var(--radius-xl)',
                  padding: '24px',
                }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div>
                      <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px' }}>
                        {project.name}
                      </h3>
                      {project.description && (
                        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
                          {project.description}
                        </p>
                      )}
                    </div>
                    <span style={{
                      fontFamily: 'Geist Mono, monospace', fontSize: '10px',
                      fontWeight: 700, color: statusColor,
                      background: `${statusColor}15`,
                      border: `1px solid ${statusColor}30`,
                      padding: '4px 10px', borderRadius: 'var(--radius-full)',
                      textTransform: 'uppercase', letterSpacing: '0.06em',
                      flexShrink: 0, marginLeft: '8px',
                    }}>
                      {statusLabel}
                    </span>
                  </div>

                  {/* Metrics */}
                  {project.metric_label_1 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
                      {[
                        [project.metric_label_1, project.metric_value_1],
                        [project.metric_label_2, project.metric_value_2],
                        [project.metric_label_3, project.metric_value_3],
                      ].filter(([l]) => l).map(([label, value]) => (
                        <div key={label as string}>
                          <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '20px', fontWeight: 700, color: 'var(--cyan-200)', lineHeight: 1, marginBottom: '4px' }}>
                            {value}
                          </div>
                          <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)' }}>
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Go-live date */}
                  {project.go_live_date && project.status !== 'live' && (
                    <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={12} color="var(--text-tertiary)" />
                      <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                        Target go-live: {new Date(project.go_live_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  )}

                  {/* Notes */}
                  {project.notes && (
                    <div style={{ marginTop: '12px', background: 'var(--bg-overlay)', borderRadius: 'var(--radius-md)', padding: '12px 14px' }}>
                      <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                        💬 {project.notes}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Empty state: no projects yet */}
      {projects.length === 0 && hasActiveSubscription && (
        <div style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
          textAlign: 'center',
          marginBottom: '40px',
        }}>
          <Clock size={32} color="var(--text-tertiary)" style={{ marginBottom: '16px' }} />
          <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '8px' }}>
            Your system is being configured.
          </h3>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '380px', margin: '0 auto 20px' }}>
            Ramakant will update this dashboard once your system has been created. Usually within 24 hours of the kickoff call.
          </p>
          <Link href="/book" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-full)',
            padding: '10px 20px', textDecoration: 'none',
            fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700,
            color: 'var(--cyan-200)',
          }}>
            Book kickoff call →
          </Link>
        </div>
      )}

      {/* Quick actions */}
      <div>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '16px' }}>
          Quick Actions
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          {[
            { href: '/book', label: 'Book a Call', description: 'Schedule time with Ramakant', color: 'var(--cyan-200)' },
            { href: '/account', label: 'Manage Billing', description: 'View plan, invoices, cancel', color: 'var(--violet-400)' },
            { href: 'mailto:rkaus@theparadox.online', label: 'Email Ramakant', description: 'Fastest for urgent issues', color: 'var(--ember-400)' },
            { href: '/resources', label: 'Free Resources', description: 'Guides and frameworks', color: 'var(--green)' },
          ].map(({ href, label, description, color }) => (
            <Link key={href} href={href} style={{
              display: 'block', textDecoration: 'none',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: '20px',
              transition: 'all 200ms ease',
            }}
            >
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px' }}>{label}</p>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', margin: 0 }}>{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
