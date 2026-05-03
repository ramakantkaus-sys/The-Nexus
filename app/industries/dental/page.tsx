"use client"
import { DentalCalculator } from '@/components/industries/DentalCalculator'
import Link from 'next/link'
import { ArrowRight, Phone, Calendar, Shield, Clock, Users, Star } from 'lucide-react'

const FEATURES = [
  {
    icon: Phone,
    title: 'After-Hours AI Voice Receptionist',
    body: 'A voice agent that answers every call like a trained receptionist — handling appointment requests, answering FAQs, collecting patient info, and routing urgent cases — nights, weekends, and holidays included.',
    accent: 'var(--cyan-200)',
  },
  {
    icon: Calendar,
    title: 'Appointment Reminder Sequences',
    body: 'Multi-touch sequences: 48hr email + 24hr SMS + day-of call. Each message is personalized with the patient\'s name, appointment time, and provider. Confirmation tracked automatically.',
    accent: 'var(--violet-400)',
  },
  {
    icon: Star,
    title: 'No-Show Risk Scoring',
    body: 'AI predicts which appointments are at risk based on booking patterns, previous history, and response to reminders. High-risk appointments get additional touchpoints — before they become no-shows.',
    accent: 'var(--ember-400)',
  },
  {
    icon: Users,
    title: 'Waitlist Auto-Fill',
    body: 'When a cancellation comes in, the AI immediately contacts your waitlist in priority order — offering the slot, confirming in real-time, and updating your schedule. No staff involvement needed.',
    accent: 'var(--green)',
  },
  {
    icon: Clock,
    title: 'New Patient Intake',
    body: 'AI collects all patient information before the first visit — insurance details, medical history, reason for visit. Patients complete intake on their own time; your team reviews a clean summary.',
    accent: 'var(--cyan-200)',
  },
  {
    icon: Shield,
    title: 'Insurance Pre-Screening',
    body: 'AI asks about coverage, runs basic verification questions, and flags cases that need human review. Reduces insurance surprises on the day of the appointment.',
    accent: 'var(--violet-400)',
  },
]

const INTEGRATIONS = ['Dentrix', 'Eaglesoft', 'Open Dental', 'Google Calendar', 'Twilio', 'Zapier']

export default function DentalPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* Hero */}
      <div
        style={{
          padding: '80px 0 64px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(110,231,247,0.07) 0%, transparent 70%)',
          borderBottom: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center', marginBottom: '20px' }}>DENTAL AI SYSTEMS</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(36px, 5.5vw, 68px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '20px',
              maxWidth: '800px',
              margin: '0 auto 20px',
            }}
          >
            Your Dental Practice,<br />Running on Autopilot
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
            The AI front desk that answers at 2am, fills cancelled slots, and cuts no-shows — without adding headcount.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'var(--gradient-cyan)', color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '16px',
                padding: '14px 32px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                boxShadow: 'var(--shadow-cyan)',
              }}
            >
              Get Free Dental AI Audit <ArrowRight size={16} />
            </Link>
            <a
              href="#calculator"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'transparent', color: 'var(--text-primary)',
                fontFamily: 'Satoshi, sans-serif', fontWeight: 500, fontSize: '16px',
                padding: '13px 31px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
                border: '1px solid var(--border-strong)',
              }}
            >
              Calculate Your ROI ↓
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-subtle)', padding: '24px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: '24px', flexWrap: 'wrap' }}>
            {[
              { stat: '35%', label: 'Fewer No-Shows' },
              { stat: '100%', label: 'Call Answer Rate' },
              { stat: '48hrs', label: 'Deployment Time' },
              { stat: '< 60s', label: 'First AI Response' },
            ].map(({ stat, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '32px', fontWeight: 700, color: 'var(--cyan-200)', margin: 0, letterSpacing: '-0.02em' }}>{stat}</p>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROI Calculator */}
      <div id="calculator" style={{ padding: '80px 0', background: 'var(--bg-base)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>ROI CALCULATOR</div>
            <h2
              style={{
                fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)',
                fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1,
              }}
            >
              The Real Cost of a Missed Call
            </h2>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '12px auto 0' }}>
              Enter your practice numbers. See exactly how much you're leaving on the table — and what DentalMind recovers.
            </p>
          </div>
          <DentalCalculator />
        </div>
      </div>

      {/* Features */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>WHAT DENTALMIND DOES</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Six Systems. One Deployment.
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {FEATURES.map(({ icon: Icon, title, body, accent }) => (
              <div
                key={title}
                style={{
                  background: 'var(--bg-overlay)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-lg)',
                  borderTop: `3px solid ${accent}`,
                  padding: '28px',
                  transition: 'transform 250ms ease',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
              >
                <div style={{ width: '40px', height: '40px', background: `${accent}20`, border: `1px solid ${accent}30`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <Icon size={20} color={accent} />
                </div>
                <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrations */}
      <div style={{ padding: '64px 0', background: 'var(--bg-base)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '28px' }}>
            Works With What You Already Have
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {INTEGRATIONS.map((name) => (
              <span
                key={name}
                style={{
                  fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600,
                  color: 'var(--text-secondary)', background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)',
                  padding: '10px 20px',
                }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ padding: '80px 0', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-accent)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Get Your Free Dental Practice AI Audit
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto 32px' }}>
            We'll find your biggest communication gap and show exactly what a system would recover. 15 minutes. No commitment.
          </p>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'var(--gradient-primary)', color: '#FFFFFF',
              fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '17px',
              padding: '16px 40px', borderRadius: 'var(--radius-full)', textDecoration: 'none',
              boxShadow: 'var(--shadow-cyan)',
            }}
          >
            Book Free Audit <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}
