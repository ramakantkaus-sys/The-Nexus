import type { Metadata } from 'next'
import { AgencyStack } from '@/components/industries/AgencyStack'
import Link from 'next/link'
import { ArrowRight, Layers, Target, Zap, Rocket, BarChart, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI for Agencies | ScaleEngine | The Paradox',
  description: 'Automate high-volume outbound, personalized reporting, and client onboarding. Built by agency owners, for agency owners. 48-hour deployment.',
}

const SYSTEMS = [
  {
    icon: Target,
    title: 'Hyper-Personalized Outbound',
    body: 'AI scans prospect LinkedIn profiles and websites to write "first lines" that actually get replies. Scale from 50 to 500 personalized emails daily without the manual labor.',
    accent: 'var(--cyan-200)',
  },
  {
    icon: Layers,
    title: 'Automated Client Onboarding',
    body: 'AI handles the "heavy lifting" of onboarding — collecting assets, setting up Slack channels, and creating project folders. Cut your kickoff time from days to minutes.',
    accent: 'var(--violet-400)',
  },
  {
    icon: BarChart,
    title: 'Self-Generating Client Reports',
    body: 'AI pulls data from Meta Ads, Google Ads, and CRM to write insightful, plain-english performance summaries. Your clients get high-level strategy, you save 20 hours a month.',
    accent: 'var(--ember-400)',
  },
  {
    icon: Rocket,
    title: 'Creative Asset Production',
    body: 'Generate hundreds of ad copy variations and basic image assets based on your winning creatives. Stop the creative fatigue before it starts.',
    accent: 'var(--green)',
  },
]

export default function AgencyPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(110,231,247,0.06) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>AGENCY GROWTH SYSTEMS</div>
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
            Built by Agency Owners,<br />Powered by AI.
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
            The outbound engine that never sleeps and the reporting system that writes itself. Scale your agency, not your overhead.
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
              Get Agency AI Audit <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)', padding: '24px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: '24px', flexWrap: 'wrap' }}>
            {[
              { stat: '10x', label: 'Outbound Capacity' },
              { stat: '85%', label: 'Onboarding Speed' },
              { stat: '20hrs', label: 'Monthly Reporting Saved' },
              { stat: '3.2x', label: 'Creative Throughput' },
            ].map(({ stat, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '32px', fontWeight: 700, color: 'var(--cyan-200)', margin: 0, letterSpacing: '-0.02em' }}>{stat}</p>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div style={{ padding: '80px 0', background: 'var(--bg-base)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>SYSTEM ARCHITECTURE</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Scale Without Headcount
            </h2>
          </div>
          <AgencyStack />
        </div>
      </div>

      {/* Solution Cards */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {SYSTEMS.map(({ icon: Icon, title, body, accent }) => (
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

      {/* Final CTA */}
      <div style={{ padding: '100px 0', background: 'var(--bg-base)', borderTop: '1px solid var(--border-accent)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '20px' }}>
            Ready to Run Lean?
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.6 }}>
            Replace expensive VAs and manual reporting with high-efficiency AI systems. 48-hour deployment.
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
            Deploy Your Engine <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
