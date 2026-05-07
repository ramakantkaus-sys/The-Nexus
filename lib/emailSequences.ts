import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const BASE_FROM = 'Ramakant @ The Paradox <rkaus@theparadox.online>'
const SITE = 'https://theparadox.online'

export async function sendWelcomeSequence(email: string, firstName?: string) {
  const name = firstName ?? 'there'

  // EMAIL 1 — Immediate: Welcome + Context
  await resend.emails.send({
    from: BASE_FROM,
    to: email,
    subject: "You're in — here's what The Paradox actually does",
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:40px 24px;background:#07070F;color:#F0F4FF;">
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">Hi ${name},</p>
        <p style="font-size:16px;line-height:1.8;font-weight:600;color:#F0F4FF;">Welcome to The Paradox newsletter.</p>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          Quick version of who I am and why this list exists:
          I'm Ramakant. I build AI systems for small and medium businesses —
          specifically the kind that handle the conversations your team
          shouldn't have to. Voice receptionists, lead re-engagement systems,
          multi-agent workflows. Deployed in 48 hours.
        </p>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          This newsletter is where I document what I'm building, what's
          working for clients, and what's genuinely new in AI automation
          (vs. what's just noise). No padding. No AI-generated content.
          Just the real stuff.
        </p>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          If you want to see what I've already built, here's the work:
        </p>
        <a href="${SITE}/projects" style="display:inline-block;margin:16px 0;padding:14px 28px;background:linear-gradient(135deg,#6EE7F7,#8B3FF7);color:#07070F;font-weight:700;font-size:15px;text-decoration:none;border-radius:999px;">
          See The Systems →
        </a>
        <p style="font-size:13px;line-height:1.7;color:#4A4F66;margin-top:32px;border-top:1px solid #1a1a2e;padding-top:20px;">
          You're receiving this because you subscribed at theparadox.online.
          <a href="{{{UNSUBSCRIBE_URL}}}" style="color:#4A4F66;">Unsubscribe</a>
        </p>
      </div>
    `,
  })
}

export async function sendResourceDelivery(
  email: string,
  resourceName: string,
  downloadUrl: string
) {
  await resend.emails.send({
    from: BASE_FROM,
    to: email,
    subject: `Your download: ${resourceName}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:40px 24px;background:#07070F;color:#F0F4FF;">
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">Here's your download:</p>
        <h2 style="font-size:24px;font-weight:700;color:#F0F4FF;margin-bottom:8px;">${resourceName}</h2>
        <a href="${downloadUrl}" style="display:inline-block;margin:20px 0;padding:14px 28px;background:linear-gradient(135deg,#6EE7F7,#22D3EE);color:#07070F;font-weight:700;font-size:15px;text-decoration:none;border-radius:999px;">
          Download Now →
        </a>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          If you have questions about anything in the guide, just reply to
          this email. I read every reply.
        </p>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          And if you want to see whether any of these frameworks apply
          to your business specifically, the free AI audit is 15 minutes
          and zero commitment:
        </p>
        <a href="${SITE}/contact" style="display:inline-block;margin:8px 0 24px;padding:12px 24px;border:1px solid rgba(110,231,247,0.3);color:#6EE7F7;font-weight:600;font-size:14px;text-decoration:none;border-radius:999px;">
          Book Free Audit
        </a>
        <p style="font-size:13px;line-height:1.7;color:#4A4F66;margin-top:32px;border-top:1px solid #1a1a2e;padding-top:20px;">
          <a href="{{{UNSUBSCRIBE_URL}}}" style="color:#4A4F66;">Unsubscribe</a>
        </p>
      </div>
    `,
  })
}

export async function sendProductConfirmation(
  email: string,
  productName: string,
  price: string,
  firstName?: string
) {
  const name = firstName ?? 'there'
  
  await resend.emails.send({
    from: BASE_FROM,
    to: email,
    subject: `Order Confirmed: ${productName}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:40px 24px;background:#07070F;color:#F0F4FF;">
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">Hi ${name},</p>
        <h2 style="font-size:24px;font-weight:700;color:#F0F4FF;margin-bottom:8px;">Order Confirmed</h2>
        <p style="font-size:16px;line-height:1.8;color:#F0F4FF;">
          Thank you for purchasing <strong>${productName}</strong>.
        </p>
        <div style="background:rgba(110,231,247,0.05);border:1px solid rgba(110,231,247,0.1);border-radius:12px;padding:24px;margin:24px 0;">
          <p style="font-size:14px;color:#8B91AA;margin:0 0 4px;">PRODUCT</p>
          <p style="font-size:18px;color:#F0F4FF;font-weight:700;margin:0 0 16px;">${productName}</p>
          <p style="font-size:14px;color:#8B91AA;margin:0 0 4px;">AMOUNT PAID</p>
          <p style="font-size:18px;color:#F0F4FF;font-weight:700;margin:0;">${price}</p>
        </div>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          <strong>What happens next?</strong><br>
          Our agents are now analyzing your psychological architecture. Since PSYCHE OS is currently in beta, 
          your report will be delivered to this email address manually within <strong>2 hours</strong>.
        </p>
        <p style="font-size:15px;line-height:1.8;color:#8B91AA;">
          If you have any questions, just reply to this email.
        </p>
        <p style="font-size:13px;line-height:1.7;color:#4A4F66;margin-top:32px;border-top:1px solid #1a1a2e;padding-top:20px;">
          The Paradox · rkaus@theparadox.online
        </p>
      </div>
    `,
  })
}

export async function sendAdminPaymentNotification(
  productName: string,
  price: string,
  customerEmail: string,
  clerkUserId?: string
) {
  await resend.emails.send({
    from: 'The Paradox Payments <payments@theparadox.online>',
    to: 'rkaus@theparadox.online',
    subject: `💰 New Sale: ${productName} (${price})`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:40px 24px;background:#07070F;color:#F0F4FF;">
        <h2 style="font-size:24px;font-weight:700;color:#F0F4FF;margin-bottom:8px;">New Sale!</h2>
        <table style="width:100%;border-collapse:collapse;margin-top:24px;">
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#8B91AA;font-size:14px;">Product</td>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#F0F4FF;font-weight:700;">${productName}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#8B91AA;font-size:14px;">Price</td>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#F0F4FF;font-weight:700;">${price}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#8B91AA;font-size:14px;">Customer</td>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#F0F4FF;">${customerEmail}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#8B91AA;font-size:14px;">Clerk ID</td>
            <td style="padding:12px 0;border-bottom:1px solid #1a1a2e;color:#8B91AA;font-size:12px;">${clerkUserId ?? 'N/A'}</td>
          </tr>
        </table>
        <p style="font-size:14px;color:#8B91AA;margin-top:32px;">
          Go to Dodo Payments dashboard to view details.
        </p>
      </div>
    `,
  })
}

