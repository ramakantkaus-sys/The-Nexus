import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Clock, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Case Studies | The Paradox',
  description: 'Deep-dive breakdowns of AI systems built by The Paradox. Problem, system architecture, and real measurable results.',
}

const CASE_STUDIES = [
  {
    id: 'dentalmind',
    slug: '/industries/dental',
    tag: 'DENTAL PRACTICE',
    tagColor: 'var(--cyan-200)',
    title: 'DentalMind: 38% Fewer No-Shows in 90 Days',
    client: 'Single-location dental practice, Phoenix AZ',
    problem: 'The practice was losing 3–4 appointments per day to no-calls-no-shows, representing $800–1,200/day in lost chair time. The front desk team was also answering repetitive appointment calls during patient-facing hours.',
    system: 'AI voice receptionist (answers 100% of inbound calls), automated confirmation + reminder sequence (48hr, 24hr, 2hr before appointment), cancellation slot-fill workflow that contacts the next available patient automatically.',
    results: [
      { metric: '38%', label: 'Reduction in no-shows' },
      { metric: '$1,100+', label: 'Daily chair time recovered (avg)' },
      { metric: '100%', label: 'Calls answered vs ~67% before' },
    ],
    timeToResult: '30 days post-deployment',
    deployment: '48 hours',
    accentColor: 'var(--cyan-200)',
  },
  {
    id: 'leadrevive',
    slug: '/industries/real-estate',
    tag: 'REAL ESTATE',
    tagColor: 'var(--ember-400)',
    title: 'LeadRevive: 4 Closed Deals From 800 Dead Leads',
    client: 'Real estate team, Austin TX (12 agents)',
    problem: 'The team had accumulated 847 leads from the past 18 months that were marked "cold" in Follow Up Boss. No agent had bandwidth to manually re-engage them.',
    system: 'Automated lead scoring to identify most likely to re-engage, AI-personalized re-engagement sequences (SMS + email), response detection and automatic routing to the right agent with full context.',
    results: [
      { metric: '73%', label: 'Cold leads re-engaged within 3 weeks' },
      { metric: '4', label: 'Deals closed from re-engaged leads (first 60 days)' },
      { metric: '6×', label: 'Response rate vs previous manual attempts' },
    ],
    timeToResult: '60 days post-deployment',
    deployment: '72 hours',
    accentColor: 'var(--ember-400)',
  },
  {
    id: 'restaurantmind',
    slug: '/industries/restaurant',
    tag: 'RESTAURANT GROUP',
    tagColor: 'var(--green)',
    title: 'RestaurantMind: 40% Booking Increase, Zero Missed DMs',
    client: 'Restaurant group, 3 London locations',
    problem: 'Over 40% of reservation requests were coming through Instagram and WhatsApp DMs after 10pm, when no staff were online. These bookings were going straight to competitors.',
    system: 'Meta Business Suite + WhatsApp integration: AI agent monitors all DMs 24/7, confirms reservations, pushes bookings to OpenTable POS, sends day-before reminders via WhatsApp.',
    results: [
      { metric: '40%', label: 'Increase in total bookings captured' },
      { metric: '< 60s', label: 'Average DM response time (was 9+ hours)' },
      { metric: '100%', label: 'Late-night inquiry capture rate' },
    ],
    timeToResult: '14 days post-deployment',
    deployment: '48 hours',
    accentColor: 'var(--green)',
  },
  {
    id: 'agencypilot',
    slug: '/industries/agency',
    tag: 'DIGITAL AGENCY',
    tagColor: 'var(--violet-400)',
    title: 'AgencyPilot: 40% of AM Time Reclaimed',
    client: 'Digital marketing agency, Sydney AU (12 client accounts)',
    problem: 'Account managers were spending Monday mornings (est. 3-4 hours each) generating weekly performance summaries from GA4 and Meta Ads data before sending client emails.',
    system: 'GA4 + Meta Ads API integration: AgencyPilot pulls weekly data at 6am Monday, generates narrative summaries per client, flags anomalies, drafts the client-facing email, and routes for final AM approval before sending.',
    results: [
      { metric: '40%', label: 'AM time recovered per week' },
      { metric: '< 2min', label: 'Report generation time (was 45 min manual)' },
      { metric: '100%', label: 'On-time Monday report delivery (was ~60%)' },
    ],
    timeToResult: '7 days post-deployment',
    deployment: '72 hours',
    accentColor: 'var(--violet-400)',
  },
]

export default function CaseStudiesPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* HERO */}
      <div style={{ padding: '80px 0 64px', background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(110,231,247,0.06) 0%, transparent 70%)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>PROOF</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px', maxWidth: '700px' }}>
            Case Studies
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            What happened when AI systems were deployed inside real businesses — before, system built, and after.
          </p>
        </div>
      </div>

      {/* CASE STUDIES */}
      <div style={{ padding: '80px 0 96px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            {CASE_STUDIES.map(({ id, slug, tag, tagColor, title, client, problem, system, results, deployment, accentColor }) => (
              <article key={id} className="case-study-card" style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                transition: 'border-color 200ms ease',
              }}>
                {/* Card header */}
                <div style={{ padding: '36px 40px 28px', borderBottom: '1px solid var(--border-subtle)', background: `radial-gradient(ellipse 80% 60% at 0% 50%, ${accentColor}06 0%, transparent 60%)` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, color: tagColor, background: `${tagColor}15`, border: `1px solid ${tagColor}30`, padding: '4px 12px', borderRadius: 'var(--radius-full)', letterSpacing: '0.08em' }}>{tag}</span>
                    <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'var(--text-tertiary)' }}>Deployed: {deployment}</span>
                  </div>
                  <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: '8px' }}>{title}</h2>
                  <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)' }}>{client}</p>
                </div>

                {/* Card body */}
                <div style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '40px' }}>
                  <div>
                    <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: accentColor, letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>The Problem</p>
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{problem}</p>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: accentColor, letterSpacing: '0.1em', marginBottom: '10px', textTransform: 'uppercase' }}>System Built</p>
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.75 }}>{system}</p>
                  </div>
                </div>

                {/* Results bar */}
                <div style={{ padding: '24px 40px', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-overlay)', display: 'flex', flexWrap: 'wrap', gap: '40px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px' }}>
                    {results.map(({ metric, label }) => (
                      <div key={label}>
                        <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '28px', fontWeight: 700, color: accentColor, lineHeight: 1, marginBottom: '4px' }}>{metric}</div>
                        <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-secondary)' }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  <Link href={slug} className="case-study-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: accentColor, textDecoration: 'none', flexShrink: 0, transition: 'opacity 200ms ease' }}>
                    View Industry Page <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .case-study-card:hover { border-color: var(--border-strong) !important; }
        .case-study-link:hover { opacity: 0.8 !important; }
        @media (max-width: 640px) {
          .case-study-card > div { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}} />
    </div>
  )
}
