"use client"
import Link from 'next/link'
import { useRef } from 'react'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
import { MessageCircle, CalendarCheck, Mic, TrendingUp, Network, Workflow } from 'lucide-react'

const SERVICES = [
  {
    icon: MessageCircle,
    accent: 'var(--cyan-200)',
    title: 'AI Communication Hub',
    description: 'Unify every inbound channel — phone, SMS, Instagram, Google — into one AI that responds in under 60 seconds, 24/7, in your brand\'s voice.',
    href: '/services#communication-hub',
  },
  {
    icon: CalendarCheck,
    accent: 'var(--green)',
    title: 'No-Show Prevention System',
    description: 'AI-powered risk scoring and reminder sequences that reduce appointment no-shows by 35%+ — tested across clinics, studios, and practices.',
    href: '/services#no-show',
  },
  {
    icon: Mic,
    accent: 'var(--violet-400)',
    title: 'AI Voice Receptionist',
    description: 'A voice agent that handles inbound calls exactly like a trained receptionist — but works nights, weekends, holidays, and never calls in sick.',
    href: '/services#voice',
  },
  {
    icon: TrendingUp,
    accent: 'var(--ember-400)',
    title: 'Lead Resurrection Engine',
    description: 'Cold leads don\'t die — they go quiet. Our AI reactivates 72-hour+ dead leads with personalized multi-channel outreach that sounds human.',
    href: '/services#lead-resurrection',
  },
  {
    icon: Network,
    accent: 'var(--cyan-200)',
    title: 'Multi-Agent AI Systems',
    description: 'Complex, custom multi-agent architectures for businesses that need AI to coordinate, delegate, and make decisions — not just respond.',
    href: '/services#multi-agent',
  },
  {
    icon: Workflow,
    accent: 'var(--violet-400)',
    title: 'Agentic Workflows',
    description: 'End-to-end AI pipelines that take a trigger and complete an entire workflow — research, draft, send, log — with zero human input.',
    href: '/services#agentic',
  },
]

export function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section style={{ background: 'var(--bg-base)', padding: '96px 0', position: 'relative' }}>
      <div className="orb orb-cyan" style={{ width: 400, height: 400, bottom: 0, right: '10%', opacity: 0.5, animationDelay: '-2s' }} />
      
      <div className="container" ref={containerRef}>
        {/* Header */}
        <div style={{ marginBottom: '64px', maxWidth: '600px' }} className="animate-on-scroll">
          <div className="section-label" style={{ marginBottom: '20px' }}>THE SOLUTION</div>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: '16px' }}>
            AI Systems That Handle the Gaps
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            Not chatbots. Not templates. Purpose-built AI infrastructure that works 
            the way your business works — and handles what your team doesn't have time for.
          </p>
        </div>

        {/* Grid */}
        <div
          className="stagger service-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {SERVICES.map(({ icon: Icon, accent, title, description, href }) => (
            <div
              key={title}
              className="animate-on-scroll"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderTop: `3px solid ${accent}`,
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                transition: 'transform 250ms ease, box-shadow 250ms ease, border-color 250ms ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-4px)'
                el.style.boxShadow = 'var(--shadow-lg)'
                el.style.borderColor = accent
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'var(--border-default)'
              }}
            >
              <Icon size={28} color={accent} />
              <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {title}
              </h3>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
                {description}
              </p>
              <Link
                href={href}
                style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600, color: accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll">
          <Link
            href="/services"
            style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 500, color: 'var(--cyan-200)', textDecoration: 'none' }}
          >
            View all services →
          </Link>
        </div>
      </div>
    </section>
  )
}
