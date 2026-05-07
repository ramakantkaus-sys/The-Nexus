"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import {
  LayoutDashboard, CreditCard,
  Calendar, ExternalLink
} from 'lucide-react'

interface DashboardSidebarProps {
  user: {
    firstName: string | null
    lastName: string | null
    email: string
    imageUrl: string | null
  }
  subscription: any
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/account', label: 'Account & Billing', icon: CreditCard },
  { href: '/book', label: 'Book a Call', icon: Calendar, external: false },
]

const EXTERNAL_LINKS = [
  { href: '/', label: 'Back to Website', icon: ExternalLink },
]

export function DashboardSidebar({ user, subscription }: DashboardSidebarProps) {
  const pathname = usePathname()

  const planLabel = subscription?.plan
    ? `${subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)} Plan`
    : 'No active plan'

  const planColor = subscription?.status === 'active'
    ? 'var(--green)'
    : 'var(--text-tertiary)'

  return (
    <aside style={{
      borderRight: '1px solid var(--border-subtle)',
      background: 'var(--bg-elevated)',
      padding: '32px 0',
      display: 'flex',
      flexDirection: 'column',
      position: 'sticky',
      top: '64px',
      height: 'calc(100vh - 64px)',
      overflowY: 'auto',
    }}>

      {/* Logo area */}
      <div style={{ padding: '0 24px 24px', borderBottom: '1px solid var(--border-subtle)', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--gradient-primary)', borderRadius: '8px', flexShrink: 0 }} />
          <div>
            <p style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              The Paradox
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: planColor, flexShrink: 0 }} />
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '10px', color: planColor, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {planLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 12px' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <li key={href}>
                <Link href={href} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '10px 12px', borderRadius: 'var(--radius-md)',
                  marginBottom: '2px', textDecoration: 'none',
                  background: active ? 'rgba(110,231,247,0.08)' : 'transparent',
                  border: active ? '1px solid rgba(110,231,247,0.15)' : '1px solid transparent',
                  transition: 'all 200ms ease',
                }}>
                  <Icon size={16} color={active ? 'var(--cyan-200)' : 'var(--text-tertiary)'} />
                  <span style={{
                    fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: active ? 700 : 500,
                    color: active ? 'var(--cyan-200)' : 'var(--text-secondary)',
                  }}>
                    {label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
          {EXTERNAL_LINKS.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '10px 12px', borderRadius: 'var(--radius-md)',
              textDecoration: 'none', transition: 'all 200ms ease',
            }}>
              <Icon size={14} color="var(--text-tertiary)" />
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>
                {label}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      {/* User area */}
      <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <UserButton />
        <div style={{ minWidth: 0 }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.firstName ? `${user.firstName} ${user.lastName ?? ''}`.trim() : 'Welcome'}
          </p>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.email}
          </p>
        </div>
      </div>
    </aside>
  )
}
