import type { Metadata } from 'next'
import { PropertyBot } from '@/components/industries/PropertyBot'
import Link from 'next/link'
import { ArrowRight, Home, Key, Search, Users, MapPin, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI for Real Estate | EstateNexus | The Paradox',
  description: 'Instant lead qualification, automated property tours, and 24/7 client concierge for high-performance real estate teams. 48-hour deployment.',
}

const CAPABILITIES = [
  {
    icon: Users,
    title: 'Instant Lead Qualification',
    body: 'AI engages every new lead within 60 seconds. It asks about budget, timeline, and location preferences — then only passes qualified buyers to your CRM.',
    accent: 'var(--violet-400)',
  },
  {
    icon: Key,
    title: 'Automated Tour Scheduling',
    body: 'Syncs with your calendar to book property viewings instantly. It handles reschedules and sends gate codes or entry instructions 30 mins before the tour.',
    accent: 'var(--cyan-200)',
  },
  {
    icon: Search,
    title: 'Smart Property Matching',
    body: 'AI analyzes your listing database and sends personalized property matches to potential buyers based on their conversation history and search behavior.',
    accent: 'var(--ember-400)',
  },
  {
    icon: Zap,
    title: 'Neighborhood Concierge',
    body: 'Answers specific questions about schools, local amenities, and property history using real-time data feeds — even while you are at a closing.',
    accent: 'var(--green)',
  },
]

export default function RealEstatePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>REAL ESTATE AI SYSTEMS</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '20px',
              maxWidth: '850px',
              margin: '0 auto 20px',
            }}
          >
            Scale Your Agency,<br />Not Your Hours.
          </h1>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '18px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '520px',
              margin: '0 auto 32px',
            }}
          >
            Qualify leads at 3am, schedule tours automatically, and close more deals with the AI concierge built for realtors.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '16px',
                padding: '14px 32px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                boxShadow: 'var(--shadow-cyan)',
              }}
            >
              Get Real Estate AI Audit <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Property Bot */}
      <div style={{ padding: '80px 0', background: 'var(--bg-base)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>INTERACTIVE DEMO</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              The Concierge That Closes
            </h2>
          </div>
          <PropertyBot />
        </div>
      </div>

      {/* Benefits Grid */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {CAPABILITIES.map(({ icon: Icon, title, body, accent }) => (
              <div
                key={title}
                style={{
                  background: 'var(--bg-overlay)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ width: '48px', height: '48px', background: `${accent}15`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Icon size={24} color={accent} />
                </div>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>{title}</h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integration Logos */}
      <div style={{ padding: '64px 0', background: 'var(--bg-base)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '28px' }}>
            Seamless CRM & Listing Integration
          </p>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', opacity: 0.7 }}>
            {['Zillow', 'Follow Up Boss', 'kvCORE', 'MLS', 'Salesforce', 'HubSpot'].map((name) => (
              <span key={name} style={{ fontFamily: 'Geist Mono, monospace', fontSize: '16px', fontWeight: 700, color: 'var(--text-secondary)' }}>{name}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ padding: '100px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-accent)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '20px' }}>
            Stop Chasing Leads.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.6 }}>
            Let AI qualify and book them so you can focus on the closing table. EstateNexus deploys in 48 hours.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: 'var(--gradient-primary)', color: '#FFFFFF',
              fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '18px',
              padding: '18px 48px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
              boxShadow: 'var(--shadow-cyan)',
            }}
          >
            Deploy Your Agent <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
