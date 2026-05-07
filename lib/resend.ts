import { Resend } from 'resend'
import type { ContactFormData } from './validations'

export const resend = new Resend(process.env.RESEND_API_KEY || 'dummy_key')

export async function sendContactEmail(data: ContactFormData) {
  const businessLabels: Record<string, string> = {
    dental: 'Dental Practice',
    restaurant: 'Restaurant / Hospitality',
    'real-estate': 'Real Estate',
    agency: 'Marketing Agency',
    other: 'Other Business',
  }

  const revenueLabels: Record<string, string> = {
    '<50k': 'Under $50K/mo',
    '50k-200k': '$50K–$200K/mo',
    '200k-1m': '$200K–$1M/mo',
    '1m+': '$1M+/mo',
    '': 'Not specified',
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="margin:0;padding:0;background:#07070F;font-family:sans-serif;">
      <div style="max-width:600px;margin:0 auto;padding:40px 32px;">
        <div style="border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:24px;margin-bottom:24px;">
          <h1 style="font-size:22px;font-weight:700;color:#F0F4FF;margin:0;">New Audit Request</h1>
          <p style="font-size:13px;color:#4A4F66;margin:4px 0 0;">via theparadox.online/contact</p>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          ${[
            ['Name', data.name],
            ['Email', data.email],
            ['Business Type', businessLabels[data.businessType] || data.businessType],
            ['Monthly Revenue', revenueLabels[data.revenueRange || '']],
            ['How They Found Us', data.source || 'Not specified'],
          ].map(([label, value]) => `
            <tr>
              <td style="padding:10px 0;vertical-align:top;font-size:12px;color:#4A4F66;text-transform:uppercase;letter-spacing:0.08em;font-weight:700;width:140px;">${label}</td>
              <td style="padding:10px 0;font-size:15px;color:#F0F4FF;">${value}</td>
            </tr>
          `).join('')}
        </table>
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:8px;padding:20px;margin:24px 0;">
          <p style="font-size:12px;color:#4A4F66;text-transform:uppercase;letter-spacing:0.08em;font-weight:700;margin:0 0 10px;">THEIR PROBLEM</p>
          <p style="font-size:15px;color:#8B91AA;line-height:1.7;margin:0;">${data.message.replace(/\n/g, '<br>')}</p>
        </div>
        <a href="mailto:${data.email}" style="display:inline-block;background:linear-gradient(135deg,#6EE7F7,#22D3EE);color:#07070F;font-weight:700;font-size:15px;padding:12px 24px;border-radius:999px;text-decoration:none;">Reply to ${data.name.split(' ')[0]}</a>
      </div>
    </body>
    </html>
  `

  return resend.emails.send({
    from: 'The Paradox Contact <rkaus@theparadox.online>',
    to: 'rkaus@theparadox.online',
    replyTo: data.email,
    subject: `New Audit Request: ${data.name} (${businessLabels[data.businessType] || data.businessType})`,
    html,
  })
}
