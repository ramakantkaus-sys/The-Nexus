"use client"
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'

const NeuralMesh = dynamic(
  () => import('@/components/three/NeuralMesh').then(m => m.NeuralMesh),
  { 
    ssr: false,
    loading: () => <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(139,63,247,0.05) 0%, transparent 70%)' }} />
  }
)

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.0, 0.0, 0.2, 1], delay }
  })
}

export function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--gradient-hero-bg)',
        paddingTop: '64px', // navbar height
      }}
    >
      {/* Ambient orbs */}
      <div className="orb orb-violet" style={{ width: 600, height: 600, top: -200, left: -100 }} />
      <div className="orb orb-cyan" style={{ width: 500, height: 500, top: '20%', right: -150, animationDelay: '-4s' }} />

      {/* Neural mesh canvas — right side, desktop only */}
      <div
        className="hidden lg:block"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '55%',
          zIndex: 1,
        }}
      >
        <NeuralMesh />
      </div>

      {/* Content */}
      <div className="container hero-grid" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ maxWidth: '640px' }}>

          {/* Eyebrow */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="section-label"
            style={{ marginBottom: '28px' }}
          >
            AI SYSTEMS ARCHITECT
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.4}
            style={{
              fontFamily: 'Clash Display, sans-serif',
              fontSize: 'clamp(48px, 7vw, 88px)',
              fontWeight: 700,
              lineHeight: 1.0,
              letterSpacing: '-0.03em',
              marginBottom: '24px',
            }}
          >
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>
              AI That Works.
            </span>
            <span
              className="gradient-text"
              style={{ display: 'block' }}
            >
              While You Don't.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.6}
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: 'clamp(16px, 2vw, 20px)',
              fontWeight: 400,
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              maxWidth: '520px',
              marginBottom: '40px',
            }}
          >
            I build AI systems that handle every conversation, every booking, 
            every follow-up — without a human in the loop. For businesses that 
            are tired of losing revenue to things that should have been 
            automated yesterday.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.8}
            className="hero-cta-row"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginBottom: '40px' }}
          >
            <Link
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--gradient-cyan)',
                color: 'var(--text-inverse)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
                padding: '16px 32px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-cyan)',
                transition: 'transform 200ms ease, box-shadow 200ms ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'scale(1.03)'
                el.style.boxShadow = '0 0 40px rgba(110,231,247,0.4), 0 0 80px rgba(110,231,247,0.15)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'scale(1)'
                el.style.boxShadow = 'var(--shadow-cyan)'
              }}
            >
              Book Free AI Audit <ArrowRight size={16} />
            </Link>

            <Link
              href="/projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                padding: '15px 31px',
                borderRadius: 'var(--radius-full)',
                textDecoration: 'none',
                transition: 'border-color 200ms ease, background 200ms ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-accent)'
                el.style.background = 'var(--bg-elevated)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-strong)'
                el.style.background = 'transparent'
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  background: 'var(--bg-overlay)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={10} fill="var(--cyan-200)" color="var(--cyan-200)" />
              </span>
              Watch 2-Min Demo
            </Link>
          </motion.div>

          {/* Trust row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1.0}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '14px',
                color: 'var(--text-tertiary)',
              }}
            >
              Building for teams in
            </span>
            {['🇺🇸 US', '🇬🇧 UK', '🇦🇺 AU', '🇨🇦 CA'].map((flag) => (
              <span
                key={flag}
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '13px',
                  color: 'var(--text-tertiary)',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  padding: '2px 10px',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                {flag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
