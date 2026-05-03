"use client"
import { useState } from 'react'
import Link from 'next/link'
import { ExternalLink, ArrowRight } from 'lucide-react'

const ALL_PROJECTS = [
  {
    id: 'psyche-os',
    category: 'Agentic AI',
    tag: 'AGENTIC AI SYSTEMS',
    tagColor: 'var(--violet-400)',
    title: 'PSYCHE OS',
    subtitle: '26-Agent Psychological Intelligence Engine',
    description: '26 specialized AI agents collaborate in real-time to analyze text and build a structured psychological profile across 8 dimensions — cognitive style, communication patterns, stress responses, decision frameworks, attachment patterns, emotional regulation, motivation structures, and conflict response.',
    tech: ['LangChain', 'LangGraph', 'ChromaDB', 'Claude 3.5', 'FastAPI', 'React'],
    metrics: ['26 agents', '8 dimensions', '< 12s analysis', 'Zero hallucination design'],
    accent: 'var(--violet-400)',
    bgGlow: 'rgba(139,63,247,0.07)',
    demoUrl: '#',
    caseLabel: 'HR TEAMS · COACHES · THERAPISTS',
    status: 'Live Demo Available',
  },
  {
    id: 'aura',
    category: 'Multimodal AI',
    tag: 'MULTIMODAL AI',
    tagColor: 'var(--ember-400)',
    title: 'AURA',
    subtitle: 'Emotion-Aware AI Companion',
    description: 'AURA processes text, audio tone, and facial micro-expressions simultaneously — three data streams merging into a single empathetic response. Not just what you said, but how you said it and what your face showed while saying it.',
    tech: ['Whisper API', 'Vision API', 'Claude', 'LangChain', 'React', 'WebRTC'],
    metrics: ['3 input modalities', '200ms response', '92% emotion accuracy'],
    accent: 'var(--ember-400)',
    bgGlow: 'rgba(255,140,59,0.06)',
    demoUrl: '#',
    caseLabel: 'MENTAL WELLNESS · HR TEAMS · COACHES',
    status: 'In Development',
  },
  {
    id: 'dentalmind',
    category: 'Vertical Systems',
    tag: 'VERTICAL AI SYSTEMS',
    tagColor: 'var(--cyan-200)',
    title: 'DENTALMIND',
    subtitle: 'The AI Front Desk for Dental Practices',
    description: 'DentalMind answers every call, books every appointment, sends every reminder, and fills every cancelled slot before your team arrives. HIPAA-aware, integration-ready with Dentrix/Eaglesoft/Open Dental. Deployed in 48 hours.',
    tech: ['Twilio Voice', 'OpenAI', 'Claude', 'Zapier', 'Dentrix API', 'n8n'],
    metrics: ['35% fewer no-shows', '100% calls answered', '48hr deployment'],
    accent: 'var(--cyan-200)',
    bgGlow: 'rgba(110,231,247,0.06)',
    demoUrl: '/industries/dental',
    caseLabel: 'DENTAL PRACTICES · 1–5 LOCATIONS',
    status: 'Deployed',
  },
  {
    id: 'leadrevive',
    category: 'Sales Automation',
    tag: 'SALES AUTOMATION',
    tagColor: 'var(--ember-400)',
    title: 'LEADREVIVE',
    subtitle: 'AI That Wakes Up Dead Leads',
    description: 'Real estate teams lose 73% of their leads in the first 72 hours. LeadRevive automatically identifies cold leads, crafts personalized re-engagement sequences, and routes warm responses to the right agent — without a human touching anything.',
    tech: ['n8n', 'Make.com', 'OpenAI', 'Twilio', 'Follow Up Boss API', 'Claude'],
    metrics: ['73% leads recovered', '6x response rate', '< 5min response time'],
    accent: 'var(--ember-400)',
    bgGlow: 'rgba(255,140,59,0.06)',
    demoUrl: '/industries/real-estate',
    caseLabel: 'REAL ESTATE TEAMS · 5–50 AGENTS',
    status: 'Deployed',
  },
  {
    id: 'restaurantmind',
    category: 'Vertical Systems',
    tag: 'VERTICAL AI SYSTEMS',
    tagColor: 'var(--green)',
    title: 'RESTAURANTMIND',
    subtitle: 'The Employee Who Works the Night Shift',
    description: '40% of restaurant reservations come through social DMs after 10pm. RestaurantMind answers every message, confirms every reservation, pushes to your POS, and sends day-before reminders — all night, every night.',
    tech: ['Meta Business API', 'Twilio', 'Make.com', 'Claude', 'OpenTable', 'n8n'],
    metrics: ['100% DM response rate', '< 60s reply time', '40% more bookings'],
    accent: 'var(--green)',
    bgGlow: 'rgba(16,185,129,0.06)',
    demoUrl: '/industries/restaurant',
    caseLabel: 'RESTAURANTS · BARS · CAFES',
    status: 'Deployed',
  },
  {
    id: 'agencypilot',
    category: 'Agency AI',
    tag: 'AGENCY AI',
    tagColor: 'var(--violet-400)',
    title: 'AGENCYPILOT',
    subtitle: 'Your AI Account Manager',
    description: 'Your AMs spend 40% of their time writing reports and client emails. AgencyPilot connects to GA4, Meta Ads, Google Ads — then writes the narrative, drafts the client email, and flags anomalies before your morning standup.',
    tech: ['GA4 API', 'Meta Ads API', 'OpenAI', 'LangChain', 'Resend', 'Claude'],
    metrics: ['40% AM time recovered', '< 2min report gen', '10+ client accounts'],
    accent: 'var(--violet-400)',
    bgGlow: 'rgba(139,63,247,0.07)',
    demoUrl: '/industries/agency',
    caseLabel: 'DIGITAL AGENCIES · 5–50 CLIENTS',
    status: 'Deployed',
  },
]

const FILTERS = ['All', 'Agentic AI', 'Multimodal AI', 'Vertical Systems', 'Sales Automation', 'Agency AI']

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <div>
      {/* Filter Bar */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '48px',
        }}
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '13px',
              fontWeight: 700,
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              border: activeFilter === f ? 'none' : '1px solid var(--border-default)',
              background: activeFilter === f ? 'var(--gradient-cyan)' : 'transparent',
              color: activeFilter === f ? 'var(--text-inverse)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 200ms ease',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '24px',
        }}
      >
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: typeof ALL_PROJECTS[0] }) {
  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-xl)',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 250ms ease, transform 250ms ease, box-shadow 250ms ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border-accent)'
        el.style.transform = 'translateY(-4px)'
        el.style.boxShadow = 'var(--shadow-cyan)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = 'var(--border-default)'
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      {/* Glow orb */}
      <div
        style={{
          position: 'absolute',
          top: 0, right: 0,
          width: '200px',
          height: '200px',
          background: `radial-gradient(circle at 100% 0%, ${project.bgGlow} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Tag + Status */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontSize: '11px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.10em',
            color: project.tagColor,
          }}
        >
          {project.tag}
        </span>
        <span
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontSize: '11px',
            fontWeight: 500,
            color: project.status === 'Deployed' ? 'var(--green)' : project.status === 'In Development' ? 'var(--yellow)' : 'var(--cyan-200)',
            background: project.status === 'Deployed' ? 'rgba(16,185,129,0.1)' : project.status === 'In Development' ? 'rgba(245,158,11,0.1)' : 'rgba(110,231,247,0.1)',
            padding: '3px 10px',
            borderRadius: 'var(--radius-full)',
          }}
        >
          {project.status}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3
          style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: '28px',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            lineHeight: 1.1,
            marginBottom: '6px',
          }}
        >
          {project.title}
        </h3>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>
          {project.subtitle}
        </p>
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
          flex: 1,
        }}
      >
        {project.description}
      </p>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {project.metrics.map((m) => (
          <span
            key={m}
            style={{
              fontFamily: 'Geist Mono, monospace',
              fontSize: '11px',
              fontWeight: 700,
              color: project.accent,
              background: `${project.bgGlow}`,
              border: `1px solid ${project.accent}30`,
              borderRadius: 'var(--radius-sm)',
              padding: '4px 10px',
            }}
          >
            {m}
          </span>
        ))}
      </div>

      {/* Tech stack */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '12px',
              color: 'var(--text-tertiary)',
              background: 'var(--bg-overlay)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              padding: '3px 8px',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Case label + CTA */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {project.caseLabel}
        </span>
        <Link
          href={project.demoUrl}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'Satoshi, sans-serif',
            fontSize: '13px',
            fontWeight: 700,
            color: project.accent,
            textDecoration: 'none',
            transition: 'gap 150ms ease',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.gap = '10px' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.gap = '6px' }}
        >
          See it <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
