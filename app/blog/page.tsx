import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/blog'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'The Paradox Lab | AI Systems Insights',
  description: 'Research, guides, and insights on AI systems for business. Built by Ramakant Kaushik.',
}

export default function BlogPage() {
  const posts = getAllPosts()
  const featured = posts.find((p) => p.featured)
  const rest = posts.filter((p) => !p.featured)

  const categoryColors: Record<string, string> = {
    'AI Strategy': 'var(--cyan-200)',
    'Technical': 'var(--violet-400)',
    'Industry Guides': 'var(--ember-400)',
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Hero */}
      <div style={{ padding: '80px 0 64px', background: 'var(--gradient-hero-bg)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>THE PARADOX LAB</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '16px' }}>
            Research & Insights
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '480px' }}>
            How AI systems actually work inside real businesses. Technical guides, case studies, and strategy.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '64px 24px' }}>
        {/* Featured Post */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="blog-card-featured reveal"
            style={{
              display: 'block', background: 'var(--bg-elevated)',
              border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-xl)',
              padding: '40px', marginBottom: '48px', textDecoration: 'none',
              transition: 'transform 250ms ease, box-shadow 250ms ease',
            }}
          >
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '4px 12px', borderRadius: 'var(--radius-full)' }}>FEATURED</span>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: categoryColors[featured.category] || 'var(--cyan-200)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{featured.category}</span>
            </div>
            <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '12px' }}>{featured.title}</h2>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '640px', marginBottom: '20px' }}>{featured.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}>{featured.date}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)' }}><Clock size={12} /> {featured.readTime}</span>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--cyan-200)', display: 'flex', alignItems: 'center', gap: '4px' }}>Read article <ArrowRight size={12} /></span>
            </div>
          </Link>
        )}

        {/* Post grid */}
        {rest.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-card reveal"
                style={{
                  display: 'block', background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)',
                  padding: '28px', textDecoration: 'none',
                  transition: 'border-color 250ms ease, transform 250ms ease',
                }}
              >
                <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: categoryColors[post.category] || 'var(--cyan-200)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '12px' }}>{post.category}</span>
                <h3 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: '10px' }}>{post.title}</h3>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '16px' }}>{post.description}</p>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)' }}>{post.date}</span>
                  <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '3px' }}><Clock size={11} /> {post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {posts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-tertiary)' }}>First posts coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
