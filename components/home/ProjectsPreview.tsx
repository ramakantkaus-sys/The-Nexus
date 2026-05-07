"use client"
import Link from 'next/link'
import { useRef } from 'react'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'
import { ArrowRight, ExternalLink } from 'lucide-react'

const FEATURED_PROJECTS = [
  {
    tag: 'AGENTIC AI SYSTEMS',
    tagColor: 'var(--violet-400)',
    title: 'PSYCHE OS',
    subtitle: '26-Agent Psychological Intelligence Engine',
    description: '26 specialized AI agents collaborate in real-time to analyze text and build a structured psychological profile across 8 dimensions — cognitive style, communication patterns, stress responses, and more.',
    tech: ['LangChain', 'LangGraph', 'ChromaDB', 'Claude 3.5', 'FastAPI'],
    metrics: ['26 agents', '8 dimensions', '< 12s analysis'],
    accent: 'var(--violet-400)',
    bgGlow: 'rgba(139,63,247,0.06)',
    demoUrl: '/projects',
  },
  {
    tag: 'VERTICAL AI SYSTEMS',
    tagColor: 'var(--cyan-200)',
    title: 'DENTALMIND',
    subtitle: 'The AI Front Desk for Dental Practices',
    description: 'DentalMind answers every call, books every appointment, sends every reminder, and fills every cancelled slot — before your team arrives in the morning. HIPAA-aware. Deployed in 48 hours.',
    tech: ['Twilio Voice', 'OpenAI', 'Claude', 'Zapier', 'Dentrix'],
    metrics: ['35% fewer no-shows', '100% calls answered', '48hr deploy'],
    accent: 'var(--cyan-200)',
    bgGlow: 'rgba(110,231,247,0.05)',
    demoUrl: '/projects',
  },
  {
    tag: 'SALES AUTOMATION',
    tagColor: 'var(--ember-400)',
    title: 'LEADREVIVE',
    subtitle: 'AI That Wakes Up Dead Leads',
    description: 'Real estate teams lose 73% of their leads in the first 72 hours. LeadRevive automatically reactivates cold leads with personalized multi-channel outreach — and routes warm responses to the right agent.',
    tech: ['n8n', 'Make.com', 'OpenAI', 'Twilio', 'Follow Up Boss'],
    metrics: ['73% leads recovered', '6× response rate', '< 5min response'],
    accent: 'var(--ember-400)',
    bgGlow: 'rgba(255,140,59,0.05)',
    demoUrl: '/projects',
  },
]

export function ProjectsPreview() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section style={{ background: 'var(--bg-base)', padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-violet" style={{ width: 400, height: 400, top: '-100px', right: '-100px', opacity: 0.5 }} />

      <div className="container" ref={containerRef}>
        {/* Header */}
        <div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px', flexWrap: 'wrap', gap: '20px' }}
          className="animate-on-scroll"
        >
          <div>
            <div className="section-label" style={{ marginBottom: '16px' }}>SYSTEMS BUILT</div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              The Work
            </h2>
          </div>
          <Link
            href="/projects"
            style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', fontWeight: 500, color: 'var(--cyan-200)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            View all 6 projects <ArrowRight size={14} />
          </Link>
        </div>

        {/* Project cards */}
        <div
          className="stagger projects-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {FEATURED_PROJECTS.map(({ tag, tagColor, title, subtitle, description, tech, metrics, accent, bgGlow, demoUrl }) => (
            <div
              key={title}
              className="animate-on-scroll"
              style={{
                background: `radial-gradient(ellipse 80% 60% at 20% 20%, ${bgGlow} 0%, var(--bg-elevated) 60%)`,
                border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-xl)',
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                transition: 'transform 300ms ease, box-shadow 300ms ease, border-color 300ms ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-6px) rotateX(2deg)'
                el.style.boxShadow = `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${accent}20`
                el.style.borderColor = `${accent}40`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0) rotateX(0)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'var(--border-default)'
              }}
            >
              {/* Tag */}
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em', color: tagColor }}>
                {tag}
              </span>

              {/* Title */}
              <div>
                <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.1 }}>
                  {title}
                </h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: accent, fontWeight: 500, marginTop: '4px' }}>
                  {subtitle}
                </p>
              </div>

              {/* Description */}
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1 }}>
                {description}
              </p>

              {/* Metrics */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {metrics.map((m) => (
                  <span
                    key={m}
                    style={{
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: '12px',
                      color: accent,
                      background: `${accent}12`,
                      border: `1px solid ${accent}25`,
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 700,
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Tech */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: 'Satoshi, sans-serif',
                      fontSize: '12px',
                      color: 'var(--text-tertiary)',
                      background: 'var(--bg-overlay)',
                      border: '1px solid var(--border-subtle)',
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <Link
                href={demoUrl}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '14px',
                  fontWeight: 700,
                  color: accent,
                  textDecoration: 'none',
                  marginTop: '4px',
                }}
              >
                <ExternalLink size={14} /> View Project
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
