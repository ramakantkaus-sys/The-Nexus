"use client"
import { useState, useEffect } from 'react'
import { MessageSquare, User, Bot, Check, Send, Phone, Utensils } from 'lucide-react'

const MOCK_MESSAGES = [
  { role: 'user', text: 'Hi, I\'d like to book a table for 4 tonight at 7pm.' },
  { role: 'bot', text: 'Checking our availability for tonight... One moment.' },
  { role: 'bot', text: 'We have a table for 4 available at 7:00 PM! Would you prefer indoor seating or our outdoor terrace?' },
  { role: 'user', text: 'Terrace please. Also, one of us has a nut allergy.' },
  { role: 'bot', text: 'Understood. I\'ve reserved the terrace and added a high-priority "Nut Allergy" note for the kitchen. Can I get a name for the reservation?' },
  { role: 'user', text: 'It\'s Mark.' },
  { role: 'bot', text: 'Perfect, Mark! You\'re all set for 4 people at 7:00 PM on the terrace. I\'ve sent a confirmation SMS to your number. See you tonight!' },
]

export function RestaurantShowcase() {
  const [activeTab, setActiveTab] = useState<'booking' | 'upsell'>('booking')
  const [msgCount, setMsgCount] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgCount(prev => (prev < MOCK_MESSAGES.length ? prev + 1 : 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [activeTab])

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '320px 1fr',
        gap: '24px',
        maxWidth: '1000px',
        margin: '0 auto',
        height: '540px',
      }}
      className="showcase-grid"
    >
      {/* Sidebar Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          { id: 'booking', label: 'AI Table Booking', icon: Utensils, desc: 'Handle reservations without a host.' },
          { id: 'upsell', label: 'Automated Upselling', icon: Bot, desc: 'Increase ticket size on every order.' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as any); setMsgCount(1); }}
            style={{
              padding: '20px',
              textAlign: 'left',
              background: activeTab === tab.id ? 'var(--bg-overlay)' : 'transparent',
              border: activeTab === tab.id ? '1px solid var(--border-accent)' : '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              cursor: 'pointer',
              transition: 'all 200ms ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <tab.icon size={18} color={activeTab === tab.id ? 'var(--ember-400)' : 'var(--text-tertiary)'} />
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', fontWeight: 700, color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{tab.label}</span>
            </div>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', lineHeight: 1.4, margin: 0 }}>{tab.desc}</p>
          </button>
        ))}

        <div style={{ marginTop: 'auto', padding: '20px', background: 'rgba(255,184,108,0.05)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--ember-400)' }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--ember-400)', fontWeight: 600, margin: '0 0 8px' }}>PRO TIP:</p>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
            GourmetFlow works across Web, WhatsApp, and Voice simultaneously.
          </p>
        </div>
      </div>

      {/* Chat Preview */}
      <div
        style={{
          background: 'var(--bg-overlay)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--gradient-primary)', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={16} color="#000" />
          </div>
          <div>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>GourmetFlow AI</p>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--green)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', background: 'var(--green)', borderRadius: '50%' }} /> Active Booking Engine
            </p>
          </div>
        </div>

        <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
          {MOCK_MESSAGES.slice(0, msgCount).map((msg, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-start', gap: '10px' }}>
              {msg.role === 'bot' && (
                <div style={{ width: '24px', height: '24px', background: 'var(--bg-elevated)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '4px' }}>
                  <Bot size={12} color="var(--text-tertiary)" />
                </div>
              )}
              <div
                style={{
                  maxWidth: '80%',
                  padding: '12px 16px',
                  borderRadius: msg.role === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                  background: msg.role === 'user' ? 'var(--bg-elevated)' : 'rgba(110,231,247,0.08)',
                  border: msg.role === 'user' ? '1px solid var(--border-subtle)' : '1px solid var(--border-accent)',
                }}
              >
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-primary)', margin: 0, lineHeight: 1.5 }}>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '16px 20px', background: 'var(--bg-elevated)', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, background: 'var(--bg-base)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-full)', padding: '10px 20px', color: 'var(--text-tertiary)', fontSize: '14px', fontFamily: 'Satoshi, sans-serif' }}>
            Customer is typing...
          </div>
          <div style={{ width: '40px', height: '40px', background: 'var(--border-strong)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Send size={18} color="var(--text-secondary)" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .showcase-grid {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
        }
      `}</style>
    </div>
  )
}
