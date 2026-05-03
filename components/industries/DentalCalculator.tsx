"use client"
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function DentalCalculator() {
  const [appts, setAppts] = useState(30)
  const [avgValue, setAvgValue] = useState(150)
  const [noShowRate, setNoShowRate] = useState(20)
  const [afterHoursCalls, setAfterHoursCalls] = useState(40)

  const results = useMemo(() => {
    const workingDays = 250
    const noShowCostPerYear = appts * workingDays * (noShowRate / 100) * avgValue
    const callsPerDay = appts * (afterHoursCalls / 100)
    const callConversionRate = 0.35
    const afterHoursMissed = callsPerDay * workingDays * callConversionRate * avgValue
    const total = noShowCostPerYear + afterHoursMissed
    const systemCost = 997 * 12
    const netROI = total - systemCost
    return { noShowCostPerYear, afterHoursMissed, total, systemCost, netROI }
  }, [appts, avgValue, noShowRate, afterHoursCalls])

  const fmt = (n: number) => n >= 1000 ? `$${Math.round(n / 1000)}K` : `$${Math.round(n)}`

  const sliders = [
    { label: 'Daily appointments', value: appts, min: 5, max: 100, step: 1, set: setAppts, unit: '' },
    { label: 'Avg appointment value', value: avgValue, min: 75, max: 500, step: 25, set: setAvgValue, unit: '$' },
    { label: 'Current no-show rate', value: noShowRate, min: 5, max: 40, step: 1, set: setNoShowRate, unit: '%' },
    { label: 'After-hours calls missed', value: afterHoursCalls, min: 10, max: 80, step: 5, set: setAfterHoursCalls, unit: '%' },
  ]

  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-xl)',
        padding: '40px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '48px',
        alignItems: 'start',
      }}
      className="calc-grid"
    >
      {/* Inputs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Your Practice Numbers
        </h3>
        {sliders.map(({ label, value, min, max, step, set, unit }) => (
          <div key={label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{label}</label>
              <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {unit === '$' ? `$${value}` : `${value}${unit}`}
              </span>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => set(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: 'var(--cyan-200)',
                height: '4px',
                cursor: 'pointer',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)' }}>{unit === '$' ? `$${min}` : `${min}${unit}`}</span>
              <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '11px', color: 'var(--text-tertiary)' }}>{unit === '$' ? `$${max}` : `${max}${unit}`}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Results */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Your Annual Numbers
        </h3>

        {[
          { label: 'No-show cost per year', value: fmt(results.noShowCostPerYear), accent: 'var(--red)' },
          { label: 'After-hours missed revenue', value: fmt(results.afterHoursMissed), accent: 'var(--ember-400)' },
          { label: 'Total recoverable revenue', value: fmt(results.total), accent: 'var(--text-primary)', large: true },
          { label: 'DentalMind cost (Growth plan)', value: fmt(results.systemCost), accent: 'var(--text-tertiary)' },
        ].map(({ label, value, accent, large }) => (
          <div
            key={label}
            style={{
              background: large ? 'rgba(110,231,247,0.06)' : 'var(--bg-overlay)',
              border: large ? '1px solid var(--border-accent)' : '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)' }}>{label}</span>
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: large ? '24px' : '18px', fontWeight: 700, color: accent }}>{value}</span>
          </div>
        ))}

        <div
          style={{
            background: 'var(--gradient-cyan)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            textAlign: 'center',
          }}
        >
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', fontWeight: 700, color: 'rgba(7,7,15,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 4px' }}>NET ROI YEAR 1</p>
          <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '36px', fontWeight: 700, color: 'var(--text-inverse)', margin: 0 }}>{fmt(results.netROI)}</p>
        </div>

        <Link
          href="/contact"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            background: 'transparent', border: '1px solid var(--border-accent)',
            borderRadius: 'var(--radius-full)', padding: '14px',
            fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '15px',
            color: 'var(--cyan-200)', textDecoration: 'none',
            transition: 'background 200ms ease',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'rgba(110,231,247,0.08)' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
        >
          Book Audit to Confirm Your Numbers <ArrowRight size={15} />
        </Link>
      </div>

      <style jsx>{`
        @media (max-width: 640px) {
          .calc-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </div>
  )
}
