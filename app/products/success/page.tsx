'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function SuccessPage() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        return prev + (100 / (45 * 10)) // 45 seconds total
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <main style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: '64px'
    }}>
      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
        {/* ANIMATED SUCCESS ICON */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          style={{
            width: '64px',
            height: '64px',
            background: 'rgba(16,185,129,0.1)',
            border: '2px solid var(--green)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto'
          }}
        >
          <Check size={28} color="var(--green)" />
        </motion.div>

        <h1 style={{
          fontFamily: 'var(--font-clash)',
          fontSize: '52px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginTop: '24px',
          lineHeight: 1.1
        }}>
          You're in.
        </h1>

        <p style={{
          fontFamily: 'Satoshi, sans-serif',
          fontSize: '18px',
          color: 'var(--text-secondary)',
          marginTop: '12px'
        }}>
          PSYCHE OS is being initialized. Your report is generating.
        </p>

        {/* WHAT HAPPENS NEXT */}
        <div style={{ maxWidth: '400px', margin: '40px auto 0', textAlign: 'left' }}>
          {[
            { icon: '🧠', text: '26 agents are analyzing your psychological architecture' },
            { icon: '📄', text: 'Your structured report is being compiled' },
            { icon: '📧', text: 'Delivery to your email within 60 seconds' }
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', gap: '16px', marginBottom: '16px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '18px' }}>{step.icon}</span>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)' }}>{step.text}</span>
            </div>
          ))}
        </div>

        {/* PROCESSING ANIMATION */}
        <div style={{ marginTop: '32px' }}>
          <div style={{
            background: 'var(--bg-elevated)',
            height: '4px',
            width: '100%',
            maxWidth: '320px',
            margin: '0 auto',
            borderRadius: '2px',
            overflow: 'hidden'
          }}>
            <motion.div
              style={{
                background: 'var(--gradient-cyan)',
                height: '100%',
                width: `${progress}%`
              }}
            />
          </div>
          <p style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '12px' }}>
            Estimated time: &lt; 60 seconds
          </p>
        </div>

        {/* NOTE CARD */}
        <div style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '24px',
          marginTop: '40px',
          textAlign: 'left'
        }}>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
            PSYCHE OS is in beta. Your report will be delivered manually within 2 hours while the automated delivery pipeline is being finalized. If you don't receive it within that time, email <a href="mailto:rkaus@theparadox.online" style={{ color: 'var(--cyan-200)', textDecoration: 'none' }}>rkaus@theparadox.online</a> with your order confirmation.
          </p>
        </div>

        {/* TWO LINKS */}
        <div style={{ marginTop: '32px', display: 'flex', gap: '24px', justifyContent: 'center' }}>
          <Link href="/products" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', textDecoration: 'none' }}>
            ← Back to Products
          </Link>
          <a href="mailto:rkaus@theparadox.online" style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--cyan-200)', textDecoration: 'none' }}>
            Contact Support
          </a>
        </div>
      </div>
    </main>
  )
}
