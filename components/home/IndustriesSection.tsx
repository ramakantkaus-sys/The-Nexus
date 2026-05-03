"use client"
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const TABS = [
  {
    id: 'dental',
    label: 'Dental',
    tag: 'HIPAA-AWARE SYSTEMS',
    tagColor: 'var(--cyan-200)',
    title: 'For Dental Practices That Are Full, Not Frantic',
    body: 'Your front desk handles calls, checks in patients, processes insurance — and tries to eat lunch. Our AI takes the overflow: after-hours calls, appointment reminders, no-show follow-ups, and new patient intake. All handled before your team arrives in the morning.',
    metrics: ['35% fewer no-shows', '100% calls answered', '48hr setup'],
    link: '/industries/dental',
    linkLabel: 'Explore Dental Solutions',
    accent: 'var(--cyan-200)',
    demo: [
      { sender: 'patient', text: 'Hi, I need to book an appointment. Are you available tomorrow at 3pm?' },
      { sender: 'ai', text: 'Hi! Thanks for reaching out to Bright Smile Dental. I can check availability for tomorrow. Can I get your name and whether you\'re an existing or new patient?' },
      { sender: 'patient', text: 'Sarah Johnson, existing patient.' },
      { sender: 'ai', text: 'Perfect Sarah! Tomorrow 3pm is available with Dr. Chen. I\'ll book that and send a confirmation to your number. Any specific concern for this visit?' },
      { sender: 'patient', text: 'Just a regular cleaning.' },
    ],
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    tag: 'OMNICHANNEL AI',
    tagColor: 'var(--ember-400)',
    title: 'The Employee Who Works the Night Shift',
    body: '40% of restaurant reservations come through social DMs after 10pm. RestaurantMind handles every Instagram DM, Facebook message, and SMS — confirms reservations, updates your POS, and sends day-before reminders while you sleep.',
    metrics: ['100% DM response rate', '< 60s reply time', '40% more bookings captured'],
    link: '/industries/restaurant',
    linkLabel: 'Explore Restaurant Solutions',
    accent: 'var(--ember-400)',
    demo: [
      { sender: 'patient', text: 'Hey do you have a table for 4 this Saturday at 8pm?' },
      { sender: 'ai', text: 'Hey! Yes we have availability Saturday 8pm for 4 guests 🍽️ Want me to hold that for you? Just need a name and number!' },
      { sender: 'patient', text: 'Perfect! Mike Torres, +1 555 0192' },
      { sender: 'ai', text: 'Booked! Confirmation sent to your number. We\'ll remind you Saturday morning. See you then, Mike! 👋' },
    ],
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    tag: 'LEAD AUTOMATION',
    tagColor: 'var(--violet-400)',
    title: 'Leads That Wake Up and Call You Back',
    body: 'Real estate teams lose 73% of their leads in the first 72 hours. LeadRevive identifies cold leads, runs personalized multi-channel re-engagement sequences, and routes warm responses to the right agent — without anyone touching anything.',
    metrics: ['73% leads recovered', '6x response rate vs manual', '< 5min first contact'],
    link: '/industries/real-estate',
    linkLabel: 'Explore Real Estate Solutions',
    accent: 'var(--violet-400)',
    demo: [
      { sender: 'ai', text: 'Hey Marcus, Ramakant from Prestige Realty. You inquired about 3BR in Westfield last week. Still searching? We just had a new listing come in that matches your criteria.' },
      { sender: 'patient', text: 'Yes actually! What\'s the address?' },
      { sender: 'ai', text: 'It\'s 47 Maple Drive — 3BR/2BA, $485K, updated kitchen. Want me to get your agent to schedule a showing this week?' },
      { sender: 'patient', text: 'Absolutely, Thursday works.' },
    ],
  },
  {
    id: 'agency',
    label: 'Agency',
    tag: 'AGENCY OPERATIONS',
    tagColor: 'var(--green)',
    title: 'Your AI Account Manager',
    body: 'Your AMs spend 40% of their time writing reports and client emails. AgencyPilot connects to GA4, Meta Ads, Google Ads — interprets the numbers in plain English, drafts the client email, and flags anomalies before your morning standup.',
    metrics: ['40% AM time recovered', '< 2min report generation', '10+ client accounts'],
    link: '/industries/agency',
    linkLabel: 'Explore Agency Solutions',
    accent: 'var(--green)',
    demo: [
      { sender: 'ai', text: '📊 Weekly Report Ready: Acme Corp\nOrganic traffic +18% WoW. Paid CAC dropped from $47 → $31. ROAS improved to 4.2x. One alert: bounce rate on landing page up 12% — recommend A/B test.' },
      { sender: 'patient', text: 'Can you draft the client email?' },
      { sender: 'ai', text: 'Done. Subject: "Your Numbers This Week — and One Thing to Watch." Drafted in your agency\'s tone. Ready to review in your email drafts.' },
    ],
  },
]

export function IndustriesSection() {
  const [activeTab, setActiveTab] = useState('dental')
  const tab = TABS.find((t) => t.id === activeTab)!

  return (
    <section style={{ background: 'var(--bg-base)', padding: '96px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div className="section-label" style={{ marginBottom: '16px' }}>INDUSTRIES WE SERVE</div>
          <h2
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '16px',
              maxWidth: '540px',
            }}
          >
            Built Deep for Your Business
          </h2>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '17px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '480px',
            }}
          >
            Generic AI breaks in specialized environments. Every system is trained on your industry's language, workflows, and edge cases.
          </p>
        </div>

        {/* Tab pills */}
        <div
          style={{
            display: 'inline-flex',
            gap: '4px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-full)',
            padding: '4px',
            marginBottom: '40px',
          }}
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: activeTab === t.id ? 'var(--gradient-cyan)' : 'transparent',
                color: activeTab === t.id ? 'var(--text-inverse)' : 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 250ms ease',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content Panel */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '64px',
            alignItems: 'center',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-xl)',
            padding: '48px',
          }}
          className="industry-panel"
          key={activeTab}
        >
          {/* Left: Text */}
          <div>
            <span
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: tab.accent,
                display: 'block',
                marginBottom: '16px',
              }}
            >
              {tab.tag}
            </span>
            <h3
              style={{
                fontFamily: 'Clash Display, sans-serif',
                fontSize: 'clamp(24px, 3vw, 36px)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em',
                lineHeight: 1.15,
                marginBottom: '20px',
              }}
            >
              {tab.title}
            </h3>
            <p
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '16px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '28px',
              }}
            >
              {tab.body}
            </p>

            {/* Metrics */}
            <div style={{ display: 'flex', gap: '24px', marginBottom: '32px', flexWrap: 'wrap' }}>
              {tab.metrics.map((m) => (
                <div key={m}>
                  <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '14px', fontWeight: 700, color: tab.accent, margin: 0 }}>{m.split(' ')[0]} {m.split(' ')[1]}</p>
                  <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', margin: 0 }}>{m.split(' ').slice(2).join(' ')}</p>
                </div>
              ))}
            </div>

            <Link
              href={tab.link}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '15px',
                fontWeight: 700,
                color: tab.accent,
                textDecoration: 'none',
                transition: 'gap 150ms ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.gap = '12px' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.gap = '8px' }}
            >
              {tab.linkLabel} <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right: Demo chat mockup */}
          <div
            style={{
              background: 'var(--bg-overlay)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xl)',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {/* Phone header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--gradient-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif' }}>AI</div>
              <div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>AI Assistant</p>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--green)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} /> Online · Responding instantly
                </p>
              </div>
            </div>

            {/* Messages */}
            {tab.demo.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'patient' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '80%',
                    background: msg.sender === 'patient' ? 'var(--bg-glass)' : 'rgba(110,231,247,0.1)',
                    border: msg.sender === 'ai' ? '1px solid rgba(110,231,247,0.2)' : '1px solid var(--border-subtle)',
                    borderRadius: msg.sender === 'patient' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    padding: '10px 14px',
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '13px',
                    color: 'var(--text-primary)',
                    lineHeight: 1.55,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .industry-panel {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            padding: 28px !important;
          }
        }
      `}</style>
    </section>
  )
}
