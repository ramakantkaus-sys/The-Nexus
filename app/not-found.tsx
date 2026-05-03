import Link from 'next/link'
import { ArrowLeft, Home, Zap } from 'lucide-react'

export default function NotFound() {
  return (
    <div
      style={{
        height: '100vh',
        background: 'var(--bg-base)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '80px',
          height: '80px',
          background: 'rgba(110,231,247,0.1)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '32px',
          border: '1px solid rgba(110,231,247,0.2)',
        }}
      >
        <Zap size={40} color="var(--cyan-200)" />
      </div>

      <h1
        style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(80px, 15vw, 120px)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          margin: 0,
          lineHeight: 1,
          letterSpacing: '-0.05em',
          opacity: 0.8,
        }}
      >
        404
      </h1>

      <h2
        style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '24px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '16px',
        }}
      >
        Signal Lost in Space
      </h2>

      <p
        style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '16px',
          color: 'var(--text-secondary)',
          maxWidth: '400px',
          lineHeight: 1.6,
          marginBottom: '40px',
        }}
      >
        The page you are looking for has been moved or doesn't exist. Our agents are currently re-mapping the infrastructure.
      </p>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'var(--gradient-cyan)',
            color: 'var(--text-inverse)',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: 700,
            padding: '14px 28px',
            borderRadius: 'var(--radius-full)',
            textDecoration: 'none',
            fontSize: '15px',
            boxShadow: 'var(--shadow-cyan)',
          }}
        >
          <Home size={18} /> Back to Base
        </Link>
        <Link
          href="/contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'transparent',
            color: 'var(--text-primary)',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: 500,
            padding: '13px 27px',
            borderRadius: 'var(--radius-full)',
            textDecoration: 'none',
            fontSize: '15px',
            border: '1px solid var(--border-strong)',
          }}
        >
          Report an Issue
        </Link>
      </div>

      <div
        style={{
          position: 'fixed',
          bottom: '40px',
          fontFamily: 'Geist Mono, monospace',
          fontSize: '12px',
          color: 'var(--text-tertiary)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        Error Code: ERR_PAGE_NOT_FOUND_404
      </div>
    </div>
  )
}
