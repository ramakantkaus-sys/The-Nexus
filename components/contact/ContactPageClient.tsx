"use client"
import { ContactForm } from '@/components/forms/ContactForm'

export function ContactPageClient() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(110,231,247,0.06) 0%, transparent 70%)',
          textAlign: 'center',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>
            GET IN TOUCH
          </div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '16px',
            }}
          >
            Let's Find Your Gap
          </h1>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '18px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            30 minutes to find out what AI can handle in your business. 
            No pitch. No pressure. Just honest analysis.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="container" style={{ padding: '64px 24px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap: '64px',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left: What to expect */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '20px',
                }}
              >
                What Happens in the Audit
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  'Map your current communication gaps and missed revenue',
                  'Identify your highest-value AI opportunity (specific, not generic)',
                  'Show you a live system demo if relevant to your situation',
                  'Give you a realistic deployment timeline and cost estimate',
                  'Tell you honestly if AI isn\'t the right fit yet',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        background: 'rgba(110,231,247,0.12)',
                        border: '1px solid rgba(110,231,247,0.25)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        fontFamily: 'Geist Mono, monospace',
                        fontSize: '11px',
                        fontWeight: 700,
                        color: 'var(--cyan-200)',
                        marginTop: '2px',
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
                Prefer email?
              </p>
              <a
                href="mailto:rkaus@theparadox.online"
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '16px',
                  fontWeight: 500,
                  color: 'var(--cyan-200)',
                  textDecoration: 'none',
                }}
              >
                rkaus@theparadox.online
              </a>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>
                Replies within 24 hours · No salespeople, just Ramakant
              </p>
            </div>

            {/* Trust signals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['First call is genuinely free', 'No commitment required', 'Calendar books 3-5 days ahead'].map((t) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: 6, height: 6, background: 'var(--green)', borderRadius: '50%', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
