"use client"
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'

const TECH_CATEGORIES = [
  {
    label: 'AI & Language Models',
    items: ['Claude', 'GPT-4', 'Gemini', 'LangChain', 'LangGraph', 'Llama'],
    accent: 'var(--cyan-200)',
  },
  {
    label: 'Voice & Communication',
    items: ['Twilio', 'Vapi.ai', 'ElevenLabs', 'Whisper API', 'Bland AI'],
    accent: 'var(--violet-400)',
  },
  {
    label: 'Data & Memory',
    items: ['ChromaDB', 'Pinecone', 'Supabase', 'Redis', 'PostgreSQL'],
    accent: 'var(--ember-400)',
  },
  {
    label: 'Automation & Deploy',
    items: ['n8n', 'Make.com', 'Zapier', 'FastAPI', 'Vercel', 'Docker'],
    accent: 'var(--green)',
  },
]

export function AboutPageClient() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 60% 50% at 30% 0%, rgba(139,63,247,0.08) 0%, transparent 60%)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>THE BUILDER</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '16px',
              maxWidth: '700px',
            }}
          >
            The Builder Behind The Paradox
          </h1>
          <p
            style={{
              fontFamily: 'Instrument Serif, Georgia, serif',
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              fontStyle: 'italic',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              maxWidth: '520px',
            }}
          >
            "I believe every small business deserves the AI infrastructure that only enterprise companies have."
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container" style={{ padding: '80px 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap: '80px',
            alignItems: 'start',
          }}
          className="about-grid"
        >
          {/* Left: Photo placeholder */}
          <div style={{ position: 'sticky', top: '96px' }}>
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px dashed rgba(110,231,247,0.25)',
                borderRadius: 'var(--radius-xl)',
                aspectRatio: '4/5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Gradient placeholder for photo */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(139,63,247,0.12) 0%, rgba(110,231,247,0.08) 100%)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'var(--gradient-cyan)',
                    margin: '0 auto 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '32px',
                    fontWeight: 700,
                    color: 'var(--text-inverse)',
                  }}
                >
                  RK
                </div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)' }}>
                  Add your photo here
                </p>
              </div>

              {/* Badge overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px',
                  background: 'rgba(13,13,26,0.9)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'var(--gradient-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Clash Display, sans-serif',
                    fontSize: '14px',
                    fontWeight: 700,
                    color: 'var(--text-inverse)',
                    flexShrink: 0,
                  }}
                >
                  RK
                </div>
                <div>
                  <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                    Ramakant Kaushik
                  </p>
                  <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-secondary)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={10} /> AI Systems Architect · Gurugram, India 🇮🇳
                  </p>
                </div>
              </div>
            </div>

            {/* Coordinates detail */}
            <p
              style={{
                fontFamily: 'Geist Mono, monospace',
                fontSize: '12px',
                color: 'var(--text-tertiary)',
                textAlign: 'center',
                marginTop: '12px',
                letterSpacing: '0.04em',
              }}
            >
              28.4595° N, 77.0266° E
            </p>
          </div>

          {/* Right: Story */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div>
              <div className="section-label" style={{ marginBottom: '16px' }}>THE STORY</div>
              <h2
                style={{
                  fontFamily: 'Clash Display, sans-serif',
                  fontSize: 'clamp(28px, 3.5vw, 40px)',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  marginBottom: '28px',
                }}
              >
                From Research to Real Systems
              </h2>

              {[
                "I started as a Research Associate in AI. I learned to read what AI could do — and more importantly, what it couldn't do yet, and when that line was about to move. I spent the last 18 months building at the intersection of that line and real business problems.",
                "Every system I build comes from a specific pain: a dental practice losing $400K a year to no-shows. A restaurant owner manually confirming 60 DMs at midnight. A real estate agent watching hot leads die in their inbox over a long weekend.",
                "I'm not an agency with 50 employees and a McKinsey pitch deck. I'm one person who builds things that work. That's the paradox — sometimes the most powerful systems are built by the smallest teams.",
                "If you're reading this, you probably have a gap somewhere in your business that a well-built AI system could close. The audit is free. Let's find it.",
              ].map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '17px',
                    color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                    lineHeight: 1.75,
                    marginBottom: '20px',
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Tech Categories */}
            <div>
              <div className="section-label" style={{ marginBottom: '24px' }}>WHAT I BUILD WITH</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {TECH_CATEGORIES.map(({ label, items, accent }) => (
                  <div
                    key={label}
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '20px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: accent,
                        marginBottom: '12px',
                      }}
                    >
                      {label}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {items.map((item) => (
                        <span
                          key={item}
                          style={{
                            fontFamily: 'Satoshi, sans-serif',
                            fontSize: '13px',
                            color: 'var(--text-secondary)',
                            background: 'var(--bg-overlay)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '3px 10px',
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-accent)',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: 'var(--green)',
                    boxShadow: '0 0 8px var(--green)',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
                <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--green)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Currently Available
                </span>
              </div>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-primary)', fontWeight: 500, marginBottom: '8px' }}>
                Accepting 2 new clients for this quarter
              </p>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
                Discovery calls book 3–5 days in advance. If you have a real problem and are ready to move, let's talk.
              </p>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--gradient-cyan)',
                  color: 'var(--text-inverse)',
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: '15px',
                  padding: '12px 28px',
                  borderRadius: 'var(--radius-full)',
                  textDecoration: 'none',
                  transition: 'transform 200ms ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.03)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)' }}
              >
                Book Free AI Audit <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
      `}</style>
    </div>
  )
}
