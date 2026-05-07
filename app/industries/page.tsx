import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Activity, Utensils, Home, Layers, Zap, Shield, Globe } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI Industry Solutions | The Paradox',
  description: 'Deep AI systems for high-stakes industries. Dental, Real Estate, Restaurants, and Agencies. Built for revenue, not just conversation.',
}

const INDUSTRIES = [
  {
    id: 'dental',
    title: 'Dental Practices',
    tag: 'HIPAA-AWARE',
    icon: Activity,
    color: 'var(--cyan-200)',
    description: 'Reduce no-shows by 35% and answer every call with AI patient intake. Integrates with Dentrix and OpenDental.',
    link: '/industries/dental',
    stat: '35% fewer no-shows'
  },
  {
    id: 'real-estate',
    title: 'Real Estate Teams',
    tag: 'LEAD-OPTIMIZED',
    icon: Home,
    color: 'var(--violet-400)',
    description: 'Instant lead qualification and automated property tours. Turn your CRM from a graveyard into a goldmine.',
    link: '/industries/real-estate',
    stat: '73% leads recovered'
  },
  {
    id: 'restaurant',
    title: 'Restaurants & Hospitality',
    tag: 'OMNICHANNEL',
    icon: Utensils,
    color: 'var(--ember-400)',
    description: 'Automated table booking and commission-free ordering via website, SMS, and Instagram DMs.',
    link: '/industries/restaurant',
    stat: '40% more bookings'
  },
  {
    id: 'agency',
    title: 'Marketing Agencies',
    tag: 'OPS-FOCUSED',
    icon: Layers,
    color: 'var(--green)',
    description: 'Automate client reporting, high-volume personalized outbound, and asset production at scale.',
    link: '/industries/agency',
    stat: '40% time recovered'
  }
]

export default function IndustriesHubPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div style={{ padding: '80px 0 64px', background: 'var(--gradient-hero-bg)', borderBottom: '1px solid var(--border-subtle)', textAlign: 'center' }}>
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>INDUSTRY DEPTH</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px', margin: '0 auto 20px', maxWidth: '800px' }}>
            Built for Your World.
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto' }}>
            Generic AI breaks in the real world. We build systems trained on your specific industry workflows, regulations, and customer expectations.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {INDUSTRIES.map((ind) => (
            <Link 
              key={ind.id} 
              href={ind.link}
              style={{
                display: 'flex', flexDirection: 'column',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)',
                padding: '40px',
                textDecoration: 'none',
                transition: 'all 300ms ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="industry-hub-card"
            >
              <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: `radial-gradient(circle at 100% 0%, ${ind.color}15, transparent 70%)`, pointerEvents: 'none' }} />
              
              <div style={{ width: '48px', height: '48px', background: `${ind.color}15`, border: `1px solid ${ind.color}30`, borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                <ind.icon size={24} color={ind.color} />
              </div>

              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', fontWeight: 700, color: ind.color, letterSpacing: '0.1em', marginBottom: '8px', display: 'block' }}>{ind.tag}</span>
              <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>{ind.title}</h2>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px', flex: 1 }}>{ind.description}</p>
              
              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>KEY METRIC</span>
                  <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '14px', fontWeight: 700, color: ind.color }}>{ind.stat}</span>
                </div>
                <ArrowRight size={20} color="var(--text-secondary)" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Integration Bar */}
      <div style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', padding: '40px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '24px' }}>NATIVE INTEGRATIONS</p>
          <div style={{ display: 'flex', gap: '32px', justifyContent: 'center', flexWrap: 'wrap', opacity: 0.6 }}>
            {['Dentrix', 'Follow Up Boss', 'kvCORE', 'Salesforce', 'Meta Ads', 'Google Business', 'OpenDental', 'HubSpot'].map(l => (
              <span key={l} style={{ fontFamily: 'Geist Mono, monospace', fontSize: '15px', fontWeight: 700, color: 'var(--text-secondary)' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Cross-Industry CTA */}
      <div style={{ padding: '100px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '24px' }}>Not In These Industries?</h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 40px', lineHeight: 1.65 }}>
            We often build custom multi-agent systems for unique business cases. If you have a high-volume process that needs AI, we can build it.
          </p>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '18px', padding: '18px 48px', borderRadius: 'var(--radius-full)', textDecoration: 'none', boxShadow: 'var(--shadow-cyan)' }}>
            Discuss Custom System <ArrowRight size={20} />
          </Link>
        </div>
      </div>

    </div>
  )
}
