import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const { email, product } = await req.json() as { email: string; product?: string }

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // Send notification to you
    await resend.emails.send({
      from: 'The Paradox <noreply@theparadox.online>',
      to: 'rkaus@theparadox.online',
      subject: `New Waitlist Signup — ${product ?? 'Products Page'}`,
      html: `
        <p>New waitlist signup:</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Product interest:</strong> ${product ?? 'General products waitlist'}</p>
        <p><strong>Time:</strong> ${new Date().toISOString()}</p>
      `,
    })

    // Send confirmation to user
    await resend.emails.send({
      from: 'Ramakant at The Paradox <rkaus@theparadox.online>',
      to: email,
      subject: "You're on the list.",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; color: #F0F4FF; background: #07070F; padding: 40px; border-radius: 16px;">
          <h1 style="font-size: 28px; margin-bottom: 16px;">You're in.</h1>
          <p style="color: #8B91AA; line-height: 1.7;">
            I'll personally reach out when access opens. No spam. No newsletters. 
            Just a direct message from me when what you signed up for is ready.
          </p>
          <p style="color: #8B91AA; margin-top: 24px;">— Ramakant<br>The Paradox</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Waitlist error:', error)
    return NextResponse.json({ error: 'Failed to join waitlist' }, { status: 500 })
  }
}
