import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Message Sent | The Paradox',
  robots: { index: false, follow: false },
}

export default function ThankYouContactPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ width: '80px', height: '80px', background: 'rgba(110,231,247,0.1)', border: '1px solid var(--border-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
          <CheckCircle size={40} color="var(--cyan-200)" />
        </div>
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>MESSAGE RECEIVED</div>
        <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
          Got it. Talk soon.
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto 40px' }}>
          Your message is in. I personally read every inquiry and respond within 24 hours — usually faster.
        </p>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 40px' }}>
          In the meantime — if you want to skip the back-and-forth and just book a call directly:
        </p>
        <Link href="/book" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '16px', padding: '16px 36px', borderRadius: 'var(--radius-full)', textDecoration: 'none' }}>
          Book Your Free AI Audit →
        </Link>
      </div>
    </div>
  )
}
