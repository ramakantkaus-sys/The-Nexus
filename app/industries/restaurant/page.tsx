import type { Metadata } from 'next'
import { RestaurantShowcase } from '@/components/industries/RestaurantShowcase'
import Link from 'next/link'
import { ArrowRight, Utensils, Clock, MessageSquare, Calendar, Zap, CreditCard } from 'lucide-react'

export const metadata: Metadata = {
  title: 'AI for Restaurants | GourmetFlow | The Paradox',
  description: 'Automated table booking, zero-commission AI orders, and instant customer support for high-volume restaurants. 48-hour deployment.',
}

const SOLUTIONS = [
  {
    icon: Calendar,
    title: 'Zero-Wait Table Reservations',
    body: 'AI handles booking requests via phone, website, and social media. It checks real-time availability, captures dietary notes, and sends automatic confirmations — without human intervention.',
    accent: 'var(--ember-400)',
  },
  {
    icon: CreditCard,
    title: 'AI-Led Commission-Free Ordering',
    body: 'Stop losing 30% to delivery apps. GourmetFlow AI takes orders directly through your site or WhatsApp, handles upsells ("Would you like a drink with that?"), and processes payments securely.',
    accent: 'var(--cyan-200)',
  },
  {
    icon: MessageSquare,
    title: 'Review Management Autopilot',
    body: 'AI monitors your Google and Yelp reviews. It replies instantly to 5-star reviews and flags negative feedback for management review, protecting your reputation 24/7.',
    accent: 'var(--violet-400)',
  },
  {
    icon: Clock,
    title: 'Real-Time Staff Sync',
    body: 'New bookings and special requests are pushed directly to your existing POS or staff tablet. No need for manual entry or double-checking disparate systems.',
    accent: 'var(--green)',
  },
]

export default function RestaurantPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,184,108,0.06) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>RESTAURANT AI SYSTEMS</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '20px',
              maxWidth: '850px',
              margin: '0 auto 20px',
            }}
          >
            Fill Your Tables,<br />Not Your Delivery Apps.
          </h1>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '18px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '520px',
              margin: '0 auto 32px',
            }}
          >
            The AI system that turns followers into diners, handles bookings, and eliminates delivery commissions.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'var(--gradient-primary)', color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '16px',
                padding: '14px 32px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(110,231,247,0.2)',
              }}
            >
              Get Free Restaurant Strategy <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)', padding: '24px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: '24px', flexWrap: 'wrap' }}>
            {[
              { stat: '0%', label: 'Delivery Commission' },
              { stat: '40%', label: 'More Direct Orders' },
              { stat: '24/7', label: 'Booking Availability' },
              { stat: '2.5x', label: 'Review Response Speed' },
            ].map(({ stat, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '32px', fontWeight: 700, color: 'var(--ember-400)', margin: 0, letterSpacing: '-0.02em' }}>{stat}</p>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Showcase */}
      <div style={{ padding: '80px 0', background: 'var(--bg-base)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>AI IN ACTION</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Meet GourmetFlow
            </h2>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '12px auto 0' }}>
              Your digital host that never takes a day off and never forgets a regular's favorite table.
            </p>
          </div>
          <RestaurantShowcase />
        </div>
      </div>

      {/* Solution Cards */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {SOLUTIONS.map(({ icon: Icon, title, body, accent }) => (
              <div
                key={title}
                style={{
                  background: 'var(--bg-overlay)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                }}
              >
                <div style={{ width: '48px', height: '48px', background: `${accent}15`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                  <Icon size={24} color={accent} />
                </div>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '12px' }}>{title}</h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ padding: '100px 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(255,184,108,0.05), transparent 70%)', zIndex: 0 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '20px' }}>
            Stop Paying for Success.
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.6 }}>
            Keep 100% of your revenue and build a direct relationship with your diners. GourmetFlow installs in 48 hours.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '12px',
              background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
              fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '18px',
              padding: '18px 48px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
              boxShadow: 'var(--shadow-cyan)',
            }}
          >
            Start Your Deployment <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
