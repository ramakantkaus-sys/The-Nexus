"use client"
import { useState, useEffect } from 'react'
import { CheckCircle, AlertCircle, X } from 'lucide-react'

interface ToastProps {
  message: string
  type: 'success' | 'error'
  isVisible: boolean
  onClose: () => void
}

export function Toast({ message, type, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  if (!isVisible) return null

  const accent = type === 'success' ? 'var(--green)' : 'var(--red)'
  const icon = type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '32px',
        right: '32px',
        zIndex: 1000,
        background: 'var(--bg-elevated)',
        border: `1px solid ${accent}40`,
        borderRadius: 'var(--radius-lg)',
        padding: '16px 20px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        minWidth: '300px',
        animation: 'slideIn 300ms ease-out',
      }}
    >
      <div style={{ color: accent }}>{icon}</div>
      <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)', margin: 0, flex: 1 }}>
        {message}
      </p>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: '4px' }}
      >
        <X size={16} />
      </button>

      <style jsx>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
