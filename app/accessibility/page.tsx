import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Accessibility | The Paradox',
  description: 'The Paradox accessibility statement and our commitment to an inclusive web experience.',
}

export default function AccessibilityPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '64px' }}>
      <div style={{ padding: '80px 0 64px', background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(110,231,247,0.04) 0%, transparent 70%)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div className="section-label" style={{ marginBottom: '20px' }}>ACCESSIBILITY</div>
          <h1 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '16px' }}>
            Accessibility Statement
          </h1>
          <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '520px' }}>
            Our commitment to making theparadox.online accessible to everyone.
          </p>
        </div>
      </div>

      <div style={{ padding: '80px 0 96px' }}>
        <div className="container">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            {[
              {
                title: 'Our Commitment',
                body: `The Paradox is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone, and apply the relevant accessibility standards.`
              },
              {
                title: 'Conformance Status',
                body: `We aim for WCAG 2.1 Level AA conformance. The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. We are partially conformant, meaning some parts of the content do not yet fully conform to the accessibility standard.`
              },
              {
                title: 'Technical Specifications',
                body: `Accessibility relies on the following technologies: HTML, CSS, JavaScript, WAI-ARIA. We use semantic HTML, keyboard navigation support, sufficient color contrast ratios (minimum 4.5:1 for normal text), alt text for all informative images, and focus indicators for keyboard navigation.`
              },
              {
                title: 'Known Limitations',
                body: `The Three.js neural mesh animation on the homepage is a decorative visual with no functional purpose — it has a skip option and does not affect navigation or content. The interactive ROI calculators on industry pages may not be fully accessible via screen reader — we are working to address this.`
              },
              {
                title: 'Feedback',
                body: `We welcome feedback on the accessibility of theparadox.online. If you experience any barriers, please email rkaus@theparadox.online. We aim to respond to accessibility feedback within 2 business days.`
              },
            ].map(({ title, body }) => (
              <section key={title} style={{ marginBottom: '40px' }}>
                <h2 style={{ fontFamily: 'Clash Display, sans-serif', fontSize: '22px', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.01em', marginBottom: '14px' }}>{title}</h2>
                <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>{body}</p>
              </section>
            ))}

            <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', marginTop: '48px' }}>
              This statement was prepared on June 2025.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
