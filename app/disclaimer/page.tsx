import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Disclaimer | The Paradox',
  description: 'Important disclaimers regarding information, results, and content published by The Paradox.',
  robots: { index: true, follow: true },
}

export default function DisclaimerPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>

      {/* HERO */}
      <div style={{
        padding: '80px 0 64px',
        background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,140,59,0.04) 0%, transparent 70%)',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div className="container">
          <Link href="/" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-tertiary)', textDecoration: 'none', marginBottom: '32px' }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <style dangerouslySetInnerHTML={{ __html: `.back-link:hover { color: var(--text-secondary) !important; }` }} />
          <div className="section-label" style={{ marginBottom: '20px' }}>LEGAL</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Disclaimer
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            Important limitations and disclaimers for content published on
            theparadox.online, including case study results, blog posts, and
            metric estimates.
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: '80px 0 96px' }}>
        <div className="container">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {[
              {
                title: 'Results Are Not Guaranteed',
                body: `All metrics, percentages, and business outcomes cited on this website
                (such as "35% fewer no-shows" or "73% leads recovered") are based on
                real results achieved for specific clients in specific contexts. They are
                shared for illustrative purposes only and do not constitute a guarantee
                that your business will achieve the same or similar results.
                AI system performance depends on many factors outside our control:
                your business volume, team adoption, data quality, market conditions,
                and the accuracy of information provided during onboarding. We will
                always share realistic projections based on your specific situation
                during the free audit — not the best-case numbers from our highlight reel.`,
              },
              {
                title: 'Blog and Content: Not Professional Advice',
                body: `Content published in the blog section of this Site is provided for
                informational and educational purposes only. Nothing published on this
                Site constitutes legal advice, financial advice, medical advice, or any
                other form of professional advice.
                Always consult a qualified professional before making decisions based
                on information you find here.`,
              },
              {
                title: 'Third-Party Links',
                body: `This Site may contain links to third-party websites. These links are
                provided for convenience only. We have no control over the content or
                privacy practices of third-party sites and accept no liability for any
                loss or damage that may arise from your use of them.`,
              },
              {
                title: 'AI Output Disclaimer',
                body: `AI systems deployed by The Paradox are designed and tested to minimize
                errors, but AI can make mistakes. No AI system should be relied upon as
                the sole decision-maker for high-stakes business, medical, legal, or
                financial decisions. Every system we build includes human escalation
                protocols precisely because AI alone is never sufficient for
                edge cases.`,
              },
              {
                title: 'Accuracy of Information',
                body: `We make reasonable efforts to ensure the information on this Site is
                accurate and up to date. However, technology, pricing, and service
                offerings evolve. We make no warranty regarding the accuracy,
                completeness, or timeliness of any information on this Site.`,
              },
            ].map(({ title, body }, i) => (
              <div key={i} style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderLeft: '3px solid var(--ember-400)',
                borderRadius: 'var(--radius-md)',
                padding: '28px',
                marginBottom: '16px',
              }}>
                <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '20px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '14px' }}>{title}</h2>
                {body.split('\n').filter(Boolean).map((p, j) => (
                  <p key={j} style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: j < body.split('\n').filter(Boolean).length - 1 ? '0 0 12px' : '0' }}>{p.trim()}</p>
                ))}
              </div>
            ))}

            <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-lg)', padding: '28px', marginTop: '40px', display: 'flex', gap: '20px' }}>
              <div style={{ width: '44px', height: '44px', background: 'rgba(110,231,247,0.08)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Mail size={18} color="var(--cyan-200)" />
              </div>
              <div>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Questions?</p>
                <a href="mailto:rkaus@theparadox.online" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--cyan-200)', textDecoration: 'none' }}>rkaus@theparadox.online</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
