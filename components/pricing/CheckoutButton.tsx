"use client"
import { useState } from 'react'
import { ArrowRight, Loader2, Lock } from 'lucide-react'

interface CheckoutButtonProps {
  plan: 'starter' | 'growth'
  billing: 'monthly' | 'annual'
  label?: string
  popular?: boolean
  accent?: string
  style?: React.CSSProperties
}

export function CheckoutButton({
  plan,
  billing,
  label = 'Start With Free Audit',
  popular = false,
  accent = 'var(--cyan-200)',
  style = {},
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, billing }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Checkout failed. Please try again.')
        return
      }

      if (data.checkout_url) {
        window.location.href = data.checkout_url
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ width: '100%' }}>
      <button
        onClick={handleClick}
        disabled={loading}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          width: '100%',
          padding: '14px 24px',
          borderRadius: 'var(--radius-full)',
          fontFamily: 'Satoshi, sans-serif',
          fontWeight: 700,
          fontSize: '15px',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1,
          transition: 'all 200ms ease',
          border: popular ? 'none' : `1px solid ${accent}60`,
          background: popular ? 'var(--gradient-cyan)' : 'transparent',
          color: popular ? 'var(--text-inverse)' : accent,
          outline: 'none',
          ...style,
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.currentTarget.style.transform = 'translateY(-2px)'
            if (popular) e.currentTarget.style.boxShadow = 'var(--shadow-cyan)'
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Redirecting...
          </>
        ) : (
          <>
            {label}
            {popular && <ArrowRight size={15} />}
          </>
        )}
      </button>

      {/* Trust micro-copy */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        marginTop: '10px',
      }}>
        <Lock size={11} color="var(--text-tertiary)" />
        <span style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '12px',
          color: 'var(--text-tertiary)',
        }}>
          Secured by Dodo Payments · Taxes handled globally
        </span>
      </div>

      {error && (
        <p style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '13px',
          color: 'var(--ember-400)',
          textAlign: 'center',
          marginTop: '8px',
        }}>
          {error}
        </p>
      )}
    </div>
  )
}
