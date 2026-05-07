import { NextRequest, NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validations/contact'
import { sendContactEmail, resend } from '@/lib/resend'

export const dynamic = 'force-dynamic'

// Basic rate limiting in memory (upgrade to Upstash for production)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const limit = rateLimitMap.get(ip)
  
  if (!limit || now > limit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 15 * 60 * 1000 })
    return true
  }
  
  if (limit.count >= 5) return false
  limit.count++
  return true
}

import { saveContactSubmission } from '@/lib/db'

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown'
  
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)
    
    await sendContactEmail(data)
    
    // Add user confirmation email
    await resend.emails.send({
      from: 'Ramakant at The Paradox <rkaus@theparadox.online>',
      to: data.email,
      subject: 'Got your message — The Paradox',
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; color: #F0F4FF; background: #07070F; padding: 40px; border-radius: 16px;">
          <h1 style="font-size: 24px; margin-bottom: 12px;">Got it.</h1>
          <p style="color: #8B91AA; line-height: 1.7;">
            I've received your message and I'll respond within 24 hours. 
            If it's urgent, reply to this email directly.
          </p>
          <p style="color: #8B91AA; margin-top: 24px;">— Ramakant Kaushik<br>theparadox.online</p>
        </div>
      `,
    })

    // Save to Supabase
    try {
      await saveContactSubmission({
        name: data.name,
        email: data.email,
        business_name: (data as any).business ?? null,
        industry: (data as any).industry ?? null,
        plan: (data as any).plan ?? null,
        message: (data as any).message ?? null,
        source: 'contact_form',
        status: 'new',
      })
    } catch (dbError) {
      console.error('DB save error:', dbError)
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
