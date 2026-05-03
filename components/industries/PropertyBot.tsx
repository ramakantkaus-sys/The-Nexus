"use client"
import { useState } from 'react'
import { Search, MapPin, DollarSign, Home, ArrowRight, Bot, Check } from 'lucide-react'

export function PropertyBot() {
  const [step, setStep] = useState(1)
  const [leadInfo, setLeadInfo] = useState({ budget: '', location: '', timing: '' })

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <div style={{ padding: '24px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--gradient-cyan)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bot size={20} color="#000" />
        </div>
        <div>
          <h4 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>EstateNexus Assistant</h4>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--green)', margin: 0 }}>Active Lead Qualification</p>
        </div>
      </div>

      <div style={{ padding: '40px', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {step === 1 && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-primary)', marginBottom: '24px' }}>
              "Hi! I see you're interested in properties in <b>Downtown</b>. What's your target budget?"
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {['$500k - $750k', '$750k - $1M', '$1M+'].map(val => (
                <button
                  key={val}
                  onClick={() => { setLeadInfo({...leadInfo, budget: val}); setStep(2); }}
                  style={{
                    padding: '12px 24px', background: 'var(--bg-overlay)', border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', fontFamily: 'Satoshi, sans-serif',
                    cursor: 'pointer', transition: 'all 200ms ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan-200)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-primary)', marginBottom: '24px' }}>
              "Great! And how soon are you looking to move into your new home?"
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              {['ASAP', '1-3 Months', 'Just Browsing'].map(val => (
                <button
                  key={val}
                  onClick={() => { setLeadInfo({...leadInfo, timing: val}); setStep(3); }}
                  style={{
                    padding: '12px 24px', background: 'var(--bg-overlay)', border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-full)', color: 'var(--text-primary)', fontFamily: 'Satoshi, sans-serif',
                    cursor: 'pointer', transition: 'all 200ms ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--cyan-200)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', background: 'var(--green)20', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Check size={32} color="var(--green)" />
            </div>
            <h4 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '12px' }}>
              Lead Qualified
            </h4>
            <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '8px', padding: '20px', background: 'var(--bg-overlay)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <span style={{ fontWeight: 700, color: 'var(--cyan-200)', width: '80px' }}>BUDGET:</span> {leadInfo.budget}
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <span style={{ fontWeight: 700, color: 'var(--cyan-200)', width: '80px' }}>TIMING:</span> {leadInfo.timing}
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <span style={{ fontWeight: 700, color: 'var(--cyan-200)', width: '80px' }}>ACTION:</span> Calendar Invite Sent
              </div>
            </div>
            <button
              onClick={() => setStep(1)}
              style={{ display: 'block', margin: '24px auto 0', background: 'none', border: 'none', color: 'var(--text-tertiary)', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Restart Demo
            </button>
          </div>
        )}
      </div>

      <div style={{ padding: '20px', background: 'var(--bg-overlay)', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0 }}>
          Lead synced to <b>Follow Up Boss</b> CRM
        </p>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ width: '24px', height: '4px', background: i <= step ? 'var(--cyan-200)' : 'var(--border-subtle)', borderRadius: '2px' }} />
          ))}
        </div>
      </div>
    </div>
  )
}
