"use client"
import { useState, useRef } from 'react'
import { Check, Info, X } from 'lucide-react'
import Link from 'next/link'
import { CheckoutButton } from '@/components/pricing/CheckoutButton'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    prices: { monthly: 497, annual: 397 },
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
    popular: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    prices: { monthly: 997, annual: 797 },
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
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    prices: { monthly: 'Custom', annual: 'Custom' },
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
    popular: false,
  },
]

export function PricingSection() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section style={{ background: 'var(--bg-base)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-violet" style={{ width: 500, height: 500, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.4 }} />

      <div className="container" ref={containerRef}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }} className="animate-on-scroll">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>INVESTMENT</div>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Simple Pricing. Clear Value.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto' }}>
            Every engagement starts with a free AI audit. 
            You know exactly what you're getting before you commit.
          </p>
        </div>

        {/* Billing Toggle */}
        <div 
          className="animate-on-scroll"
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '64px' 
          }}
        >
          <span style={{ 
            fontFamily: 'Satoshi, sans-serif', 
            fontSize: '14px', 
            fontWeight: 500, 
            color: billing === 'monthly' ? 'var(--text-primary)' : 'var(--text-tertiary)',
            transition: 'color 200ms ease'
          }}>
            Monthly
          </span>
          <button
            onClick={() => setBilling(billing === 'monthly' ? 'annual' : 'monthly')}
            style={{
              width: '48px',
              height: '24px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-default)',
              position: 'relative',
              cursor: 'pointer',
              padding: '0',
            }}
            aria-label="Toggle billing period"
          >
            <div
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: 'var(--cyan-200)',
                position: 'absolute',
                top: '2px',
                left: billing === 'monthly' ? '2px' : 'calc(100% - 20px)',
                transition: 'left 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 0 10px rgba(110,231,247,0.4)',
              }}
            />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ 
              fontFamily: 'Satoshi, sans-serif', 
              fontSize: '14px', 
              fontWeight: 500, 
              color: billing === 'annual' ? 'var(--text-primary)' : 'var(--text-tertiary)',
              transition: 'color 200ms ease'
            }}>
              Annual
            </span>
            <span style={{
              fontFamily: 'Geist Mono, monospace',
              fontSize: '10px',
              fontWeight: 700,
              color: 'var(--green)',
              background: 'rgba(34,197,94,0.1)',
              padding: '2px 8px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(34,197,94,0.2)',
            }}>
              SAVE 20%
            </span>
          </div>
        </div>

        <div
          className="stagger pricing-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {PLANS.map(({ id, name, prices, period, description, features, popular }) => {
            const price = prices[billing as keyof typeof prices]
            const formattedPrice = typeof price === 'number' ? `$${price}` : price

            return (
              <div
                key={id}
                className={`animate-on-scroll ${popular ? 'pricing-popular' : ''}`}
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
                      {formattedPrice}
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
                {id === 'enterprise' ? (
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
                      transition: 'transform 200ms ease',
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-strong)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
                  >
                    Let's Talk →
                  </Link>
                ) : (
                  <CheckoutButton 
                    plan={id as 'starter' | 'growth'} 
                    billing={billing} 
                    popular={popular} 
                  />
                )}
              </div>
            )
          })}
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
