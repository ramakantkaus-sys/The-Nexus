"use client"
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { useRef } from 'react'
import { useScrollAnimationChildren } from '@/hooks/useScrollAnimation'

const METRICS = [
  { target: 35, suffix: '%', label: 'Average No-Show Reduction', color: 'var(--cyan-200)' },
  { target: 60, prefix: '< ', suffix: 's', label: 'First AI Response Time', color: 'var(--green)' },
  { target: 100, suffix: '%', label: 'Call Answer Rate (AI)', color: 'var(--violet-400)' },
  { target: 48, suffix: 'hrs', label: 'Average Deployment Time', color: 'var(--ember-400)' },
  { target: 6, suffix: '×', label: 'Lead Response Rate Lift', color: 'var(--cyan-200)' },
]

export function MetricsSection() {
  const containerRef = useRef<HTMLDivElement>(null!)
  useScrollAnimationChildren(containerRef)

  return (
    <section
      style={{
        background: 'var(--bg-elevated)',
        padding: '80px 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        overflow: 'hidden',
      }}
    >
      <div className="container" ref={containerRef}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }} className="animate-on-scroll">
          <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Numbers Don't Lie
          </h2>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-tertiary)', marginTop: '8px' }}>
            Across AI systems built and deployed
          </p>
        </div>

        <div
          className="stagger stats-row"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '40px',
          }}
        >
          {METRICS.map(({ target, suffix, prefix, label, color }, i) => (
            <div
              key={label}
              className="animate-on-scroll"
              style={{
                textAlign: 'center',
                position: 'relative',
                padding: '0 20px',
              }}
            >
              {/* Separator */}
              {i > 0 && (
                <div
                  className="hidden md:block"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    height: '48px',
                    width: '1px',
                    background: 'var(--border-default)',
                  }}
                />
              )}
              
              <AnimatedCounter
                target={target}
                suffix={suffix}
                prefix={prefix}
                duration={1800}
                style={{
                  fontFamily: 'Geist Mono, monospace',
                  fontSize: 'clamp(40px, 5vw, 64px)',
                  fontWeight: 700,
                  color: color,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  marginBottom: '12px',
                  display: 'block',
                }}
              />
              <p style={{
                fontFamily: 'Satoshi, sans-serif',
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
              }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
