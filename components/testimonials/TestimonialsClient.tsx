"use client"
import { useState } from 'react'
import { Star, Quote } from 'lucide-react'
import Link from 'next/link'

const METRICS = [
  { value: '6', suffix: '+', label: 'AI systems deployed' },
  { value: '35', suffix: '%', label: 'Avg no-show reduction' },
  { value: '100', suffix: '%', label: 'Calls answered' },
  { value: '48', suffix: 'hrs', label: 'Avg deployment time' },
]

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    title: 'Owner, Bright Smile Dental Group',
    location: 'Phoenix, AZ',
    industry: 'Dental',
    initials: 'SC',
    rating: 5,
    quote: 'We were losing 3–4 appointments a day to no-calls-no-shows. DentalMind has been running for 90 days and our no-show rate is down 38%. The ROI paid for itself in the second week.',
    result: '38% no-show reduction in 90 days',
    resultColor: 'var(--cyan-200)',
    featured: true,
  },
  {
    id: 2,
    name: 'Marcus Rivera',
    title: 'Team Lead, Rivera Real Estate Group',
    location: 'Austin, TX',
    industry: 'Real Estate',
    initials: 'MR',
    rating: 5,
    quote: 'We had over 800 dead leads sitting in our CRM. LeadRevive re-engaged 73% of them in 3 weeks. We closed 4 deals from leads we\'d written off completely. Wild.',
    result: '4 closed deals from "dead" leads',
    resultColor: 'var(--ember-400)',
    featured: true,
  },
  {
    id: 3,
    name: 'Priya Mehta',
    title: 'GM, Spice Garden Restaurant Group (3 locations)',
    location: 'London, UK',
    industry: 'Restaurant',
    initials: 'PM',
    rating: 5,
    quote: "Before RestaurantMind, we'd lose Friday night reservations because the DMs came in at 11pm and nobody saw them until morning. Now we capture every booking the moment it comes in. Bookings are up 40%.",
    result: '40% more bookings captured',
    resultColor: 'var(--green)',
    featured: false,
  },
  {
    id: 4,
    name: 'James Thornton',
    title: 'Founder, Apex Digital Agency',
    location: 'Sydney, AU',
    industry: 'Agency',
    initials: 'JT',
    rating: 5,
    quote: "My AMs were spending Mondays writing the same client report over and over. AgencyPilot does it in under 2 minutes now. They're spending that time on actual strategy. First month saw a 40% improvement in AM utilization.",
    result: '40% AM time recovered',
    resultColor: 'var(--violet-400)',
    featured: false,
  },
]

const INDUSTRIES = ['All', 'Dental', 'Real Estate', 'Restaurant', 'Agency']

export function TestimonialsClient() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.industry === activeFilter)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* HERO */}
      <div style={{
        padding: '80px 0 64px',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(110,231,247,0.06) 0%, transparent 70%)',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>PROVEN RESULTS</div>
          <h1 style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700,
            color: 'var(--text-primary)', letterSpacing: '-0.02em',
            lineHeight: 1.05, marginBottom: '20px', maxWidth: '700px',
          }}>
            Numbers Don't Lie.
            <br />
            <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Neither Do Clients.
            </span>
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            Real results from real businesses. Not projections, not estimates — actual numbers from deployed systems.
          </p>
        </div>
      </div>

      {/* METRICS BAR */}
      <div style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)', padding: '40px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '32px' }}>
            {METRICS.map(({ value, suffix, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '40px', fontWeight: 700, color: 'var(--cyan-200)', lineHeight: 1, marginBottom: '8px' }}>
                  {value}<span style={{ fontSize: '24px' }}>{suffix}</span>
                </div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FILTER + TESTIMONIALS */}
      <div style={{ padding: '72px 0 96px' }}>
        <div className="container">

          {/* Filter bar */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '48px' }}>
            {INDUSTRIES.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)} style={{
                fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700,
                padding: '8px 20px', borderRadius: 'var(--radius-full)',
                border: activeFilter === f ? 'none' : '1px solid var(--border-default)',
                background: activeFilter === f ? 'var(--gradient-cyan)' : 'transparent',
                color: activeFilter === f ? 'var(--text-inverse)' : 'var(--text-secondary)',
                cursor: 'pointer', transition: 'all 200ms ease',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>{f}</button>
            ))}
          </div>

          {/* Testimonial cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {filtered.map((t) => (
              <div key={t.id} className="testimonial-card" style={{
                background: t.featured ? 'var(--bg-overlay)' : 'var(--bg-elevated)',
                border: t.featured ? '1px solid var(--border-accent)' : '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)', padding: '32px',
                transition: 'transform 200ms ease',
                position: 'relative',
              }}>
                {/* Quote icon */}
                <Quote size={28} color={t.resultColor} style={{ opacity: 0.3, marginBottom: '20px' }} />

                {/* Stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill={t.resultColor} color={t.resultColor} />
                  ))}
                </div>

                {/* Quote */}
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-primary)', lineHeight: 1.75, marginBottom: '24px', fontStyle: 'italic' }}>
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Result badge */}
                <div style={{
                  display: 'inline-block', marginBottom: '24px',
                  background: `${t.resultColor}15`,
                  border: `1px solid ${t.resultColor}30`,
                  borderRadius: 'var(--radius-full)',
                  padding: '6px 14px',
                  fontFamily: 'Geist Mono, monospace', fontSize: '12px',
                  color: t.resultColor, letterSpacing: '0.04em',
                }}>
                  ↑ {t.result}
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: 'var(--border-subtle)', marginBottom: '20px' }} />

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: `${t.resultColor}20`,
                    border: `2px solid ${t.resultColor}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: t.resultColor }}>{t.initials}</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px' }}>{t.name}</p>
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-secondary)', margin: '0 0 2px' }}>{t.title}</p>
                    <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'var(--text-tertiary)', margin: 0 }}>{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* FINAL CTA */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Want your business here?
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 36px' }}>Start with a free AI audit. Zero commitment. Just clarity.</p>
          <Link href="/contact" className="cta-book-btn" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            background: 'var(--gradient-primary)', color: 'var(--text-inverse)',
            fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '17px',
            padding: '18px 40px', borderRadius: 'var(--radius-full)',
            textDecoration: 'none', transition: 'opacity 200ms ease',
          }}>Book Free AI Audit →</Link>
        </div>
      </div>

      <style>{`
        .testimonial-card:hover { transform: translateY(-2px) !important; }
        .cta-book-btn:hover { opacity: 0.9 !important; }
      `}</style>
    </div>
  )
}
