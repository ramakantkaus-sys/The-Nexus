import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Clock, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Audit Booked | The Paradox',
  robots: { index: false, follow: false },
}

export default function ThankYouBookPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ width: '80px', height: '80px', background: 'rgba(139,63,247,0.1)', border: '1px solid rgba(139,63,247,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
          <CheckCircle size={40} color="var(--violet-400)" />
        </div>
        <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>AUDIT BOOKED</div>
        <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
          See you on the call.
        </h1>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto 40px' }}>
          Calendar invite is in your inbox. To make the most of 15–30 minutes, here's what to think about before we talk.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', maxWidth: '680px', margin: '0 auto 40px', textAlign: 'left' }}>
          {[
            { icon: Clock, title: 'Your biggest time drain', body: 'What does your team spend the most time on that feels repetitive and shouldn\'t require a human?' },
            { icon: FileText, title: 'Your current volume', body: 'Roughly how many inbound inquiries, bookings, or leads do you handle per week?' },
            { icon: CheckCircle, title: 'Your biggest operational pain', body: 'No-shows? Missed calls? Slow follow-up? Dead leads? Knowing this makes the audit 10x more useful.' },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '24px' }}>
              <Icon size={18} color="var(--violet-400)" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>{title}</h3>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{body}</p>
            </div>
          ))}
        </div>

        <Link href="/" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-tertiary)', textDecoration: 'none' }}>← Back to home</Link>
      </div>
    </div>
  )
}
