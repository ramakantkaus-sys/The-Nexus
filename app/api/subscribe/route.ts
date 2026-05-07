import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { sendWelcomeSequence, sendResourceDelivery } from '@/lib/emailSequences'

export const dynamic = 'force-dynamic'

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_key')

const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
  source: z.string().optional().default('blog_widget'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, source } = subscribeSchema.parse(body)

    // Send welcome email sequence
    await sendWelcomeSequence(email)

    // If source starts with 'resource:', also send the resource delivery:
    if (source?.startsWith('resource:')) {
      const resourceId = source.replace('resource:', '')
      // Map resourceId to actual download URLs (host PDFs in /public/downloads/)
      const RESOURCE_URLS: Record<string, string> = {
        'ai-audit-framework': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://theparadox.online'}/downloads/ai-audit-framework.pdf`,
        'roi-calculator': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://theparadox.online'}/downloads/roi-calculator.pdf`,
        'no-show-playbook': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://theparadox.online'}/downloads/no-show-playbook.pdf`,
        'sales-prompts': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://theparadox.online'}/downloads/sales-prompts.pdf`,
      }
      const resourceNames: Record<string, string> = {
        'ai-audit-framework': 'The AI Audit Framework',
        'roi-calculator': 'AI ROI Calculator Guide',
        'no-show-playbook': 'The No-Show Elimination Playbook',
        'sales-prompts': 'AI Prompts for Sales Teams',
      }
      if (RESOURCE_URLS[resourceId]) {
        await sendResourceDelivery(email, resourceNames[resourceId], RESOURCE_URLS[resourceId])
      }
    }

    // Notify yourself of new subscriber
    await resend.emails.send({
      from: 'The Paradox System <rkaus@theparadox.online>',
      to: 'rkaus@theparadox.online',
      subject: `New subscriber: ${email} (Source: ${source})`,
      html: `<p>New subscriber: <strong>${email}</strong></p><p>Source: ${source}</p>`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 })
    }
    console.error('Subscribe error:', error)
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}
