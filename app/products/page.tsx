'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Brain, Cpu, Zap } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function ProductsPage() {
  const [filter, setFilter] = useState<'all' | 'live' | 'soon'>('all')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)

  const featuredRef = useScrollAnimation<HTMLDivElement>()
  const philosophyRef = useScrollAnimation<HTMLElement>()
  const waitlistRef = useScrollAnimation<HTMLElement>()

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setIsSubmitting(true)
    setIsError(false)
    
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, product: 'general-waitlist' }),
      })

      if (response.ok) {
        setIsSuccess(true)
        setEmail('')
      } else {
        throw new Error('Failed')
      }
    } catch (error) {
      console.error('Waitlist error:', error)
      setIsError(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const comingSoonProducts = [
    {
      id: 'nexus-core',
      accent: 'var(--violet-400)',
      category: 'HR INTELLIGENCE',
      name: 'NEXUS CORE',
      tagline: 'AI Hiring & Team Intelligence System',
      description: 'Automate candidate screening, personality-job fit analysis, and onboarding workflows. Built on the same multi-agent architecture as PSYCHE OS — but trained for HR decisions.',
      features: ['Multi-agent candidate evaluation', 'Personality-role fit scoring', 'Automated onboarding sequence'],
      pricing: 'Early Access — TBD'
    },
    {
      id: 'signal-engine',
      accent: 'var(--cyan-300)',
      category: 'SOCIAL INTELLIGENCE',
      name: 'SIGNAL ENGINE',
      tagline: 'Agentic Social Media Manager',
      description: 'Generate, schedule, and post across all platforms autonomously. Brand voice calibration, trend detection, and performance analysis — without you logging in.',
      features: ['Multi-platform autonomous posting', 'Brand voice AI calibration', 'Performance analytics + iteration'],
      pricing: 'Subscription — From $97/month'
    },
    {
      id: 'forge-os',
      accent: 'var(--ember-400)',
      category: 'CONTENT INTELLIGENCE',
      name: 'FORGE OS',
      tagline: 'Content Generation Engine',
      description: 'Long-form articles, email sequences, ad copy, and social content — generated in your voice, trained on your brand. Content that sounds like you wrote it at your best.',
      features: ['Voice cloning from existing content', 'SEO-optimized long-form generation', 'Email + social + ad formats'],
      pricing: 'Credit-based — From $29'
    },
    {
      id: 'wire-intelligence',
      accent: 'var(--violet-200)',
      category: 'CRM INTELLIGENCE',
      name: 'WIRE INTELLIGENCE',
      tagline: 'AI-Integrated CRM & Lead System',
      description: "A CRM that thinks. Every lead is scored, followed up with, and moved through your pipeline by autonomous agents — while you see exactly what's happening in one dashboard.",
      features: ['Autonomous lead follow-up agents', 'Real-time pipeline intelligence', 'Multi-channel outreach sequencing'],
      pricing: 'Subscription — From $197/month'
    }
  ]

  return (
    <main style={{ backgroundColor: 'var(--bg-base)', minHeight: '100vh' }}>
      {/* HERO */}
      <section style={{ background: 'var(--gradient-hero-bg)', padding: '144px 0 64px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: '80px', alignItems: 'center' }}>
          <div style={{ maxWidth: '640px' }}>
            <span className="section-label" style={{ marginBottom: '20px' }}>THE PARADOX PRODUCTS</span>
            <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(44px, 6vw, 76px)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.05, margin: 0 }}>
              <span style={{ color: 'var(--text-primary)', display: 'block' }}>Tools Built on</span>
              <span className="gradient-text" style={{ display: 'block' }}>Real Infrastructure.</span>
            </h1>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, marginTop: '20px', maxWidth: '520px' }}>
              Not wrappers. Not prompts dressed up as products. Every tool here runs on proprietary agentic architecture — the same infrastructure we deploy for enterprise clients.
            </p>
            <div className="stats-row" style={{ marginTop: '36px', display: 'flex', gap: '40px' }}>
              <div>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '28px', fontWeight: 700, color: 'var(--green)' }}>1 Live</div>
                <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>Available Now</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '28px', fontWeight: 700, color: 'var(--cyan-200)' }}>4 In Build</div>
                <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>Coming Soon</div>
              </div>
              <div>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '28px', fontWeight: 700, color: 'var(--violet-400)' }}>26 Agents</div>
                <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>In PSYCHE OS alone</div>
              </div>
            </div>
          </div>
          <div className="hidden md:block" style={{ width: '400px' }}>
            <div style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '32px', backdropFilter: 'blur(20px)', boxShadow: 'var(--shadow-violet)', animation: 'float 4s ease-in-out infinite alternate' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} style={{ width: '32px', height: '32px', borderRadius: '4px', background: i % 3 === 0 ? 'var(--cyan-200)' : i % 3 === 1 ? 'var(--violet-400)' : 'var(--ember-400)', opacity: 0.3 + (i * 0.07), animation: 'pulse 2s infinite ease-in-out' }} />
                ))}
              </div>
              <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                26 active agents · PSYCHE OS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER TABS */}
      <section style={{ padding: '48px 0 0', backgroundColor: 'var(--bg-base)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
          {[
            { id: 'all', label: 'All Products' },
            { id: 'live', label: 'Live Now', hasDot: true },
            { id: 'soon', label: 'Coming Soon' }
          ].map((tab) => (
            <button key={tab.id} onClick={() => setFilter(tab.id as any)} style={{ background: filter === tab.id ? 'var(--bg-elevated)' : 'transparent', border: filter === tab.id ? '1px solid var(--border-accent)' : '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '10px 24px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 500, color: filter === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)', cursor: 'pointer', transition: 'all 200ms var(--ease-out)', boxShadow: filter === tab.id ? 'var(--shadow-cyan)' : 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {tab.label}
              {tab.hasDot && <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--green)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s infinite' }} />}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCT */}
      <div ref={featuredRef} className="animate-on-scroll" style={{ padding: '48px 0', backgroundColor: 'var(--bg-base)', display: filter === 'soon' ? 'none' : 'block' }}>
        <div className="container">
          <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '56px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', transition: 'all 300ms ease' }} className="featured-card-hover">
            <div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ background: 'rgba(110,231,247,0.08)', border: '1px solid rgba(110,231,247,0.2)', color: 'var(--cyan-200)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', borderRadius: 'var(--radius-full)', padding: '6px 14px' }}>PSYCHOLOGICAL INTELLIGENCE</span>
                <span style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--green)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', borderRadius: 'var(--radius-full)', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)' }} />LIVE NOW</span>
              </div>
              <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '52px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.0, marginBottom: '8px' }}>PSYCHE OS</h2>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '24px' }}>26-Agent Psychological Intelligence Engine</p>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: '440px', marginBottom: '32px' }}>Know yourself at a depth no quiz can reach. PSYCHE OS deploys 26 specialized AI agents that analyze your communication patterns, cognitive architecture, decision frameworks, and emotional regulation in real time — producing a structured psychological profile that takes minutes to run and a lifetime to understand.</p>
              <div style={{ marginBottom: '32px' }}>
                {['8 psychological dimensions analyzed simultaneously', 'Cognitive style, emotional regulation, decision patterns + more', 'Full PDF report delivered instantly'].map((feature, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'rgba(110,231,247,0.1)', border: '1px solid var(--cyan-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan-200)' }}><Check size={10} strokeWidth={3} /></div>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)' }}>{feature}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px' }}>
                {['LangChain', 'LangGraph', 'Claude API', 'ChromaDB', 'FastAPI'].map(tech => (
                  <span key={tech} style={{ fontSize: '10px', fontFamily: 'Geist Mono, monospace', color: 'var(--text-tertiary)', background: 'rgba(255,255,255,0.03)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>{tech}</span>
                ))}
              </div>
              <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>From</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '36px', fontWeight: 700, color: 'var(--text-primary)' }}>$14</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>one-time</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link href="/products/psyche-os" style={{ background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px', padding: '14px 28px', borderRadius: 'var(--radius-full)', textDecoration: 'none', boxShadow: 'var(--shadow-cyan)', transition: 'transform 200ms ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>Get My Report →</Link>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div style={{ background: 'var(--bg-base)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: '28px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: '10px', color: 'var(--text-tertiary)', letterSpacing: '0.15em', marginBottom: '24px' }}>PSYCHE OS OUTPUT PREVIEW</div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px' }}>
                  <div style={{ fontSize: '13px', fontFamily: 'Satoshi, sans-serif', color: 'var(--text-secondary)', textAlign: 'center' }}>Psychological Profile</div>
                  <div style={{ position: 'relative', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {[85, 72, 90, 64, 88].map((v, i) => (
                      <div key={i} style={{ position: 'absolute', width: '100%', height: '2px', transform: `rotate(${i * 72}deg)`, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                        <div style={{ width: `${v}%`, height: '2px', background: 'var(--cyan-200)', opacity: 0.1 + (i * 0.2), boxShadow: '0 0 10px var(--cyan-200)' }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMING SOON GRID */}
      <section style={{ padding: '48px 0', backgroundColor: 'var(--bg-base)', display: filter === 'live' ? 'none' : 'block' }}>
        <div className="container">
          <div style={{ marginBottom: '40px' }}>
            <span className="section-label" style={{ color: 'var(--ember-400)' }}>BUILDING IN PUBLIC</span>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', marginTop: '8px' }}>These systems are actively in development. Join the waitlist and get early access when they launch.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {comingSoonProducts.map(product => (
              <div key={product.id} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', padding: '36px', opacity: 0.92, position: 'relative', overflow: 'hidden', transition: 'all 300ms ease' }}>
                <div style={{ height: '2px', background: `linear-gradient(to right, ${product.accent}, transparent)`, position: 'absolute', top: 0, left: 0, right: 0 }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                  <span style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${product.accent}4d`, color: product.accent, fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', borderRadius: 'var(--radius-full)', padding: '5px 12px' }}>{product.category}</span>
                  <span style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-default)', color: 'var(--text-tertiary)', fontFamily: 'Geist Mono, monospace', fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em', borderRadius: 'var(--radius-full)', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: '4px' }}>Coming Soon<span style={{ animation: 'dot-pulse 1.5s infinite' }}>...</span></span>
                </div>
                <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '32px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '4px' }}>{product.name}</h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>{product.tagline}</p>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>{product.description}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {product.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><span style={{ color: product.accent, fontSize: '14px' }}>▸</span><span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)' }}>{f}</span></div>
                  ))}
                </div>
                <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 500, color: 'var(--text-tertiary)' }}>{product.pricing}</span>
                  <button onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })} style={{ background: 'transparent', border: `1px solid ${product.accent}66`, color: product.accent, fontFamily: 'Satoshi, sans-serif', fontWeight: 600, fontSize: '13px', padding: '10px 20px', borderRadius: 'var(--radius-full)', cursor: 'pointer', transition: 'all 200ms ease' }} onMouseEnter={e => e.currentTarget.style.background = `${product.accent}1a`} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>Join Waitlist</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section ref={philosophyRef} className="animate-on-scroll" style={{ padding: '80px 0', backgroundColor: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '680px' }}>
          <span className="section-label" style={{ justifyContent: 'center' }}>Why We Build Products</span>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', margin: '20px 0 32px' }}>Not Wrappers. Infrastructure.</h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '24px' }}>Every product on this page runs on proprietary multi-agent architecture. That means each tool has specialized agents handling different tasks simultaneously — not a single AI prompt dressed up with a UI.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginTop: '48px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}><Brain size={40} color="var(--cyan-200)" /><div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>26-Agent Architecture</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}><Cpu size={40} color="var(--cyan-200)" /><div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>Real Infrastructure</div></div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}><Zap size={40} color="var(--cyan-200)" /><div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 500, color: 'var(--text-primary)' }}>Proprietary Logic</div></div>
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" ref={waitlistRef} className="animate-on-scroll" style={{ padding: '80px 0', backgroundColor: 'var(--bg-base)' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '56px', textAlign: 'center' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Early Access</span>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '36px', fontWeight: 600, color: 'var(--text-primary)', margin: '16px 0 12px' }}>Get notified when a new product launches.</h2>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '32px' }}>Join the build-in-public list. We share what we're building, what's working, and when you can access it first.</p>
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 500, fontSize: '18px', color: 'var(--green)', marginBottom: '8px' }}>
                    ✓ You're on the list.
                  </div>
                  <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', margin: 0 }}>
                    I'll personally email you when access opens.
                  </p>
                </div>
              ) : (
                <>
                  <form 
                    onSubmit={handleWaitlistSubmit}
                    style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
                  >
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.currentTarget.value)}
                      required
                      style={{
                        flex: 1,
                        minWidth: '240px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-default)',
                        borderRadius: 'var(--radius-md)',
                        padding: '14px 20px',
                        color: 'var(--text-primary)',
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '15px'
                      }}
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        background: 'var(--text-primary)',
                        color: 'var(--bg-base)',
                        border: 'none',
                        borderRadius: 'var(--radius-md)',
                        padding: '14px 28px',
                        fontFamily: 'Satoshi, sans-serif',
                        fontWeight: 600,
                        fontSize: '15px',
                        cursor: 'pointer',
                        transition: 'opacity 200ms ease',
                        opacity: isSubmitting ? 0.7 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="mini-spinner" />
                          Joining...
                        </>
                      ) : 'Join Waitlist'}
                    </button>
                  </form>
                  {isError && (
                    <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '12px', marginBottom: 0 }}>
                      Something went wrong — try again or email rkaus@theparadox.online
                    </p>
                  )}
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <style jsx>{`
        .mini-spinner {
          width: 14px;
          height: 14px;
          border: 2px solid var(--bg-base);
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .featured-card-hover:hover {
          border-color: var(--border-accent) !important;
          box-shadow: var(--shadow-cyan) !important;
        }
      `}</style>
    </main>
  )
}
