"use client"
import { useState } from 'react'
import { ExternalLink, Loader2 } from 'lucide-react'

export function ManageSubscriptionButton() {
  const [loading, setLoading] = useState(false)

  async function handlePortal() {
    setLoading(true)
    try {
      const res = await fetch('/api/customer-portal', { method: 'POST' })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Portal error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handlePortal}
      disabled={loading}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: '100%',
        padding: '12px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--bg-base)',
        border: '1px solid var(--border-default)',
        fontFamily: 'Satoshi, sans-serif',
        fontSize: '14px',
        fontWeight: 700,
        color: 'var(--text-primary)',
        cursor: loading ? 'not-allowed' : 'pointer',
        transition: 'all 200ms ease',
      }}
      onMouseEnter={(e) => {
        if (!loading) e.currentTarget.style.borderColor = 'var(--border-accent)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-default)'
      }}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : (
        <>
          Manage Billing <ExternalLink size={14} />
        </>
      )}
    </button>
  )
}
