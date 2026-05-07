import React from 'react'
import type { Metadata } from 'next'
import { Cookie } from 'lucide-react'
import { 
  LegalPageLayout, 
  SectionHeader, 
  Body, 
  P, 
  InfoTable, 
  BulletList, 
  Strong, 
  EmailLink 
} from '@/components/legal/LegalComponents'

export const metadata: Metadata = {
  title: 'Cookie Policy | The Paradox',
  description: 'What cookies theparadox.online uses, why, and how to control them.',
  robots: { index: true, follow: true },
}

const LAST_UPDATED = 'June 2025'

const SECTIONS = [
  'What are Cookies', 'How We Use Them', 'Types of Cookies',
  'Third-Party Cookies', 'Managing Cookies', 'Changes', 'Contact',
]

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      subtitle="Transparency about the data we store in your browser. We use a minimal set of cookies to make this site work and understand how it's used."
      lastUpdated={LAST_UPDATED}
      sections={SECTIONS}
    >
      {/* ── What are Cookies ── */}
      <section id="what-are-cookies" style={{ marginBottom: '56px' }}>
        <SectionHeader icon={Cookie} color="var(--cyan-200)" bg="rgba(110,231,247,0.1)" border="var(--border-accent)" title="What are Cookies" />
        <Body>
          <P>Cookies are small text files stored on your device (computer, tablet, or mobile) by your browser when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site.</P>
          <P>In this policy, "cookies" also refers to similar technologies such as local storage, web beacons, and tracking pixels.</P>
        </Body>
      </section>

      {/* ── How We Use Them ── */}
      <section id="how-we-use-them" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>How We Use Them</h2>
        <Body>
          <P>We use cookies for a few specific reasons:</P>
        </Body>
        <BulletList items={[
          'To keep the website secure and prevent fraud',
          'To remember your preferences (like cookie consent choices)',
          'To understand how visitors interact with the site (anonymously)',
          'To provide live chat support functionality',
        ]} color="var(--cyan-200)" />
      </section>

      {/* ── Types of Cookies ── */}
      <section id="types-of-cookies" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Types of Cookies</h2>
        <InfoTable rows={[
          ['Essential', 'Strictly necessary for the site to function. Security, load balancing, and basic navigation.', 'Cannot be disabled'],
          ['Functional', 'Remembering your settings and preferences (like chat history or language).', 'Optional'],
          ['Analytics', 'Helping us understand site usage via anonymized data.', 'Optional'],
          ['Marketing', 'We do not use any marketing or advertising cookies on this site.', 'N/A'],
        ]} />
      </section>

      {/* ── Third-Party Cookies ── */}
      <section id="third-party-cookies" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Third-Party Cookies</h2>
        <Body>
          <P>Some cookies are set by third-party services we use:</P>
        </Body>
        <InfoTable rows={[
          ['Vercel Analytics', 'Analytics', 'Anonymized usage tracking', 'vercel.com'],
          ['Crisp', 'Functional/Support', 'Live chat history and session persistence', 'crisp.chat'],
          ['Stripe', 'Essential/Security', 'Fraud prevention during payment processing', 'stripe.com'],
        ]} />
      </section>

      {/* ── Managing Cookies ── */}
      <section id="managing-cookies" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Managing Cookies</h2>
        <Body>
          <P>You have control over how cookies are used on your device. You can manage them in two ways:</P>
          <P><Strong>1. Our Consent Banner:</Strong> On your first visit, you can choose to accept all, decline all non-essential, or customize your preferences.</P>
          <P><Strong>2. Browser Settings:</Strong> You can block or delete cookies directly through your browser settings. Note that blocking all cookies may prevent parts of the Site from working correctly.</P>
        </Body>
      </section>

      {/* ── Changes ── */}
      <section id="changes" style={{ marginBottom: '56px' }}>
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Changes to This Policy</h2>
        <Body>
          <P>We may update this Cookie Policy from time to time. When we do, we will update the "Last Updated" date at the top of this page.</P>
        </Body>
      </section>

      {/* ── Contact ── */}
      <section id="contact">
        <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '24px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '20px' }}>Contact</h2>
        <Body>
          <P>If you have questions about our use of cookies, please contact: <EmailLink /></P>
        </Body>
      </section>
    </LegalPageLayout>
  )
}
