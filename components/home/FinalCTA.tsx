"use client"
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function FinalCTA() {
  return (
    <section
      style={{
        background: 'linear-gradient(180deg, var(--bg-base) 0%, var(--bg-elevated) 100%)',
        borderTop: '1px solid var(--border-accent)',
        borderBottom: '1px solid var(--border-accent)',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      <div className="orb orb-violet" style={{ width: 500, height: 500, top: '50%', left: '30%', transform: 'translate(-50%, -50%)', opacity: 0.3 }} />
      <div className="orb orb-cyan" style={{ width: 400, height: 400, top: '50%', right: '20%', transform: 'translateY(-50%)', opacity: 0.25, animationDelay: '-6s' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h2
          style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
            color: 'var(--text-primary)',
            marginBottom: '20px',
          }}
        >
          There's a Gap in Your{' '}
          <span className="gradient-text">Business</span>{' '}
          Right Now
        </h2>

        <p
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontSize: 'clamp(16px, 2vw, 18px)',
            color: 'var(--text-secondary)',
            lineHeight: 1.65,
            maxWidth: '520px',
            margin: '0 auto 40px',
          }}
        >
          A conversation that wasn't answered. A lead that went cold. An appointment 
          that no-showed and nobody followed up. Let's find it. Let's fix it. 
          In 15 minutes, for free.
        </p>

        <Link
          href="/contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'var(--gradient-primary)',
            color: '#FFFFFF',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: 700,
            fontSize: '18px',
            padding: '20px 48px',
            borderRadius: 'var(--radius-full)',
            textDecoration: 'none',
            boxShadow: 'var(--shadow-cyan)',
            transition: 'transform 200ms ease, box-shadow 200ms ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.transform = 'scale(1.04)'
            el.style.boxShadow = '0 0 60px rgba(110,231,247,0.4), 0 0 100px rgba(139,63,247,0.2)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement
            el.style.transform = 'scale(1)'
            el.style.boxShadow = 'var(--shadow-cyan)'
          }}
        >
          Book Your Free AI Audit <ArrowRight size={18} />
        </Link>

        <p
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontSize: '13px',
            color: 'var(--text-tertiary)',
            marginTop: '16px',
          }}
        >
          No commitment. No sales pitch. Just an honest diagnosis.
        </p>
      </div>
    </section>
  )
}
