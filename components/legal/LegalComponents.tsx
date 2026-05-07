import React from 'react'
import Link from 'next/link'
import { Mail, ArrowLeft } from 'lucide-react'

// Sub-components can be Server Components if they don't use hooks/events
export function SectionHeader({ icon: Icon, color, bg, border, title }: {
  icon: any; color: string; bg: string; border: string; title: string
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
      <div style={{ width: '36px', height: '36px', background: bg, border: `1px solid ${border}`, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={16} color={color} />
      </div>
      <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', margin: 0 }}>{title}</h2>
    </div>
  )
}

export function Body({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '14px' }}>{children}</div>
}

export function P({ children }: { children: React.ReactNode }) {
  return <p style={{ margin: 0 }}>{children}</p>
}

export function Strong({ children }: { children: React.ReactNode }) {
  return <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{children}</strong>
}

export function Mono({ children }: { children: React.ReactNode }) {
  return <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', background: 'var(--bg-overlay)', padding: '2px 6px', borderRadius: '4px', color: 'var(--cyan-200)' }}>{children}</span>
}

export function EmailLink() {
  return <a href="mailto:rkaus@theparadox.online" style={{ color: 'var(--cyan-200)', textDecoration: 'none', fontWeight: 600 }}>rkaus@theparadox.online</a>
}

export function BulletList({ items, color }: { items: string[]; color: string }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {items.map((item, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, flexShrink: 0, marginTop: '8px' }} />
          <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function InfoTable({ rows, hasLink = false }: { rows: string[][]; hasLink?: boolean }) {
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', overflow: 'hidden', margin: '16px 0' }}>
      {rows.map((row, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: hasLink ? '1fr 1fr 2fr 1fr' : '1fr 2fr 2fr', gap: '16px', padding: '14px 20px', borderBottom: i < rows.length - 1 ? '1px solid var(--border-subtle)' : 'none', alignItems: 'start' }}>
          {row.map((cell, j) => (
            <span key={j} style={{ fontFamily: j === 0 ? 'Geist Mono, monospace' : 'Satoshi, sans-serif', fontSize: j === 0 ? '12px' : '13px', color: j === 0 ? 'var(--cyan-200)' : 'var(--text-secondary)', lineHeight: 1.5 }}>{cell}</span>
          ))}
        </div>
      ))}
    </div>
  )
}

export function ContactCard() {
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '28px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
      <div style={{ width: '44px', height: '44px', background: 'rgba(110,231,247,0.08)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Mail size={18} color="var(--cyan-200)" />
      </div>
      <div>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Ramakant Kaushik — The Paradox</p>
        <a href="mailto:rkaus@theparadox.online" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--cyan-200)', textDecoration: 'none', display: 'block', marginBottom: '4px' }}>rkaus@theparadox.online</a>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', margin: 0 }}>theparadox.online · Typically responds within 24–48 hours.</p>
      </div>
    </div>
  )
}

export function LegalPageLayout({ 
  title, 
  subtitle, 
  effectiveDate, 
  lastUpdated, 
  sections, 
  children,
  accentColor = 'rgba(110,231,247,0.05)'
}: { 
  title: string; 
  subtitle: string; 
  effectiveDate?: string; 
  lastUpdated: string; 
  sections: string[]; 
  children: React.ReactNode;
  accentColor?: string;
}) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div style={{
        padding: '80px 0 64px',
        background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${accentColor} 0%, transparent 70%)`,
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div className="container">
          <Link href="/" className="back-link" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: 'Satoshi, sans-serif', fontSize: '14px',
            color: 'var(--text-tertiary)', textDecoration: 'none', marginBottom: '32px',
            transition: 'color 200ms ease',
          }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>

          <div className="section-label" style={{ marginBottom: '20px' }}>LEGAL</div>
          <h1 style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 700,
            color: 'var(--text-primary)', letterSpacing: '-0.02em',
            lineHeight: 1.1, marginBottom: '16px',
          }}>
            {title}
          </h1>
          <p style={{
            fontFamily: 'Satoshi, sans-serif', fontSize: '16px',
            color: 'var(--text-secondary)', lineHeight: 1.65,
            maxWidth: '520px', marginBottom: '12px',
          }}>
            {subtitle}
          </p>
          <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '12px', color: 'var(--text-tertiary)', letterSpacing: '0.05em' }}>
            {effectiveDate && `EFFECTIVE: ${effectiveDate} · `}LAST UPDATED: {lastUpdated}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '80px 0 96px' }}>
        <div className="container">
          <div className="legal-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) min(680px, 100%)',
            gap: '64px', alignItems: 'start',
          }}>
            {/* Sidebar */}
            <aside className="legal-sidebar" style={{ position: 'sticky', top: '96px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {sections.map((s) => (
                <a key={s} href={`#${s.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="sidebar-link"
                  style={{
                    fontFamily: 'Satoshi, sans-serif', fontSize: '14px',
                    color: 'var(--text-tertiary)', textDecoration: 'none',
                    padding: '8px 12px', borderLeft: '2px solid var(--border-subtle)',
                    transition: 'all 200ms ease',
                  }}
                >
                  {s}
                </a>
              ))}
            </aside>

            {/* Main */}
            <main style={{ minWidth: 0 }}>
              {children}
            </main>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .back-link:hover { color: var(--text-secondary) !important; }
        .sidebar-link:hover { color: var(--cyan-200) !important; border-left-color: var(--cyan-200) !important; }
        @media (max-width: 768px) {
          .legal-sidebar { display: none !important; }
          .legal-grid { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  )
}
