"use client"
import { useRef } from 'react'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
import { Phone, MessageSquare, Clock } from 'lucide-react'

const PROBLEMS = [
  {
    icon: Phone,
    iconColor: 'var(--ember-400)',
    stat: '62%',
    statColor: 'var(--ember-400)',
    title: 'Your Phone Rings After Hours',
    description: 'of calls to small businesses go to voicemail after 5pm. Of those, 60% don\'t call back. That voicemail is revenue you never see.',
  },
  {
    icon: MessageSquare,
    iconColor: 'var(--violet-400)',
    stat: '24hrs',
    statColor: 'var(--violet-400)',
    title: 'Messages Go Unanswered',
    description: 'Average response time for SMB direct messages. By morning, the prospect already booked with whoever answered at 11pm.',
  },
  {
    icon: Clock,
    iconColor: 'var(--cyan-200)',
    stat: '9×',
    statColor: 'var(--cyan-200)',
    title: 'Leads Die in the First 5 Minutes',
    description: 'Businesses responding within 5 minutes are 9x more likely to convert. Most businesses respond in hours. Most leads are already gone.',
  },
]

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section
      style={{
        background: 'var(--bg-base)',
        padding: '96px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container" ref={containerRef}>
        {/* Text block */}
        <div style={{ maxWidth: '640px', marginBottom: '64px' }} className="animate-on-scroll">
          <div className="section-label" style={{ marginBottom: '20px', color: 'var(--ember-400)' }}>
            <span style={{ width: 24, height: 2, background: 'var(--ember-400)', display: 'inline-block' }} />
            THE PROBLEM
          </div>
          <h2
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              marginBottom: '16px',
            }}
          >
            Every Missed Message Is a{' '}
            <span style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontWeight: 400 }}>
              Missed Invoice
            </span>
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            Business owners lose an average of $47,000 per year to leads and inquiries 
            that were never followed up on in time. Not because the leads were bad — 
            because no one was there to answer.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {PROBLEMS.map(({ icon: Icon, iconColor, stat, statColor, title, description }) => (
            <div
              key={title}
              className="animate-on-scroll"
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderTop: `3px solid ${iconColor}`,
                borderRadius: 'var(--radius-lg)',
                padding: '32px',
                transition: 'border-color 250ms ease, transform 250ms ease, box-shadow 250ms ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-4px)'
                el.style.boxShadow = 'var(--shadow-lg)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
              }}
            >
              <Icon size={32} color={iconColor} style={{ marginBottom: '20px' }} />
              <div
                style={{
                  fontFamily: 'Geist Mono, monospace',
                  fontSize: 'clamp(48px, 6vw, 64px)',
                  fontWeight: 700,
                  color: statColor,
                  lineHeight: 1,
                  marginBottom: '12px',
                  letterSpacing: '-0.02em',
                }}
              >
                {stat}
              </div>
              <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>
                {title}
              </h3>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
