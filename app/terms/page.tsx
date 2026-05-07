import React from 'react'
import type { Metadata } from 'next'
import { FileText } from 'lucide-react'
import { 
  LegalPageLayout, 
  Body, 
  P, 
  ContactCard 
} from '@/components/legal/LegalComponents'

export const metadata: Metadata = {
  title: 'Terms & Conditions | The Paradox',
  description: 'The rules governing use of theparadox.online and all services delivered by The Paradox. Written clearly — no hidden clauses.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'June 2025'
const EFFECTIVE_DATE = 'June 1, 2025'

const SECTIONS = [
  'Acceptance of Terms', 'Use of This Website', 'Services Agreement',
  'Payment Terms', 'Intellectual Property', 'Limitation of Liability',
  'Dispute Resolution', 'Governing Law', 'Changes to Terms', 'Contact',
]

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="The rules governing your use of this website and any services you engage from The Paradox. Straightforward. No hidden clauses."
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
      accentColor="rgba(139,63,247,0.05)"
    >
      {/* 01 — Acceptance */}
      <section id="acceptance-of-terms" style={{ marginBottom: '56px' }}>
        <SectionHeading>Acceptance of Terms</SectionHeading>
        <LegalText>
          By accessing or using theparadox.online (the "Site") or engaging services delivered by Ramakant Kaushik trading as The Paradox ("we", "us", "our"), you agree to be bound by these Terms & Conditions. If you do not agree, do not use the Site or engage our services.
          These Terms apply to all visitors, leads, newsletter subscribers, and clients.
        </LegalText>
      </section>

      {/* 02 — Use of Website */}
      <section id="use-of-this-website" style={{ marginBottom: '56px' }}>
        <SectionHeading>Use of This Website</SectionHeading>
        <LegalText>
          You may use this Site for lawful purposes only. You agree not to:
          use the Site in any way that violates applicable laws or regulations;
          attempt to gain unauthorized access to any part of the Site or its infrastructure;
          scrape, copy, or redistribute content from this Site without written permission;
          use automated tools to extract data from the Site.
          We reserve the right to restrict or terminate access for any user who violates these terms.
        </LegalText>
      </section>

      {/* 03 — Services Agreement */}
      <section id="services-agreement" style={{ marginBottom: '56px' }}>
        <SectionHeading>Services Agreement</SectionHeading>
        <LegalText>
          All service engagements begin with a free AI audit call and a written scope agreement or proposal. Work begins only after you have reviewed and accepted the proposal in writing (email acceptance is sufficient).
          Service descriptions on this Site are for informational purposes only. The specific scope, timeline, deliverables, and pricing of any engagement are defined exclusively in the written proposal accepted before work begins.
          We reserve the right to decline any engagement at our sole discretion, including after a free audit, without obligation to provide a reason.
        </LegalText>

        {/* Sub-cards for key terms */}
        {[
          { title: 'Delivery timelines', body: 'Deployment timelines stated on this Site (e.g., "48-hour deployment") are targets based on standard engagements where all required access, credentials, and information are provided by the client promptly. Delays caused by missing client inputs extend the timeline proportionally.' },
          { title: 'Change requests', body: 'Requests to change the agreed scope after work has begun may affect timelines and pricing. Material scope changes require a written amendment agreed by both parties before additional work proceeds.' },
          { title: 'Client responsibilities', body: 'You are responsible for providing accurate information, granting necessary system access in a timely manner, and ensuring your use of any deployed AI system complies with the laws of your jurisdiction.' },
        ].map(({ title, body }) => (
          <div key={title} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderLeft: '3px solid var(--violet-400)', borderRadius: 'var(--radius-md)', padding: '20px 24px', marginBottom: '12px' }}>
            <h3 style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', textTransform: 'capitalize' }}>{title}</h3>
            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{body}</p>
          </div>
        ))}
      </section>

      {/* 04 — Payment Terms */}
      <section id="payment-terms" style={{ marginBottom: '56px' }}>
        <SectionHeading>Payment Terms</SectionHeading>
        <LegalText>
          All prices are stated in USD unless otherwise agreed. Prices listed on the Site are indicative; final pricing is confirmed in the written proposal.
          Monthly retainer plans are billed on the same date each month. Annual plans are billed upfront for the full year at the time of agreement. Payments are processed via Stripe; by engaging a paid plan, you authorize recurring charges on the agreed billing cycle.
          Late payments (more than 7 days past due) may result in suspension of active AI systems until payment is received. We do not charge late fees, but we do suspend service to protect system integrity.
          For full details on refunds and cancellations, see our Refund Policy at theparadox.online/refund-policy.
        </LegalText>
      </section>

      {/* 05 — IP */}
      <section id="intellectual-property" style={{ marginBottom: '56px' }}>
        <SectionHeading>Intellectual Property</SectionHeading>
        <LegalText>
          All content on this Site — including text, design, graphics, code, brand assets, and the "The Paradox" name — is owned by Ramakant Kaushik and protected by copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works without written permission.
          Regarding client deliverables: upon full payment of all fees for a project or engagement, you own the custom code, workflows, and system documentation we deliver to you. We retain the right to use the project as a portfolio case study (with client permission) and to reuse non-proprietary architecture patterns in future client work.
          Any third-party tools, APIs, or platforms integrated into your system (Twilio, OpenAI, n8n, etc.) remain subject to their own licensing terms.
        </LegalText>
      </section>

      {/* 06 — Limitation of Liability */}
      <section id="limitation-of-liability" style={{ marginBottom: '56px' }}>
        <SectionHeading>Limitation of Liability</SectionHeading>
        <LegalText>
          To the maximum extent permitted by applicable law, The Paradox and Ramakant Kaushik shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this Site or our services — including loss of revenue, loss of data, or business interruption.
          Our total liability for any claim arising from a service engagement shall not exceed the total fees paid by you to us in the 3-month period immediately preceding the event giving rise to the claim.
          We do not guarantee that AI systems will be error-free, uninterrupted, or achieve specific business outcomes. We guarantee delivery of the system as specified in the agreed scope document.
        </LegalText>
      </section>

      {/* 07 — Dispute Resolution */}
      <section id="dispute-resolution" style={{ marginBottom: '56px' }}>
        <SectionHeading>Dispute Resolution</SectionHeading>
        <LegalText>
          Before initiating any formal legal proceeding, you agree to first contact us at rkaus@theparadox.online to attempt to resolve the dispute informally. We commit to responding within 5 business days and making a genuine effort to reach a mutually acceptable resolution.
          If informal resolution fails, disputes shall be resolved through binding arbitration or, where arbitration is not available, through the competent courts of the jurisdiction applicable to the service agreement.
        </LegalText>
      </section>

      {/* 08 — Governing Law */}
      <section id="governing-law" style={{ marginBottom: '56px' }}>
        <SectionHeading>Governing Law</SectionHeading>
        <LegalText>
          These Terms are governed by the laws of India. For clients in the United States, United Kingdom, Canada, or Australia, any disputes will be resolved under mutually agreed jurisdiction as specified in the individual service agreement.
        </LegalText>
      </section>

      {/* 09 — Changes */}
      <section id="changes-to-terms" style={{ marginBottom: '56px' }}>
        <SectionHeading>Changes to These Terms</SectionHeading>
        <LegalText>
          We may update these Terms to reflect changes in our services or legal requirements. We will update the "Last Updated" date at the top of this page. Continued use of the Site after changes are posted constitutes acceptance. Active clients will be notified of material changes by email.
        </LegalText>
      </section>

      {/* 10 — Contact */}
      <section id="contact">
        <SectionHeading>Contact</SectionHeading>
        <ContactCard />
      </section>
    </LegalPageLayout>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>{children}</h2>
}

function LegalText({ children }: { children: React.ReactNode }) {
  const paragraphs = (children as string).split('\n').filter(Boolean)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
      {paragraphs.map((p, i) => (
        <p key={i} style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>{p.trim()}</p>
      ))}
    </div>
  )
}
