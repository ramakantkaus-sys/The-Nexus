import type { Metadata } from 'next'
import { ProjectGrid } from '@/components/projects/ProjectGrid'

export const metadata: Metadata = {
  title: 'AI Systems Built | The Paradox',
  description: 'Explore 6 real AI systems built by Ramakant Kaushik — from 26-agent psychological profilers to dental practice automation that reduces no-shows by 35%.',
  openGraph: {
    images: [{ url: '/og?title=6+AI+Systems.+Real+Results.&tag=THE+WORK&subtitle=From+26-agent+profilers+to+dental+automation.', width: 1200, height: 630 }]
  }
}

import { JsonLd } from '@/components/seo/JsonLd'

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://theparadox.online" },
    { "@type": "ListItem", "position": 2, "name": "Projects", "item": "https://theparadox.online/projects" }
  ]
}

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
        {/* Hero */}
        <div
        style={{
          padding: '80px 0 64px',
          background: 'var(--gradient-hero-bg)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>SYSTEMS BUILT</div>
          <h1
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: '20px',
            }}
          >
            The Work
          </h1>
          <p
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '18px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '520px',
            }}
          >
            Six AI systems. Different industries. One goal: automate what costs you money when it fails.
          </p>
        </div>
      </div>

      {/* Projects grid */}
      <div style={{ padding: '64px 0' }}>
        <div className="container">
          <ProjectGrid />
        </div>
      </div>
      </div>
    </>
  )
}
