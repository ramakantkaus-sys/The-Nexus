import { getPostBySlug, getAllPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { SubscribeWidget } from '@/components/blog/SubscribeWidget'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return { title: `${post.meta.title} | The Paradox Lab`, description: post.meta.description }
}

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '24px', marginTop: '48px' }} {...props} />,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: '20px', marginTop: '40px' }} {...props} />,
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3, marginBottom: '16px', marginTop: '32px' }} {...props} />,
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }} {...props} />,
  strong: (props: React.HTMLAttributes<HTMLElement>) => <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }} {...props} />,
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a style={{ color: 'var(--cyan-200)', textDecoration: 'underline', textUnderlineOffset: '3px' }} {...props} />,
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul style={{ paddingLeft: '24px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }} {...props} />,
  li: (props: React.HTMLAttributes<HTMLLIElement>) => <li style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }} {...props} />,
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => <blockquote style={{ borderLeft: '3px solid var(--cyan-200)', paddingLeft: '20px', margin: '32px 0', fontFamily: 'Instrument Serif, Georgia, serif', fontSize: '20px', fontStyle: 'italic', color: 'var(--text-primary)', lineHeight: 1.6 }} {...props} />,
  code: (props: React.HTMLAttributes<HTMLElement>) => <code style={{ fontFamily: 'Geist Mono, monospace', fontSize: '14px', background: 'var(--bg-overlay)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '2px 6px', color: 'var(--cyan-200)' }} {...props} />,
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => <pre style={{ background: 'var(--bg-overlay)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '24px', overflowX: 'auto', marginBottom: '24px' }} {...props} />,
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const categoryColors: Record<string, string> = { 'AI Strategy': 'var(--cyan-200)', 'Technical': 'var(--violet-400)', 'Industry Guides': 'var(--ember-400)' }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      {/* Back link */}
      <div className="container" style={{ padding: '32px 24px 0' }}>
        <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)', textDecoration: 'none', transition: 'color 150ms' }}
        >
          <ArrowLeft size={14} /> Back to Lab
        </Link>
      </div>

      {/* Article header */}
      <div style={{ padding: '40px 0 64px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.10em', color: categoryColors[post.meta.category] || 'var(--cyan-200)', display: 'block', marginBottom: '16px' }}>
            {post.meta.category}
          </span>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '16px' }}>
            {post.meta.title}
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '18px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '24px' }}>
            {post.meta.description}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--gradient-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Satoshi, sans-serif', fontSize: '11px', fontWeight: 700, color: 'var(--text-inverse)' }}>RK</div>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 500 }}>Ramakant Kaushik</span>
            </div>
            <span style={{ color: 'var(--border-default)' }}>·</span>
            <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)' }}>{post.meta.date}</span>
            <span style={{ color: 'var(--border-default)' }}>·</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)' }}><Clock size={13} /> {post.meta.readTime}</span>
          </div>
        </div>
      </div>

      {/* Article body */}
      <div className="container" style={{ maxWidth: '760px', padding: '64px 24px' }}>
        <MDXRemote source={post.content} components={mdxComponents} />
        <SubscribeWidget />
      </div>

      {/* Author bio */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', padding: '48px 0' }}>
        <div className="container" style={{ maxWidth: '760px' }}>
          <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: '32px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--gradient-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Clash Display, sans-serif', fontSize: '18px', fontWeight: 700, color: 'var(--text-inverse)', flexShrink: 0 }}>RK</div>
            <div>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px' }}>Ramakant Kaushik</p>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 12px' }}>AI Systems Architect based in Gurugram, India. I build AI infrastructure that handles conversations, bookings, and follow-ups for businesses that are tired of losing revenue to things that should have been automated.</p>
              <Link href="/book" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--cyan-200)', textDecoration: 'none' }}>Book a free AI audit →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
