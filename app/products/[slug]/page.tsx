'use client'

import { use, useState, useEffect } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Check, 
  X, 
  Pencil, 
  Network, 
  FileText, 
  Briefcase, 
  Users, 
  Grid, 
  ChevronDown,
  ArrowLeft
} from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function PsycheOSPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const { slug } = resolvedParams

  if (slug !== 'psyche-os') {
    return notFound()
  }

  const [isLoading, setIsLoading] = useState<string | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  async function handlePurchase(priceKey: 'PSYCHE_OS_PERSONAL' | 'PSYCHE_OS_PROFESSIONAL') {
    setIsLoading(priceKey)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceKey }),
      })
      
      const data = await response.json()
      
      if (data.url) {
        window.location.href = data.url  // Redirect to Stripe Checkout
      } else {
        throw new Error(data.error || 'No checkout URL returned')
      }
    } catch (error: any) {
      console.error('Checkout error:', error)
      setIsLoading(null)
      setToastMessage(error.message || 'Something went wrong. Please try again.')
      setShowToast(true)
      setTimeout(() => setShowToast(false), 4000)
    }
  }

  const [activeTab, setActiveTab] = useState<'personal' | 'professional'>('personal')
  
  // Animation refs
  const heroRef = useScrollAnimation<HTMLDivElement>()
  const whatYouGetRef = useScrollAnimation<HTMLElement>()
  const howItWorksRef = useScrollAnimation<HTMLElement>()
  const whoItIsForRef = useScrollAnimation<HTMLElement>()
  const tableRef = useScrollAnimation<HTMLElement>()
  const pricingRef = useScrollAnimation<HTMLElement>()

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  const dimensions = [
    { num: '01', color: 'var(--cyan-200)', name: 'Cognitive Architecture', desc: 'How you process information and form decisions' },
    { num: '02', color: 'var(--violet-400)', name: 'Emotional Regulation', desc: 'How you handle stress, uncertainty, and emotion' },
    { num: '03', color: 'var(--ember-400)', name: 'Communication Style', desc: 'How you express yourself and read others' },
    { num: '04', color: 'var(--cyan-300)', name: 'Social Dynamics', desc: 'How you navigate relationships and groups' },
    { num: '05', color: 'var(--violet-200)', name: 'Risk Tolerance', desc: 'How you approach uncertainty and opportunity' },
    { num: '06', color: 'var(--ember-300)', name: 'Creative Capacity', desc: 'How you generate and evaluate new ideas' },
    { num: '07', color: 'var(--cyan-200)', name: 'Resilience Framework', desc: 'How you recover and adapt under pressure' },
    { num: '08', color: 'var(--violet-400)', name: 'Core Values System', desc: 'What actually drives your decisions beneath the surface' }
  ]

  const comparisonData = [
    { feature: 'Multi-agent AI analysis', psyche: true, traditional: 'A quiz with predetermined buckets' },
    { feature: 'Behavioral pattern mapping', psyche: true, traditional: 'An MBTI derivative' },
    { feature: 'Real-time parallel processing', psyche: true, traditional: 'A horoscope or archetype label' },
    { feature: 'Structured, actionable output', psyche: true, traditional: 'Therapy or clinical diagnosis' },
    { feature: 'Delivered in seconds', psyche: true, traditional: 'A 5-day waiting period' }
  ]

  return (
    <main style={{ backgroundColor: 'var(--bg-base)', minHeight: '100vh', color: 'var(--text-primary)' }}>
      {/* SECTION 1: PRODUCT HERO */}
      <section 
        ref={heroRef}
        className="animate-on-scroll"
        style={{ 
          background: 'var(--gradient-hero-bg)', 
          padding: '144px 0 80px', 
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '760px', margin: '0 auto' }}>
          {/* BREADCRUMB */}
          <nav style={{ marginBottom: '32px' }}>
            <Link href="/products" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 400, color: 'var(--cyan-200)', textDecoration: 'none' }}>
              Products
            </Link>
            <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 400, color: 'var(--text-tertiary)' }}> / PSYCHE OS</span>
          </nav>

          {/* BADGE ROW */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '32px' }}>
            <span style={{ 
              background: 'rgba(110,231,247,0.08)', 
              border: '1px solid rgba(110,231,247,0.2)', 
              color: 'var(--cyan-200)', 
              fontFamily: 'Satoshi, sans-serif', 
              fontWeight: 700, 
              fontSize: '11px', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              borderRadius: 'var(--radius-full)', 
              padding: '6px 14px' 
            }}>
              PSYCHOLOGICAL INTELLIGENCE
            </span>
            <span style={{ 
              background: 'rgba(16,185,129,0.1)', 
              border: '1px solid rgba(16,185,129,0.3)', 
              color: 'var(--green)', 
              fontFamily: 'Satoshi, sans-serif', 
              fontWeight: 700, 
              fontSize: '11px', 
              textTransform: 'uppercase', 
              letterSpacing: '0.1em', 
              borderRadius: 'var(--radius-full)', 
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)', animation: 'pulse 2s infinite' }} />
              LIVE — BETA ACCESS
            </span>
          </div>

          <h1 style={{ 
            fontFamily: 'Clash Display, sans-serif', 
            fontSize: 'clamp(52px, 8vw, 96px)', 
            fontWeight: 700, 
            lineHeight: 1.0, 
            letterSpacing: '-0.03em',
            margin: '0 0 24px'
          }}>
            <span style={{ color: 'var(--text-primary)', display: 'block' }}>Know Yourself.</span>
            <span className="gradient-text" style={{ display: 'block' }}>26 Agents Deep.</span>
          </h1>

          <p style={{ 
            fontFamily: 'Satoshi, sans-serif', 
            fontSize: '19px', 
            color: 'var(--text-secondary)', 
            lineHeight: 1.7,
            maxWidth: '600px',
            margin: '0 auto 48px'
          }}>
            Most personality tests ask you 60 questions and return 4 letters. PSYCHE OS deploys 26 specialized AI agents that analyze how you actually think, communicate, and make decisions — and returns a structured psychological map you can use.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => handlePurchase('PSYCHE_OS_PERSONAL')}
              disabled={isLoading !== null}
              style={{
                background: 'var(--gradient-cyan)',
                color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 700,
                fontSize: '17px',
                padding: '18px 40px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                boxShadow: 'var(--shadow-cyan)',
                transition: 'transform 200ms ease',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                opacity: isLoading === 'PSYCHE_OS_PERSONAL' ? 0.7 : 1
              }}
              onMouseEnter={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isLoading === 'PSYCHE_OS_PERSONAL' ? (
                <>
                  <div className="spinner" />
                  Opening Checkout...
                </>
              ) : (
                'Get My Report — $14'
              )}
            </button>
            <button
              onClick={() => handlePurchase('PSYCHE_OS_PROFESSIONAL')}
              disabled={isLoading !== null}
              style={{
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 500,
                fontSize: '17px',
                padding: '17px 39px',
                borderRadius: 'var(--radius-full)',
                cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                transition: 'all 200ms ease',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                opacity: isLoading === 'PSYCHE_OS_PROFESSIONAL' ? 0.7 : 1
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--cyan-200)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
            >
              {isLoading === 'PSYCHE_OS_PROFESSIONAL' ? (
                <>
                  <div className="spinner" />
                  Opening Checkout...
                </>
              ) : (
                'Professional Report — $59'
              )}
            </button>
          </div>

          <div style={{ marginTop: '24px', fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>
            🔒 One-time payment. No subscription. Delivered in &lt; 60 seconds.
          </div>

          <div style={{ marginTop: '64px', animation: 'bounce 2s ease-in-out infinite' }}>
            <ChevronDown size={32} color="var(--text-tertiary)" />
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT YOU GET */}
      <section 
        ref={whatYouGetRef}
        className="animate-on-scroll"
        style={{ padding: '96px 0', backgroundColor: 'var(--bg-base)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 64px' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>THE REPORT</span>
            <h2 style={{ 
              fontFamily: 'Clash Display, sans-serif', 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 600, 
              color: 'var(--text-primary)', 
              margin: '16px 0 20px' 
            }}>
              A Psychological Blueprint. Not a Horoscope.
            </h2>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              PSYCHE OS produces a structured report across 8 dimensions. Each dimension is analyzed by dedicated agents trained specifically on that domain.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '16px' 
          }}>
            {dimensions.map((dim) => (
              <div 
                key={dim.num}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-md)',
                  padding: '24px',
                  transition: 'all 300ms ease'
                }}
                className="dim-card-hover"
              >
                <div style={{ 
                  fontFamily: 'Geist Mono, monospace', 
                  fontSize: '24px', 
                  fontWeight: 700, 
                  color: dim.color,
                  marginBottom: '16px'
                }}>
                  {dim.num}
                </div>
                <h3 style={{ 
                  fontFamily: 'Satoshi, sans-serif', 
                  fontSize: '15px', 
                  fontWeight: 700, 
                  color: 'var(--text-primary)',
                  marginBottom: '8px'
                }}>
                  {dim.name}
                </h3>
                <p style={{ 
                  fontFamily: 'Satoshi, sans-serif', 
                  fontSize: '13px', 
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5
                }}>
                  {dim.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section 
        id="how-it-works"
        ref={howItWorksRef}
        className="animate-on-scroll"
        style={{ 
          padding: '96px 0', 
          backgroundColor: 'var(--bg-elevated)', 
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)' 
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>THE PROCESS</span>
            <h2 style={{ 
              fontFamily: 'Clash Display, sans-serif', 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 600, 
              color: 'var(--text-primary)', 
              margin: '16px 0' 
            }}>
              3 Steps. Under 3 Minutes to Start.
            </h2>
          </div>

          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '64px',
            position: 'relative'
          }}>
            {/* Steps */}
            {[
              {
                num: '01',
                title: 'You Write. Freely.',
                desc: 'Answer 5 open-ended prompts about how you think, work, and make decisions. No right answers. No 100-question grids. Write however you naturally would.',
                color: 'var(--cyan-200)',
                icon: <Pencil size={32} />
              },
              {
                num: '02',
                title: '26 Agents Analyze.',
                desc: 'PSYCHE OS routes your responses across 26 specialized sub-agents. Each agent reads a different dimension — simultaneously. The analysis runs in parallel, not sequentially.',
                color: 'var(--violet-400)',
                icon: <Network size={32} />,
                extra: (
                  <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--violet-400)', animation: 'dot-pulse 1.5s infinite' }} />
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--violet-400)', animation: 'dot-pulse 1.5s infinite 0.2s' }} />
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--violet-400)', animation: 'dot-pulse 1.5s infinite 0.4s' }} />
                    </div>
                    <span style={{ fontSize: '11px', fontFamily: 'Geist Mono, monospace', color: 'var(--text-tertiary)' }}>&lt; 12 seconds</span>
                  </div>
                )
              },
              {
                num: '03',
                title: 'Your Report Arrives.',
                desc: 'A structured psychological profile is generated and delivered. Each section explains what the agents found, what it means, and how it shows up in real life.',
                color: 'var(--ember-400)',
                icon: <FileText size={32} />
              }
            ].map((step, i) => (
              <div 
                key={step.num}
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '80px 1fr', 
                  gap: '32px',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                <div style={{ 
                  fontFamily: 'Geist Mono, monospace', 
                  fontSize: '48px', 
                  fontWeight: 700, 
                  color: step.color,
                  lineHeight: 1
                }}>
                  {step.num}
                </div>
                <div style={{ maxWidth: '600px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ color: step.color }}>{step.icon}</div>
                    <h3 style={{ 
                      fontFamily: 'Clash Display, sans-serif', 
                      fontSize: '24px', 
                      fontWeight: 600, 
                      color: 'var(--text-primary)' 
                    }}>{step.title}</h3>
                  </div>
                  <p style={{ 
                    fontFamily: 'Satoshi, sans-serif', 
                    fontSize: '16px', 
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6
                  }}>
                    {step.desc}
                  </p>
                  {step.extra}
                </div>
              </div>
            ))}

            {/* Connecting Line (Desktop) */}
            <div style={{
              position: 'absolute',
              left: '40px',
              top: '60px',
              bottom: '60px',
              width: '1px',
              borderLeft: '1px dashed var(--border-default)',
              zIndex: 1
            }} className="hidden md:block" />
          </div>
        </div>
      </section>

      {/* SECTION 4: WHO THIS IS FOR */}
      <section 
        ref={whoItIsForRef}
        className="animate-on-scroll"
        style={{ padding: '96px 0', backgroundColor: 'var(--bg-base)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>BUILT FOR</span>
            <h2 style={{ 
              fontFamily: 'Clash Display, sans-serif', 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 600, 
              color: 'var(--text-primary)', 
              margin: '16px 0' 
            }}>
              Three Kinds of People.
            </h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '24px' 
          }}>
            {[
              {
                title: 'The Self-Aware Professional',
                icon: <Briefcase size={32} color="var(--cyan-200)" />,
                text: 'You know you have blind spots. PSYCHE OS maps them explicitly, so you stop making the same pattern-driven decisions and start seeing your behavior from the outside.',
                cta: 'Consumer Report — $14'
              },
              {
                title: 'The HR Leader or Coach',
                icon: <Users size={32} color="var(--violet-400)" />,
                text: 'Use PSYCHE OS to understand a candidate or client at depth before the second conversation. Structured psychological data that a 30-minute interview can\'t surface.',
                cta: 'Professional Report — $59'
              },
              {
                title: 'Teams Hiring for Culture Fit',
                icon: <Grid size={32} color="var(--ember-400)" />,
                text: 'Understanding how someone thinks and communicates is more predictive of culture fit than any resume. Run PSYCHE OS before the final round and make decisions with real data.',
                cta: 'Team Package — Contact Us'
              }
            ].map((card, i) => (
              <div 
                key={i}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '36px',
                  transition: 'all 300ms ease'
                }}
                className="who-card-hover"
              >
                <div style={{ marginBottom: '24px' }}>{card.icon}</div>
                <h3 style={{ 
                  fontFamily: 'Clash Display, sans-serif', 
                  fontSize: '20px', 
                  fontWeight: 600, 
                  color: 'var(--text-primary)',
                  marginBottom: '16px'
                }}>
                  {card.title}
                </h3>
                <p style={{ 
                  fontFamily: 'Satoshi, sans-serif', 
                  fontSize: '15px', 
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: '32px'
                }}>
                  {card.text}
                </p>
                <div style={{ 
                  fontFamily: 'Geist Mono, monospace', 
                  fontSize: '12px', 
                  fontWeight: 700, 
                  color: 'var(--text-tertiary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {card.cta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHAT IT IS NOT */}
      <section 
        ref={tableRef}
        className="animate-on-scroll"
        style={{ padding: '80px 0', backgroundColor: 'var(--bg-elevated)' }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '24px', paddingBottom: '20px', borderBottom: '2px solid var(--border-default)' }}>
            <div style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '18px', fontWeight: 600, color: 'var(--cyan-200)' }}>What PSYCHE OS IS</div>
            <div style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '18px', fontWeight: 600, color: 'var(--text-secondary)' }}>What it is NOT</div>
          </div>

          {comparisonData.map((row, i) => (
            <div 
              key={i}
              style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: '40px', 
                padding: '20px 0', 
                borderBottom: i === comparisonData.length - 1 ? 'none' : '1px solid var(--border-subtle)',
                alignItems: 'center'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: 'var(--cyan-200)', flexShrink: 0 }}><Check size={16} /></div>
                <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-primary)' }}>{row.feature}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: 'var(--red)', opacity: 0.5, flexShrink: 0 }}><X size={16} /></div>
                <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)' }}>{row.traditional}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: PRICING */}
      <section 
        id="pricing"
        ref={pricingRef}
        className="animate-on-scroll"
        style={{ padding: '96px 0', backgroundColor: 'var(--bg-base)' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>SIMPLE PRICING</span>
            <h2 style={{ 
              fontFamily: 'Clash Display, sans-serif', 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              fontWeight: 600, 
              color: 'var(--text-primary)', 
              margin: '16px 0 12px' 
            }}>
              One Report. No Subscription. Ever.
            </h2>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '32px',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            {/* CONSUMER CARD */}
            <div style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-xl)',
              padding: '48px',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                Personal Report
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '52px', fontWeight: 700, color: 'var(--text-primary)' }}>$14</span>
              </div>
              <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)', marginBottom: '32px' }}>one-time payment</div>
              
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {[
                  { label: 'Full 8-dimension psychological analysis', check: true },
                  { label: 'Instant PDF delivery', check: true },
                  { label: 'All 26 agents activated', check: true },
                  { label: 'Personal use license', check: true },
                  { label: 'NOT for professional/HR use', check: false }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {item.check ? <Check size={14} color="var(--cyan-200)" /> : <X size={14} color="var(--red)" style={{ opacity: 0.5 }} />}
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: item.check ? 'var(--text-secondary)' : 'var(--text-tertiary)' }}>{item.label}</span>
                  </div>
                ))}
              </div>

              <button
                id="buy-personal"
                onClick={() => handlePurchase('PSYCHE_OS_PERSONAL')}
                disabled={isLoading !== null}
                style={{
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '16px',
                  borderRadius: 'var(--radius-full)',
                  cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                  transition: 'all 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  opacity: isLoading === 'PSYCHE_OS_PERSONAL' ? 0.7 : 1
                }}
                onMouseEnter={(e) => !isLoading && (e.currentTarget.style.borderColor = 'var(--cyan-200)')}
                onMouseLeave={(e) => !isLoading && (e.currentTarget.style.borderColor = 'var(--border-strong)')}
              >
                {isLoading === 'PSYCHE_OS_PERSONAL' ? <div className="spinner" /> : null}
                {isLoading === 'PSYCHE_OS_PERSONAL' ? 'Opening Checkout...' : 'Get Personal Report →'}
              </button>
            </div>

            {/* PROFESSIONAL CARD */}
            <div style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-xl)',
              padding: '48px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              boxShadow: 'var(--shadow-cyan)'
            }}>
              <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--ember-400)', color: 'black', fontFamily: 'Satoshi, sans-serif', fontWeight: 800, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '6px 16px', borderRadius: 'var(--radius-full)' }}>
                RECOMMENDED
              </div>
              <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--cyan-200)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                Professional Report
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '52px', fontWeight: 700, color: 'var(--text-primary)' }}>$59</span>
              </div>
              <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)', marginBottom: '32px' }}>one-time payment</div>
              
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {[
                  { label: 'Everything in Personal Report', check: true },
                  { label: 'Extended written analysis per dimension', check: true },
                  { label: 'HR/Coaching use license', check: true },
                  { label: 'Formatted for professional sharing', check: true },
                  { label: 'Priority processing', check: true }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Check size={14} color="var(--cyan-200)" />
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{item.label}</span>
                  </div>
                ))}
              </div>

              <button
                id="buy-professional"
                onClick={() => handlePurchase('PSYCHE_OS_PROFESSIONAL')}
                disabled={isLoading !== null}
                style={{
                  background: 'var(--gradient-cyan)',
                  color: 'var(--text-inverse)',
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '16px',
                  borderRadius: 'var(--radius-full)',
                  border: 'none',
                  cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                  boxShadow: 'var(--shadow-cyan)',
                  transition: 'transform 200ms ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  opacity: isLoading === 'PSYCHE_OS_PROFESSIONAL' ? 0.7 : 1
                }}
                onMouseEnter={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1)')}
              >
                {isLoading === 'PSYCHE_OS_PROFESSIONAL' ? <div className="spinner" /> : null}
                {isLoading === 'PSYCHE_OS_PROFESSIONAL' ? 'Opening Checkout...' : 'Get Professional Report →'}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '32px', fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>
            💳 Stripe secure checkout · 🔒 Payments handled by Stripe, not stored by us · 🌍 All major cards accepted
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CTA STRIP */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-elevated)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ 
            fontFamily: 'Clash Display, sans-serif', 
            fontSize: '32px', 
            fontWeight: 600, 
            color: 'var(--text-primary)',
            marginBottom: '12px'
          }}>
            One-time. Instant. No subscription.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '40px' }}>
            $14 to know yourself in 8 dimensions.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              id="buy-personal-2"
              onClick={() => handlePurchase('PSYCHE_OS_PERSONAL')}
              disabled={isLoading !== null}
              style={{
                background: 'var(--gradient-cyan)',
                color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 700,
                fontSize: '15px',
                padding: '14px 28px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                boxShadow: 'var(--shadow-cyan)',
                transition: 'transform 200ms ease',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                opacity: isLoading === 'PSYCHE_OS_PERSONAL' ? 0.7 : 1
              }}
              onMouseEnter={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => !isLoading && (e.currentTarget.style.transform = 'scale(1)')}
            >
              {isLoading === 'PSYCHE_OS_PERSONAL' ? <div className="spinner" /> : null}
              {isLoading === 'PSYCHE_OS_PERSONAL' ? 'Opening Checkout...' : 'Get Personal Report — $14'}
            </button>
            <button
              id="buy-professional-2"
              onClick={() => handlePurchase('PSYCHE_OS_PROFESSIONAL')}
              disabled={isLoading !== null}
              style={{
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 700,
                fontSize: '15px',
                padding: '14px 28px',
                borderRadius: 'var(--radius-full)',
                cursor: isLoading !== null ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                opacity: isLoading === 'PSYCHE_OS_PROFESSIONAL' ? 0.7 : 1
              }}
            >
              {isLoading === 'PSYCHE_OS_PROFESSIONAL' ? <div className="spinner" /> : null}
              {isLoading === 'PSYCHE_OS_PROFESSIONAL' ? 'Opening Checkout...' : 'Get Professional Report — $59'}
            </button>
          </div>

          <div style={{ marginTop: '32px' }}>
            <Link 
              href="/products" 
              style={{ 
                fontFamily: 'Satoshi, sans-serif', 
                fontSize: '14px', 
                color: 'var(--cyan-200)', 
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <ArrowLeft size={16} /> Back to all products
            </Link>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            style={{
              position: 'fixed',
              bottom: '24px',
              left: '50%',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--red)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 24px',
              color: 'var(--red)',
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: 500,
              fontSize: '14px',
              zIndex: 1000,
              boxShadow: '0 8px 32px rgba(255, 0, 0, 0.1)'
            }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .dim-card-hover:hover {
          border-color: var(--cyan-200) !important;
          transform: translateY(-4px);
        }
        .who-card-hover:hover {
          border-color: var(--border-accent) !important;
          box-shadow: var(--shadow-cyan) !important;
        }
        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid var(--text-inverse);
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  )
}
