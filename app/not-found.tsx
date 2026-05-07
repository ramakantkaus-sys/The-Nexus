import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-base)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        textAlign: 'center',
        padding: '24px',
        paddingTop: '64px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background orbs */}
      <div style={{ position: 'absolute', top: '20%', left: '20%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,63,247,0.06) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(110,231,247,0.05) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '120px', fontWeight: 700, color: 'rgba(255,255,255,0.04)', lineHeight: 1, margin: '0 0 -32px', letterSpacing: '-0.04em' }}>404</p>

        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>PAGE NOT FOUND</div>

        <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '16px', maxWidth: '500px' }}>
          This Page Doesn't Exist
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '380px', margin: '0 auto 36px' }}>
          Either the link is broken, or this page never existed. Either way — the good stuff is below.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
              fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px',
              padding: '12px 28px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
            }}
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'transparent', color: 'var(--text-primary)',
              fontFamily: 'Satoshi, sans-serif', fontWeight: 500, fontSize: '15px',
              padding: '11px 27px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
              border: '1px solid var(--border-strong)',
            }}
          >
            Book Audit
          </Link>
        </div>
      </div>
    </div>
  )
}
