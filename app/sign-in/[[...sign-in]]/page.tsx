import { SignIn } from '@clerk/nextjs'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign In | The Paradox',
  robots: { index: false, follow: false },
}

export default function SignInPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      paddingTop: '104px',
      backgroundImage: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(110,231,247,0.06) 0%, transparent 70%)',
    }}>
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div
          className="section-label"
          style={{ justifyContent: 'center', marginBottom: '12px' }}
        >
          CLIENT ACCESS
        </div>
        <h1 style={{
          fontFamily: 'Clash Display, sans-serif',
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 700,
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
        }}>
          Welcome back.
        </h1>
      </div>
      <SignIn />
    </div>
  )
}
