"use client"
import Link from 'next/link'
import { useRef } from 'react'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
import { Check, X } from 'lucide-react'

const PLANS = [
  {
    name: 'Starter',
    price: '$497',
    period: '/mo',
    description: 'Best for single-location practices and businesses getting started with AI.',
    features: [
      { text: 'AI Communication Hub (1 channel)', included: true },
      { text: 'Appointment reminders + confirmations', included: true },
      { text: '500 conversations/month', included: true },
      { text: '48hr deployment', included: true },
      { text: '30-day optimization period', included: true },
      { text: 'Custom integrations', included: false },
      { text: 'Multi-agent workflows', included: false },
    ],
    cta: 'Start With Audit',
    ctaStyle: 'secondary' as const,
    popular: false,
  },
  {
    name: 'Growth',
    price: '$997',
    period: '/mo',
    description: 'For growing practices that want full AI coverage across all channels.',
    features: [
      { text: 'AI Communication Hub (all channels)', included: true },
      { text: 'No-show prevention system', included: true },
      { text: 'AI voice receptionist', included: true },
      { text: '2,000 conversations/month', included: true },
      { text: 'CRM integration (1 system)', included: true },
      { text: 'Monthly optimization review', included: true },
      { text: 'Custom multi-agent systems', included: false },
    ],
    cta: 'Start With Audit',
    ctaStyle: 'primary' as const,
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Multi-location operations and businesses that need custom AI architecture.',
    features: [
      { text: 'Everything in Growth', included: true },
      { text: 'Custom multi-agent architecture', included: true },
      { text: 'Unlimited conversations', included: true },
      { text: 'Multiple CRM integrations', included: true },
      { text: 'Dedicated Slack channel', included: true },
      { text: 'Weekly strategy reviews', included: true },
      { text: 'Custom AI voice persona', included: true },
    ],
    cta: "Let's Talk →",
    ctaStyle: 'secondary' as const,
    popular: false,
  },
]

export function PricingSection() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section style={{ background: 'var(--bg-base)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-violet" style={{ width: 500, height: 500, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.4 }} />

      <div className="container" ref={containerRef}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }} className="animate-on-scroll">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>INVESTMENT</div>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Simple Pricing. Clear Value.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto' }}>
            Every engagement starts with a free AI audit. 
            You know exactly what you're getting before you commit.
          </p>
        </div>

        <div
          className="stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {PLANS.map(({ name, price, period, description, features, cta, ctaStyle, popular }) => (
            <div
              key={name}
              className="animate-on-scroll"
              style={{
                background: popular ? 'var(--bg-overlay)' : 'var(--bg-elevated)',
                border: popular ? '1px solid var(--cyan-200)' : '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)',
                padding: '40px 32px',
                transform: popular ? 'translateY(-16px)' : 'translateY(0)',
                boxShadow: popular ? 'var(--shadow-cyan)' : 'none',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              {/* Popular badge */}
              {popular && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--gradient-cyan)',
                    color: 'var(--text-inverse)',
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '4px 16px',
                    borderRadius: 'var(--radius-full)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              {/* Header */}
              <div>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '13px' }}>
                  {name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '48px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                    {price}
                  </span>
                  {period && (
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)' }}>
                      {period}
                    </span>
                  )}
                </div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {description}
                </p>
              </div>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                {features.map(({ text, included }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    {included
                      ? <Check size={16} color="var(--green)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      : <X size={16} color="var(--text-tertiary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    }
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: included ? 'var(--text-secondary)' : 'var(--text-tertiary)' }}>
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '14px 24px',
                  borderRadius: 'var(--radius-full)',
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  textDecoration: 'none',
                  transition: 'transform 200ms ease, box-shadow 200ms ease',
                  ...(ctaStyle === 'primary'
                    ? {
                        background: 'var(--gradient-cyan)',
                        color: 'var(--text-inverse)',
                        boxShadow: 'var(--shadow-cyan)',
                      }
                    : {
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                      }
                  ),
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p
          className="animate-on-scroll"
          style={{
            textAlign: 'center',
            fontFamily: 'Satoshi, sans-serif',
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            marginTop: '40px',
          }}
        >
          All plans include: Free AI Audit · 30-day optimization guarantee · HIPAA-aware setup available
        </p>
      </div>
    </section>
  )
}
