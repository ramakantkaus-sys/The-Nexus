import React from 'react'
import type { Metadata } from 'next'
import { Lock, Eye, Share2, UserCheck, Globe } from 'lucide-react'
import { 
  LegalPageLayout, 
  SectionHeader, 
  Body, 
  P, 
  Strong, 
  EmailLink, 
  InfoTable, 
  BulletList, 
  Mono, 
  ContactCard 
} from '@/components/legal/LegalComponents'

export const metadata: Metadata = {
  title: 'Privacy Policy | The Paradox',
  description: 'How The Paradox collects, uses, and protects your data. Written in plain English — no legal misdirection.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'June 2025'
const EFFECTIVE_DATE = 'June 1, 2025'

const SECTIONS = [
  'Who We Are', 'What We Collect', 'How We Use It',
  'Third-Party Services', 'Cookies', 'Your Rights',
  'Data Retention', 'Security', 'Changes', 'Contact',
]

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="What data we collect, why we collect it, and exactly what we do with it. No dark patterns. No data selling. Ever."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    >
      {/* ── Who We Are ── */}
      <section id="who-we-are" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Globe} color="var(--cyan-200)" bg="rgba(110,231,247,0.1)" border="var(--border-accent)" title="Who We Are" />
        <Body>
          <P>The Paradox is an AI systems agency operated by Ramakant Kaushik, a sole proprietor based in India. The website at <Strong>theparadox.online</Strong> is the primary digital presence for this business.</P>
          <P>This Privacy Policy applies to all visitors, leads, and clients who interact with theparadox.online, its forms, its blog, and any communication channels linked from the website.</P>
          <P>For questions or data-related requests, contact: <EmailLink /></P>
        </Body>
      </section>

      {/* ── What We Collect ── */}
      <section id="what-we-collect" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Eye} color="var(--cyan-200)" bg="rgba(110,231,247,0.1)" border="var(--border-accent)" title="What We Collect" />
        <Body>
          <P>We collect only what is necessary to communicate with you and deliver our services. Here is a precise breakdown:</P>
        </Body>
        <InfoTable rows={[
          ['Contact form submissions', 'Name, email address, business name, project description', 'Required to respond to your inquiry'],
          ['Newsletter subscriptions', 'Email address only', 'Required to send the newsletter'],
          ['Payment processing', 'Name, email, billing address, card details (processed by Stripe — we never see or store raw card data)', 'Required to process your payment'],
          ['Analytics data', 'Page views, session duration, device type, approximate location (country/region), referral source — all anonymized', 'Used to understand site performance'],
          ['Live chat', 'Any information you share in the chat widget (Crisp)', 'Used to support you in real-time'],
          ['Cookies', 'Session identifiers, preference flags, analytics identifiers — see Cookies section', 'See Cookies section'],
        ]} />
        <Body>
          <P>We do <Strong>not</Strong> collect: passport or government ID, health or medical information, social security numbers, or any special category personal data unless you explicitly send it in a message (in which case we ask you to avoid doing so).</P>
        </Body>
      </section>

      {/* ── How We Use It ── */}
      <section id="how-we-use-it" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Lock} color="var(--violet-400)" bg="rgba(139,63,247,0.1)" border="rgba(139,63,247,0.2)" title="How We Use It" />
        <Body>
          <P>Your data is used exclusively for the following purposes:</P>
        </Body>
        <BulletList items={[
          'Responding to contact form submissions and qualifying leads',
          'Scheduling and conducting free AI audit calls',
          'Sending service-related communications (project updates, invoices, deployment confirmations)',
          'Sending the newsletter to subscribers who explicitly opted in',
          'Processing payments via Stripe',
          'Improving website performance through anonymized analytics',
          'Providing real-time support via live chat',
        ]} color="var(--violet-400)" />
        <Body>
          <P>We do <Strong>not</Strong> sell, rent, or trade your personal data to any third party. We do not use your data for advertising or behavioral profiling. We do not send unsolicited marketing emails — all non-transactional emails require your explicit opt-in.</P>
        </Body>
      </section>

      {/* ── Third-Party Services ── */}
      <section id="third-party-services" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Share2} color="var(--ember-400)" bg="rgba(255,140,59,0.1)" border="rgba(255,140,59,0.2)" title="Third-Party Services" />
        <Body>
          <P>We use a small number of carefully selected third-party services. Here is exactly who receives your data and why:</P>
        </Body>
        <InfoTable rows={[
          ['Resend (resend.com)', 'Email delivery service', 'Contact form responses, transactional emails, newsletter', 'resend.com/privacy'],
          ['Stripe (stripe.com)', 'Payment processor', 'Payment card data and billing details for paid plans', 'stripe.com/privacy'],
          ['Vercel (vercel.com)', 'Hosting and infrastructure', 'IP address, request logs (standard web hosting)', 'vercel.com/legal/privacy-policy'],
          ['Vercel Analytics', 'Anonymized web analytics', 'Page views, device type, country — no personal identifiers', 'vercel.com/legal/privacy-policy'],
          ['Crisp (crisp.chat)', 'Live chat widget', 'Chat messages, email (if provided in chat)', 'crisp.chat/en/privacy'],
          ['Cal.com (cal.com)', 'Appointment scheduling', 'Name, email, optional notes for audit bookings', 'cal.com/privacy'],
        ]} hasLink={true} />
        <Body>
          <P>All third-party services listed above are bound by their own privacy policies and comply with applicable data protection regulations. We do not share data with any services beyond those listed here.</P>
        </Body>
      </section>

      {/* ── Cookies ── */}
      <section id="cookies" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Lock} color="var(--cyan-200)" bg="rgba(110,231,247,0.1)" border="var(--border-accent)" title="Cookies" />
        <Body>
          <P>We use a minimal set of cookies. A full breakdown is available on our Cookie Policy page. In summary:</P>
        </Body>
        <BulletList items={[
          'Essential cookies: Required for the site to function (session management, form security). Cannot be disabled.',
          'Analytics cookies: Anonymized usage data via Vercel Analytics. No personal identifiers. Can be declined.',
          'Chat cookies: Set by Crisp live chat widget when you initiate a chat. Can be declined.',
          'No advertising or third-party tracking cookies are used on this site.',
        ]} color="var(--cyan-200)" />
        <Body>
          <P>You can manage cookie preferences via the cookie banner shown on your first visit, or by visiting our Cookie Policy page at any time.</P>
        </Body>
      </section>

      {/* ── Your Rights ── */}
      <section id="your-rights" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={UserCheck} color="var(--green)" bg="rgba(16,185,129,0.1)" border="rgba(16,185,129,0.2)" title="Your Rights" />
        <Body>
          <P>Depending on your location, you have rights under GDPR (European Union), CCPA (California), and similar regional laws. Regardless of your location, we honor all of the following:</P>
        </Body>
        <BulletList items={[
          'Right to Access: Request a copy of all personal data we hold about you.',
          'Right to Correction: Request correction of inaccurate personal data.',
          'Right to Erasure: Request deletion of your personal data ("right to be forgotten").',
          'Right to Portability: Request your data in a structured, machine-readable format.',
          'Right to Object: Object to how we use your data for any purpose.',
          'Right to Withdraw Consent: Unsubscribe from marketing emails at any time via the unsubscribe link in any email.',
          'Right to Lodge a Complaint: Contact your local data protection authority if you believe your rights have been violated.',
        ]} color="var(--green)" />
        <Body>
          <P>To exercise any of these rights, email <EmailLink /> with the subject line <Mono>DATA REQUEST — [Your Name]</Mono>. We respond within 30 days in all cases.</P>
        </Body>
      </section>

      {/* ── Data Retention ── */}
      <section id="data-retention" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Data Retention</h2>
        <Body>
          <P>We keep your data only for as long as necessary:</P>
        </Body>
        <InfoTable rows={[
          ['Contact form inquiries', '2 years from last contact, or until deletion is requested'],
          ['Client project data', 'Duration of engagement + 2 years for legal/billing purposes'],
          ['Payment records', '7 years (required by Indian tax law; Stripe retains for their own compliance)'],
          ['Newsletter subscribers', 'Until you unsubscribe or request deletion'],
          ['Analytics data', 'Aggregated and anonymized — no time limit as no personal data is retained'],
          ['Chat logs', '12 months (Crisp default), or until deletion is requested'],
        ]} />
      </section>

      {/* ── Security ── */}
      <section id="security" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Security</h2>
        <Body>
          <P>We implement appropriate technical and organizational measures to protect your data:</P>
        </Body>
        <BulletList items={[
          'All data is transmitted over HTTPS/TLS encryption.',
          'Passwords and API keys are never stored in plaintext.',
          'Payment card data is processed entirely by Stripe — we never handle raw card numbers.',
          'Access to systems containing personal data is restricted to Ramakant Kaushik only.',
          'No third-party contractors are given access to identifiable client data.',
        ]} color="var(--cyan-200)" />
        <Body>
          <P>No system is 100% secure. In the event of a data breach that poses risk to your rights and freedoms, we will notify affected individuals within 72 hours of becoming aware.</P>
        </Body>
      </section>

      {/* ── Changes ── */}
      <section id="changes" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Changes to This Policy</h2>
        <Body>
          <P>We may update this policy when our data practices change or regulations require it. When we do, we update the "Last Updated" date at the top of this page. Material changes that affect how we use your data will be communicated directly to active clients and newsletter subscribers via email.</P>
          <P>Continued use of the website after changes are posted constitutes acceptance of the updated policy.</P>
        </Body>
      </section>

      {/* ── Contact ── */}
      <section id="contact">
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Contact</h2>
        <ContactCard />
      </section>
    </LegalPageLayout>
  )
}
