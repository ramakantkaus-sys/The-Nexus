"use client"
import { useState } from 'react'
import { Download, FileText, Calculator, CheckSquare, BookOpen, Loader2, Check } from 'lucide-react'

const RESOURCES = [
  {
    id: 'ai-audit-framework',
    icon: CheckSquare,
    color: 'var(--cyan-200)',
    tag: 'FRAMEWORK',
    title: 'The AI Audit Framework',
    subtitle: '15 Questions to Assess Your AI Readiness',
    description: 'The exact questions I use in every free audit call — mapped to 5 operational dimensions. Use it to self-assess before we talk, or share it with your team.',
    format: 'PDF · 8 pages',
    downloadId: 'ai-audit-framework',
    featured: true,
  },
  {
    id: 'roi-calculator-guide',
    icon: Calculator,
    color: 'var(--violet-400)',
    tag: 'CALCULATOR GUIDE',
    title: 'AI ROI Calculator Guide',
    subtitle: 'How to Calculate Your AI System Payback Period',
    description: 'Step-by-step methodology for calculating the real ROI of an AI communication system, with worked examples from dental, restaurant, and real estate verticals.',
    format: 'PDF · 12 pages',
    downloadId: 'roi-calculator',
    featured: false,
  },
  {
    id: 'no-show-playbook',
    icon: FileText,
    color: 'var(--ember-400)',
    tag: 'PLAYBOOK',
    title: 'The No-Show Elimination Playbook',
    subtitle: 'How to Cut Appointment No-Shows by 30%+ Without Hiring',
    description: 'The exact workflow we use for dental and medical practices. Includes the reminder sequence timing, message templates, and slot-fill protocol.',
    format: 'PDF · 10 pages',
    downloadId: 'no-show-playbook',
    featured: false,
  },
  {
    id: 'ai-prompts-sales',
    icon: BookOpen,
    color: 'var(--green)',
    tag: 'PROMPT LIBRARY',
    title: 'AI Prompts for Sales Teams',
    subtitle: '27 Battle-Tested Prompts for Lead Re-engagement',
    description: 'The exact AI prompts we use in LeadRevive re-engagement sequences — categorized by lead age, temperature, and context. Copy-paste ready.',
    format: 'PDF · 14 pages',
    downloadId: 'sales-prompts',
    featured: false,
  },
]

type DownloadStatus = 'idle' | 'loading' | 'submitted' | 'error'

function ResourceCard({ resource }: { resource: typeof RESOURCES[0] }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<DownloadStatus>('idle')
  const { icon: Icon, color, tag, title, subtitle, description, format, featured } = resource

  async function handleDownload(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')

    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: `resource:${resource.downloadId}` }),
      })
      setStatus('submitted')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="resource-card" style={{
      background: featured ? 'var(--bg-overlay)' : 'var(--bg-elevated)',
      border: featured ? `1px solid ${color}40` : '1px solid var(--border-default)',
      borderRadius: 'var(--radius-xl)', padding: '32px',
      transition: 'transform 200ms ease',
      display: 'flex', flexDirection: 'column', gap: '20px',
    }}>
      {/* Icon + tag */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ width: '48px', height: '48px', background: `${color}15`, border: `1px solid ${color}30`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={22} color={color} />
        </div>
        <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, color, background: `${color}15`, border: `1px solid ${color}30`, padding: '4px 10px', borderRadius: 'var(--radius-full)', letterSpacing: '0.08em' }}>{tag}</span>
      </div>

      {/* Text */}
      <div>
        <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '6px' }}>{title}</h3>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600, color, marginBottom: '10px' }}>{subtitle}</p>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '8px' }}>{description}</p>
        <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'var(--text-tertiary)' }}>{format}</span>
      </div>

      {/* Download form */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
        {status === 'submitted' ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-md)', padding: '14px 16px' }}>
            <Check size={16} color="var(--green)" />
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--green)', margin: 0 }}>Check your email — we&apos;ll send the download link shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleDownload} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="resource-input"
              style={{
                flex: 1, fontFamily: 'Satoshi, sans-serif', fontSize: '14px',
                padding: '12px 16px', borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-default)',
                background: 'var(--bg-base)', color: 'var(--text-primary)',
                outline: 'none', transition: 'border-color 200ms ease',
              }}
            />
            <button type="submit" disabled={status === 'loading'} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '12px 20px', borderRadius: 'var(--radius-md)',
              background: color === 'var(--cyan-200)' ? 'var(--gradient-cyan)' : color,
              color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif',
              fontWeight: 700, fontSize: '14px', border: 'none',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
              opacity: status === 'loading' ? 0.7 : 1, flexShrink: 0,
            }}>
              {status === 'loading' ? <Loader2 size={14} className="spin-icon" /> : <Download size={14} />}
              Get It
            </button>
          </form>
        )}
        {status === 'error' && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '8px' }}>Something went wrong. Email rkaus@theparadox.online directly.</p>}
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '10px' }}>Free. No spam. Unsubscribe anytime.</p>
      </div>
    </div>
  )
}

export function ResourcesClient() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      <div style={{ padding: '80px 0 64px', background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,63,247,0.06) 0%, transparent 70%)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>FREE RESOURCES</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px', maxWidth: '700px' }}>
            Tools That Actually Help
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            Frameworks, playbooks, and calculators from real deployments. Enter your email, download instantly.
          </p>
        </div>
      </div>

      <div style={{ padding: '72px 0 96px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {RESOURCES.map((r) => <ResourceCard key={r.id} resource={r} />)}
          </div>
        </div>
      </div>

      <style>{`
        .resource-card:hover { transform: translateY(-2px) !important; }
        .resource-input:focus { border-color: var(--cyan-200) !important; }
        .spin-icon { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
