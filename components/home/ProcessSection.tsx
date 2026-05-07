"use client"
import { useRef } from 'react'
import Link from 'next/link'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
import { MessageSquare, Layout, Rocket } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: MessageSquare,
    iconColor: 'var(--cyan-200)',
    title: 'Discovery Call',
    timeframe: 'Day 1',
    description: '30 minutes. We map your biggest communication gap. I bring the questions; you bring the war stories. No slides. No sales pitch.',
  },
  {
    number: '02',
    icon: Layout,
    iconColor: 'var(--violet-400)',
    title: 'Custom Architecture',
    timeframe: 'Days 2–5',
    description: 'I design the exact AI system for your specific workflow. You see the blueprint before a single line of code is written. You approve every piece.',
  },
  {
    number: '03',
    icon: Rocket,
    iconColor: 'var(--ember-400)',
    title: 'Deployed and Live',
    timeframe: 'Days 6–14',
    description: 'Your system goes live. Real calls, real conversations. I monitor the first 30 days and optimize until the numbers move in the right direction.',
  },
]

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section
      style={{
        background: 'var(--bg-elevated)',
        padding: '96px 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container" ref={containerRef}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '72px' }} className="animate-on-scroll">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>
            THE PROCESS
          </div>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: '16px' }}>
            From First Call to Full Deployment in 14 Days
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto' }}>
            No months-long projects. No vague timelines. A structured 14-day build that delivers 
            a working AI system — not a prototype.
          </p>
        </div>

        {/* Steps */}
        <div
          className="stagger process-steps"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '40px',
            position: 'relative',
            marginBottom: '56px',
          }}
        >
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block process-connector"
            style={{
              position: 'absolute',
              top: '48px',
              left: 'calc(33.33% + 16px)',
              right: 'calc(33.33% + 16px)',
              height: '1px',
              borderTop: '2px dashed var(--border-default)',
              zIndex: 0,
            }}
          />

          {STEPS.map(({ number, icon: Icon, iconColor, title, timeframe, description }) => (
            <div
              key={number}
              className="animate-on-scroll"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '16px',
                position: 'relative',
                zIndex: 1,
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  background: 'var(--bg-overlay)',
                  border: `1px solid ${iconColor}40`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={24} color={iconColor} />
              </div>

              <div>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: iconColor, fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                  {number} — {timeframe}
                </span>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px' }}>
                  {title}
                </h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }} className="animate-on-scroll">
          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: 600,
              fontSize: '16px',
              padding: '14px 32px',
              borderRadius: 'var(--radius-full)',
              textDecoration: 'none',
              transition: 'border-color 200ms ease, background 200ms ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--border-accent)'
              el.style.background = 'var(--bg-overlay)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--border-strong)'
              el.style.background = 'transparent'
            }}
          >
            Start With a Free Discovery →
          </Link>
        </div>
      </div>
    </section>
  )
}
