import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Calendar, Mail, MessageSquare } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Payment Confirmed | The Paradox',
  robots: { index: false, follow: false }, // Don't index confirmation pages
}

export default function ThankYouPaymentPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>

        {/* Success icon */}
        <div style={{ width: '80px', height: '80px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
          <CheckCircle size={40} color="var(--green)" />
        </div>

        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>PAYMENT CONFIRMED</div>
        <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
          You're in. Let's build.
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px', margin: '0 auto 48px' }}>
          Payment confirmed. You'll receive a receipt by email within a few minutes.
          Here's exactly what happens next.
        </p>

        {/* Next steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', maxWidth: '720px', margin: '0 auto 48px', textAlign: 'left' }}>
          {[
            { icon: Mail, title: 'Check your email', body: 'You\'ll receive a receipt and a brief onboarding intake form (5 questions, 3 minutes). Fill it out so I can build exactly what you need.', step: '01' },
            { icon: Calendar, title: 'Schedule your kickoff', body: 'Book a 30-minute kickoff call via the link in your email. We\'ll go through your setup, confirm access details, and set deployment dates.', step: '02' },
            { icon: CheckCircle, title: 'Go live in 48 hours', body: 'Once I have your access details, your system deploys within 48 hours. You\'ll get a walkthrough before anything touches live customers.', step: '03' },
          ].map(({ icon: Icon, title, body, step }) => (
            <div key={step} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--cyan-200)', opacity: 0.6 }}>{step}</span>
                <Icon size={18} color="var(--cyan-200)" />
              </div>
              <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{title}</h3>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{body}</p>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)' }}>
          Questions? Email{' '}
          <a href="mailto:rkaus@theparadox.online" style={{ color: 'var(--cyan-200)', textDecoration: 'none' }}>rkaus@theparadox.online</a>
          {' '}— I respond within 24 hours.
        </p>

      </div>
    </div>
  )
}
