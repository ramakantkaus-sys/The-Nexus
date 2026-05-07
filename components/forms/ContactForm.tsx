"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { analytics } from '@/lib/analytics'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from '@/lib/validations/contact'
import { CheckCircle, AlertCircle, Send, Loader2 } from 'lucide-react'
import { Toast } from '@/components/ui/Toast'

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg-overlay)',
  border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-md)',
  padding: '14px 16px',
  fontFamily: 'Satoshi, sans-serif',
  fontSize: '15px',
  color: 'var(--text-primary)',
  outline: 'none',
  transition: 'border-color 200ms ease, box-shadow 200ms ease',
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'Satoshi, sans-serif',
  fontSize: '13px',
  fontWeight: 700,
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '6px',
  display: 'block',
}

export function ContactForm() {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error'; visible: boolean }>({
    message: '',
    type: 'success',
    visible: false,
  })

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading')
    analytics.formStart('contact')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed to send')
      setStatus('success')
      analytics.formSubmit('contact')
      reset()
      router.push('/thank-you/contact')
    } catch (err) {
      setStatus('error')
      analytics.formError('contact', err instanceof Error ? err.message : 'Unknown error')
      setToast({ message: 'Something went wrong. Please email me directly at rkaus@theparadox.online', type: 'error', visible: true })
    }
  }

  const fieldStyle = (hasError: boolean): React.CSSProperties => ({
    ...inputStyle,
    borderColor: hasError ? 'var(--red)' : 'var(--border-default)',
  })

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div>
          <label htmlFor="name" style={labelStyle}>Your Name *</label>
          <input
            {...register('name')}
            id="name"
            type="text"
            placeholder="Jane Smith"
            style={fieldStyle(!!errors.name)}
          />
          {errors.name && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '4px' }}>{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" style={labelStyle}>Email Address *</label>
          <input {...register('email')} id="email" type="email" placeholder="jane@practice.com" style={fieldStyle(!!errors.email)} />
          {errors.email && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '4px' }}>{errors.email.message}</p>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label htmlFor="businessType" style={labelStyle}>Business Type *</label>
            <select {...register('businessType')} id="businessType" style={{ ...fieldStyle(!!errors.businessType), cursor: 'pointer' }}>
              <option value="">Select...</option>
              <option value="dental">Dental Practice</option>
              <option value="restaurant">Restaurant / Hospitality</option>
              <option value="real-estate">Real Estate</option>
              <option value="agency">Marketing Agency</option>
              <option value="other">Other Business</option>
            </select>
            {errors.businessType && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '4px' }}>{errors.businessType.message}</p>}
          </div>
          <div>
            <label htmlFor="revenueRange" style={labelStyle}>Monthly Revenue</label>
            <select {...register('revenueRange')} id="revenueRange" style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">Prefer not to say</option>
              <option value="<50k">Under $50K</option>
              <option value="50k-200k">$50K – $200K</option>
              <option value="200k-1m">$200K – $1M</option>
              <option value="1m+">$1M+</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" style={labelStyle}>What's your biggest problem? *</label>
          <textarea
            {...register('message')}
            id="message"
            rows={5}
            placeholder="E.g., We get calls after hours that go to voicemail and prospects don't call back. Our no-show rate is around 25%. We're losing leads from our website because no one follows up quickly..."
            style={{ ...fieldStyle(!!errors.message), resize: 'vertical', fontFamily: 'Satoshi, sans-serif' }}
          />
          {errors.message && <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--red)', marginTop: '4px' }}>{errors.message.message}</p>}
        </div>

        <div>
          <label htmlFor="source" style={labelStyle}>How did you find us?</label>
          <select {...register('source')} id="source" style={{ ...inputStyle, cursor: 'pointer' }}>
            <option value="">Select...</option>
            <option value="google">Google</option>
            <option value="linkedin">LinkedIn</option>
            <option value="referral">Referral</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          style={{
            background: status === 'loading' ? 'var(--border-strong)' : 'var(--gradient-cyan)',
            color: 'var(--text-inverse)',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: 700,
            fontSize: '16px',
            padding: '16px 32px',
            borderRadius: 'var(--radius-full)',
            border: 'none',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer',
            transition: 'transform 200ms ease, opacity 200ms ease',
            opacity: status === 'loading' ? 0.7 : 1,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send size={18} />
            </>
          )}
        </button>

        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', textAlign: 'center' }}>
          No commitment. Usually responds within 24 hours.
        </p>
      </form>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </>
  )
}
