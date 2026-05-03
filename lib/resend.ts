import { Resend } from 'resend'
import { ContactFormData } from './validations/contact'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactEmail(data: ContactFormData) {
  const { name, email, businessType, revenueRange, message, source } = data
  
  await resend.emails.send({
    from: 'The Paradox <noreply@theparadox.online>',
    to: ['rkaus@theparadox.online'],
    subject: `New inquiry from ${name} — ${businessType}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#6EE7F7">New Contact Form Submission</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px;font-weight:bold">Name</td><td>${name}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Email</td><td>${email}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Business</td><td>${businessType}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Revenue</td><td>${revenueRange || 'Not specified'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Source</td><td>${source || 'Not specified'}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;vertical-align:top">Message</td><td>${message}</td></tr>
        </table>
      </div>
    `,
    replyTo: email,
  })
}
