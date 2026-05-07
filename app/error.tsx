"use client"
import Link from 'next/link'
import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('Next.js Error Boundary caught:', error)
  }, [error])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '24px', paddingTop: '64px' }}>
      <div className="section-label" style={{ justifyContent: 'center', marginBottom: '16px' }}>SOMETHING WENT WRONG</div>
      <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '16px', maxWidth: '500px' }}>
        Unexpected Error
      </h1>
      <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '17px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '420px', margin: '0 auto 12px' }}>
        Something broke on our end. This has been logged.
      </p>
      
      {/* Error detail for debugging — will show up if message exists */}
      <div style={{ 
        background: 'rgba(239, 68, 68, 0.05)', 
        border: '1px solid rgba(239, 68, 68, 0.1)', 
        borderRadius: 'var(--radius-md)', 
        padding: '16px', 
        marginBottom: '36px',
        maxWidth: '500px',
        width: '100%'
      }}>
        <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: 'var(--red)', margin: 0, wordBreak: 'break-all' }}>
          {error.message || 'Unknown Error (Empty message)'}
        </p>
        {error.digest && (
          <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '8px' }}>
            Digest: {error.digest}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={reset} style={{ background: 'var(--gradient-cyan)', color: 'var(--text-inverse)', fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px', padding: '12px 28px', borderRadius: 'var(--radius-full)', border: 'none', cursor: 'pointer' }}>
          Try Again
        </button>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', background: 'transparent', color: 'var(--text-primary)', fontFamily: 'Satoshi, sans-serif', fontWeight: 500, fontSize: '15px', padding: '11px 27px', borderRadius: 'var(--radius-full)', textDecoration: 'none', border: '1px solid var(--border-strong)' }}>
          Go Home
        </Link>
      </div>
    </div>
  )
}
