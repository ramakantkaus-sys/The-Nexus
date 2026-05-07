"use client"
import { useState } from 'react'

export function SubscribeWidget() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) })
      if (!res.ok) throw new Error()
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-xl)', padding: '40px', textAlign: 'center', margin: '64px 0' }}>
      <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '8px' }}>The Paradox Lab</h3>
      <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>AI systems insights, industry guides, and technical breakdowns. No hype.</p>
      {status === 'success' ? (
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--green)', fontWeight: 600 }}>✓ You're subscribed. Welcome.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', maxWidth: '400px', margin: '0 auto' }}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required style={{ flex: 1, background: 'var(--bg-overlay)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '12px 20px', fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-primary)', outline: 'none' }} />
          <button type="submit" disabled={status === 'loading'} style={{ background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '14px', padding: '12px 24px', borderRadius: 'var(--radius-full)', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
            {status === 'loading' ? '...' : 'Subscribe'}
          </button>
        </form>
      )}
      {status === 'error' && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '8px' }}>Something went wrong. Try again.</p>}
    </div>
  )
}
