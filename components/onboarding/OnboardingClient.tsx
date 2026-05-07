"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, ArrowLeft, CheckCircle, Building2,
         BarChart3, Users, MessageSquare, Loader2 } from 'lucide-react'

interface OnboardingClientProps {
  userId: string
  existingProfile: any
}

const STEPS = [
  { id: 1, title: 'Your Business', icon: Building2 },
  { id: 2, title: 'Your Numbers', icon: BarChart3 },
  { id: 3, title: 'Your Challenge', icon: MessageSquare },
]

const INDUSTRIES = [
  { value: 'dental', label: 'Dental Practice', emoji: '🦷' },
  { value: 'real_estate', label: 'Real Estate', emoji: '🏠' },
  { value: 'restaurant', label: 'Restaurant / Hospitality', emoji: '🍽️' },
  { value: 'agency', label: 'Digital Agency', emoji: '📊' },
  { value: 'other', label: 'Other Business', emoji: '💼' },
]

const REVENUE_RANGES = [
  '$0 – $10k/mo',
  '$10k – $50k/mo',
  '$50k – $100k/mo',
  '$100k – $250k/mo',
  '$250k+/mo',
  'Prefer not to say',
]

const TEAM_SIZES = ['Just me', '2–5 people', '6–20 people', '21–50 people', '50+ people']

const COUNTRIES = ['United States', 'United Kingdom', 'Australia', 'Canada', 'India', 'Other']

export function OnboardingClient({ userId, existingProfile }: OnboardingClientProps) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    business_name: existingProfile?.business_name ?? '',
    industry: existingProfile?.industry ?? '',
    role: existingProfile?.role ?? '',
    country: existingProfile?.country ?? '',
    monthly_revenue: existingProfile?.monthly_revenue ?? '',
    team_size: existingProfile?.team_size ?? '',
    biggest_challenge: existingProfile?.biggest_challenge ?? '',
  })

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleFinish() {
    setSaving(true)
    setError(null)
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Save failed')
      router.push('/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: '560px' }}>

        {/* Progress */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            {STEPS.map(({ id, title, icon: Icon }) => (
              <div key={id} style={{ flex: 1 }}>
                <div style={{
                  height: '3px',
                  borderRadius: 'var(--radius-full)',
                  background: id <= step
                    ? 'var(--gradient-cyan)'
                    : 'var(--border-default)',
                  marginBottom: '8px',
                  transition: 'background 300ms ease',
                }} />
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: id <= step ? 1 : 0.4,
                  transition: 'opacity 300ms ease',
                }}>
                  <Icon size={13} color={id <= step ? 'var(--cyan-200)' : 'var(--text-tertiary)'} />
                  <span style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: id <= step ? 'var(--text-primary)' : 'var(--text-tertiary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}>{title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
        }}>

          {/* ── STEP 1 ── */}
          {step === 1 && (
            <>
              <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                Tell me about your business.
              </h1>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                This helps me set up your account correctly and personalise the dashboard.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <FormField label="Business name">
                  <input
                    type="text"
                    placeholder="Your Business Name"
                    value={form.business_name}
                    onChange={(e) => update('business_name', e.target.value)}
                    style={inputStyle}
                  />
                </FormField>

                <FormField label="Your role">
                  <input
                    type="text"
                    placeholder="Owner, Practice Manager, MD…"
                    value={form.role}
                    onChange={(e) => update('role', e.target.value)}
                    style={inputStyle}
                  />
                </FormField>

                <FormField label="Industry">
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px' }}>
                    {INDUSTRIES.map(({ value, label, emoji }) => (
                      <button key={value} onClick={() => update('industry', value)} style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        border: form.industry === value
                          ? '1px solid var(--cyan-200)'
                          : '1px solid var(--border-default)',
                        background: form.industry === value
                          ? 'rgba(110,231,247,0.08)'
                          : 'var(--bg-base)',
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '13px',
                        color: form.industry === value ? 'var(--cyan-200)' : 'var(--text-secondary)',
                        fontWeight: form.industry === value ? 700 : 400,
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}>
                        <span>{emoji}</span> {label}
                      </button>
                    ))}
                  </div>
                </FormField>

                <FormField label="Country">
                  <select
                    value={form.country}
                    onChange={(e) => update('country', e.target.value)}
                    style={{ ...inputStyle, appearance: 'none' as any }}
                  >
                    <option value="">Select country…</option>
                    {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </FormField>
              </div>
            </>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <>
              <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                A few numbers.
              </h1>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                These help calibrate what AI will realistically move for you. Completely private.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <FormField label="Approximate monthly revenue">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {REVENUE_RANGES.map(r => (
                      <button key={r} onClick={() => update('monthly_revenue', r)} style={{
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-md)',
                        border: form.monthly_revenue === r
                          ? '1px solid var(--cyan-200)'
                          : '1px solid var(--border-default)',
                        background: form.monthly_revenue === r
                          ? 'rgba(110,231,247,0.08)'
                          : 'transparent',
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '14px',
                        color: form.monthly_revenue === r ? 'var(--cyan-200)' : 'var(--text-secondary)',
                        fontWeight: form.monthly_revenue === r ? 700 : 400,
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                        textAlign: 'left',
                      }}>
                        {r}
                      </button>
                    ))}
                  </div>
                </FormField>

                <FormField label="Team size">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {TEAM_SIZES.map(t => (
                      <button key={t} onClick={() => update('team_size', t)} style={{
                        padding: '10px 16px',
                        borderRadius: 'var(--radius-full)',
                        border: form.team_size === t
                          ? '1px solid var(--cyan-200)'
                          : '1px solid var(--border-default)',
                        background: form.team_size === t
                          ? 'rgba(110,231,247,0.08)'
                          : 'transparent',
                        fontFamily: 'Satoshi, sans-serif',
                        fontSize: '13px',
                        color: form.team_size === t ? 'var(--cyan-200)' : 'var(--text-secondary)',
                        fontWeight: form.team_size === t ? 700 : 400,
                        cursor: 'pointer',
                        transition: 'all 200ms ease',
                      }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </FormField>
              </div>
            </>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && (
            <>
              <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '28px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px' }}>
                What's your biggest pain point?
              </h1>
              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
                One or two sentences. This goes directly to Ramakant and helps configure your system faster.
              </p>

              <textarea
                placeholder="e.g. We miss calls after 6pm and lose about 3 bookings a day to competitors…"
                value={form.biggest_challenge}
                onChange={(e) => update('biggest_challenge', e.target.value)}
                rows={6}
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                  lineHeight: 1.7,
                }}
              />

              <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '12px', color: 'var(--text-tertiary)', marginTop: '8px' }}>
                Optional — you can always update this later. Skip if you prefer.
              </p>
            </>
          )}

          {/* Error */}
          {error && (
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '16px' }}>
              {error}
            </p>
          )}

          {/* Nav buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '32px', justifyContent: 'space-between' }}>
            {step > 1 ? (
              <button onClick={() => setStep(s => s - 1)} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 20px', borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-default)',
                background: 'transparent',
                fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 600,
                color: 'var(--text-secondary)', cursor: 'pointer',
              }}>
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={step === 1 && !form.business_name}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 24px', borderRadius: 'var(--radius-full)',
                  background: 'var(--gradient-cyan)', border: 'none',
                  fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700,
                  color: 'var(--text-inverse)', cursor: 'pointer',
                  opacity: (step === 1 && !form.business_name) ? 0.5 : 1,
                }}
              >
                Continue <ArrowRight size={14} />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                disabled={saving}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 24px', borderRadius: 'var(--radius-full)',
                  background: 'var(--gradient-primary)', border: 'none',
                  fontFamily: 'Satoshi, sans-serif', fontSize: '14px', fontWeight: 700,
                  color: 'var(--text-inverse)', cursor: saving ? 'not-allowed' : 'pointer',
                  opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? (
                  <><Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} /> Setting up…</>
                ) : (
                  <><CheckCircle size={14} /> Go to Dashboard</>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Skip link */}
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={handleFinish} style={{
            fontFamily: 'Satoshi, sans-serif', fontSize: '13px',
            color: 'var(--text-tertiary)', background: 'none', border: 'none',
            cursor: 'pointer', textDecoration: 'underline',
          }}>
            Skip for now — fill this in later
          </button>
        </p>

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  )
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{
        fontFamily: 'Satoshi, sans-serif', fontSize: '13px', fontWeight: 700,
        color: 'var(--text-primary)', textTransform: 'uppercase',
        letterSpacing: '0.06em', display: 'block', marginBottom: '10px',
      }}>
        {label}
      </label>
      {children}
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  fontFamily: 'Satoshi, sans-serif',
  fontSize: '15px',
  color: 'var(--text-primary)',
  background: 'var(--bg-base)',
  border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-md)',
  padding: '12px 16px',
  outline: 'none',
  transition: 'border-color 200ms ease',
  boxSizing: 'border-box',
}
