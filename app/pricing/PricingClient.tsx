"use client"
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, X, ChevronDown, Shield, Zap, Clock, RefreshCw } from 'lucide-react'
import { CheckoutButton } from '@/components/pricing/CheckoutButton'

// ─── DATA ─────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    badge: null,
    monthlyPrice: 497,
    annualPrice: 397,
    description: 'Single-location businesses getting their first AI system deployed and running.',
    features: [
      { text: 'AI Communication Hub (1 channel)', included: true },
      { text: 'Appointment reminders + confirmations', included: true },
      { text: '500 AI conversations/month', included: true },
      { text: '48-hour deployment', included: true },
      { text: '30-day optimization included', included: true },
      { text: 'Email support', included: true },
      { text: 'AI Voice Receptionist', included: false },
      { text: 'Custom CRM integrations', included: false },
      { text: 'Multi-agent workflows', included: false },
      { text: 'Dedicated Slack channel', included: false },
    ],
    cta: 'Select Starter',
    accent: 'var(--text-tertiary)',
    glowColor: 'rgba(255,255,255,0.03)',
    popular: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    badge: 'MOST POPULAR',
    monthlyPrice: 997,
    annualPrice: 797,
    description: 'For businesses ready for full AI coverage — every channel, every hour, every lead.',
    features: [
      { text: 'AI Communication Hub (all channels)', included: true },
      { text: 'No-show prevention system', included: true },
      { text: 'AI Voice Receptionist', included: true },
      { text: '2,000 AI conversations/month', included: true },
      { text: 'CRM integration (1 system)', included: true },
      { text: 'Monthly optimization review', included: true },
      { text: 'Priority email + chat support', included: true },
      { text: 'Custom multi-agent systems', included: false },
      { text: 'Dedicated Slack channel', included: false },
      { text: 'Custom AI voice persona', included: false },
    ],
    cta: 'Select Growth',
    accent: 'var(--cyan-200)',
    glowColor: 'rgba(110,231,247,0.06)',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'FOR SCALE',
    monthlyPrice: 2497,
    annualPrice: 1997,
    description: 'Custom AI infrastructure for multi-location operations and specialized workflows.',
    features: [
      { text: 'Everything in Growth', included: true },
      { text: 'Custom multi-agent architecture', included: true },
      { text: 'Unlimited conversations', included: true },
      { text: 'Multi-system CRM integration', included: true },
      { text: 'Dedicated Slack channel', included: true },
      { text: 'Weekly strategy reviews', included: true },
      { text: 'Custom AI voice persona', included: true },
      { text: 'Priority 24/7 technical support', included: true },
    ],
    cta: 'Contact for Enterprise',
    accent: 'var(--violet-400)',
    glowColor: 'rgba(139,63,247,0.06)',
    popular: false,
  },
]

const FAQS = [
  {
    q: 'What exactly happens in the free AI audit?',
    a: "It's a 15–30 minute call where I map your current communication and operational gaps. I'll ask specific questions about your inbound volume, response rates, and what your team spends time on that shouldn't require human attention. At the end, I give you an honest assessment: what AI can fix, what it can't, and what it would take. No pitch, no pressure.",
  },
  {
    q: 'How long does deployment actually take?',
    a: 'For Starter and Growth plans, 48–72 hours for the core system. Custom multi-agent Enterprise builds typically take 10–14 days. I quote a hard deadline before we start — not an estimate.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Monthly plans have no long-term commitment and require 30 days notice to cancel. Annual plans are billed upfront and represent a commitment for the 12-month period in exchange for the discount.',
  },
  {
    q: 'What if the AI makes a mistake?',
    a: 'All systems include human escalation. If the AI is uncertain, it hands off to your team. I also review edge cases during the first 30 days and retrain the models to handle them. You are never left with a "black box" that says the wrong thing.',
  },
]

export function PricingClient() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div style={{ padding: '96px 0 64px', background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139,63,247,0.06) 0%, transparent 70%)', borderBottom: '1px solid var(--border-subtle)', textAlign: 'center' }}>
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '24px' }}>INVESTMENT</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px' }}>
            AI Systems That <br />Pay For Themselves.
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto 40px' }}>
            Transparent pricing for businesses ready to recover lost revenue. 
            No hidden setup fees. No complex contracts.
          </p>

          {/* Billing Toggle */}
          <div style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', padding: '4px', borderRadius: 'var(--radius-full)', marginBottom: '12px' }}>
            <button 
              onClick={() => setBilling('monthly')}
              style={{ padding: '8px 24px', borderRadius: 'var(--radius-full)', border: 'none', background: billing === 'monthly' ? 'rgba(255,255,255,0.08)' : 'transparent', color: billing === 'monthly' ? 'var(--text-primary)' : 'var(--text-tertiary)', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 200ms ease' }}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBilling('annual')}
              style={{ padding: '8px 24px', borderRadius: 'var(--radius-full)', border: 'none', background: billing === 'annual' ? 'rgba(255,255,255,0.08)' : 'transparent', color: billing === 'annual' ? 'var(--text-primary)' : 'var(--text-tertiary)', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 200ms ease' }}
            >
              Annual
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', fontWeight: 700, color: 'var(--cyan-200)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Save 20% with annual billing</span>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="container" style={{ padding: '80px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'start' }}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: plan.popular ? 'var(--bg-overlay)' : 'var(--bg-elevated)',
                border: `1px solid ${plan.popular ? plan.accent : 'var(--border-default)'}`,
                borderRadius: 'var(--radius-2xl)',
                padding: '48px 40px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '32px',
                transition: 'all 300ms ease',
                boxShadow: plan.popular ? `0 20px 40px -20px ${plan.accent}30` : 'none',
              }}
            >
              {plan.badge && (
                <div style={{ position: 'absolute', top: '-14px', left: '40px', background: plan.popular ? 'var(--gradient-cyan)' : 'var(--bg-base)', border: `1px solid ${plan.popular ? 'transparent' : 'var(--border-strong)'}`, color: plan.popular ? 'var(--text-inverse)' : 'var(--text-primary)', fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', padding: '4px 16px', borderRadius: 'var(--radius-full)', zIndex: 10 }}>
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 800, color: plan.accent, marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
                  <span style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '56px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                    ${billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                  </span>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-tertiary)' }}>/mo</span>
                </div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{plan.description}</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
                {plan.features.map(({ text, included }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {included ? <Check size={16} color={plan.accent} strokeWidth={3} /> : <X size={16} color="var(--text-tertiary)" />}
                    </div>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: included ? 'var(--text-secondary)' : 'var(--text-tertiary)', lineHeight: 1.5 }}>{text}</span>
                  </div>
                ))}
              </div>

              {plan.id === 'enterprise' ? (
                <Link
                  href="/contact?plan=enterprise"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '14px 24px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px', textDecoration: 'none', transition: 'all 200ms ease' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >
                  Contact for Quote <ArrowRight size={16} />
                </Link>
              ) : (
                <CheckoutButton 
                  plan={plan.id as 'starter' | 'growth'} 
                  billing={billing} 
                  label={plan.cta}
                  style={plan.popular ? { background: 'var(--gradient-cyan)', color: 'var(--text-inverse)' } : { background: 'transparent', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Trust Grid */}
      <div style={{ background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', padding: '64px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
            {[
              { icon: Shield, title: 'No Hidden Fees', text: 'Deployment and optimization are included in the price.' },
              { icon: Zap, title: 'Rapid Deployment', text: 'Your base system is live within 48-72 hours of onboarding.' },
              { icon: Clock, title: 'Risk-Free Guarantee', text: 'Full refund if the system isn\'t running within 14 days.' },
              { icon: RefreshCw, title: 'Always Improving', text: 'Monthly optimization logs included in all Growth plans.' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} style={{ textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
                  <Icon size={20} color="var(--cyan-200)" />
                </div>
                <h4 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>{title}</h4>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div style={{ padding: '96px 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>COMMON QUESTIONS</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Honest Answers.</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQS.map(({ q, a }, i) => (
              <div key={i} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 32px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '20px' }}>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', fontWeight: 600, color: 'var(--text-primary)' }}>{q}</span>
                  <ChevronDown size={20} color="var(--text-tertiary)" style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 300ms ease' }} />
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 32px 24px' }}>
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ padding: '96px 0', textAlign: 'center', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '24px' }}>Still Unsure? Start with the Audit.</h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '500px', margin: '0 auto 40px' }}>
            15 minutes. Zero pitch. Just a clear roadmap for what AI would actually look like in your business.
          </p>
          <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'var(--gradient-primary)', color: '#FFFFFF', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '17px', padding: '18px 48px', borderRadius: 'var(--radius-full)', textDecoration: 'none', boxShadow: 'var(--shadow-cyan)' }}>
            Book Your Free AI Audit <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
