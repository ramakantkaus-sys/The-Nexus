import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | The Paradox',
  description: 'How we handle your data and the data of your customers.',
}

export default function PrivacyPage() {
  const lastUpdated = 'May 24, 2024'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '120px', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>LEGAL FRAMEWORK</div>
        <h1
          style={{
            fontFamily: 'Clash Display, sans-serif',
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            marginBottom: '12px',
          }}
        >
          Privacy Policy
        </h1>
        <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '48px' }}>
          LAST REVISED: {lastUpdated}
        </p>

        <div className="legal-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <section>
            <h2 style={h2Style}>1. Introduction</h2>
            <p style={pStyle}>
              At The Paradox ("we," "our," or "us"), we build intelligent agentic systems. We take the privacy of your business data and your customers' data extremely seriously. This policy explains how we collect, use, and protect information when you use our website and our AI services.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>2. Data We Collect</h2>
            <p style={pStyle}>
              We collect information in two ways:
            </p>
            <ul style={ulStyle}>
              <li><b>Information you provide:</b> When you contact us or use our ROI calculators, we collect your name, email, and business details.</li>
              <li><b>System Data:</b> When our AI agents interact with your customers, they process conversational data to fulfill the requested task (e.g., booking a dental appointment).</li>
            </ul>
          </section>

          <section>
            <h2 style={h2Style}>3. How We Use Data</h2>
            <p style={pStyle}>
              We do not sell your data. We use it only to:
            </p>
            <ul style={ulStyle}>
              <li>Provide and improve our AI communication systems.</li>
              <li>Communicate with you about your projects.</li>
              <li>Train custom models for your specific business logic (never shared with other clients).</li>
            </ul>
          </section>

          <section>
            <h2 style={h2Style}>4. Data Security</h2>
            <p style={pStyle}>
              We implement industry-standard encryption for data at rest and in transit. Our systems are built on top of enterprise-grade providers (AWS, Vercel, OpenAI API) that maintain strict compliance standards.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>5. Third-Party Services</h2>
            <p style={pStyle}>
              Our AI agents may utilize third-party APIs (such as Twilio for SMS or OpenAI for reasoning). These providers have their own privacy policies and we ensure our implementation follows their data-privacy best practices.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>6. Contact Us</h2>
            <p style={pStyle}>
              If you have any questions about this Privacy Policy, please contact us at:<br />
              <span style={{ color: 'var(--cyan-200)' }}>rkaus@theparadox.online</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

const h2Style: React.CSSProperties = {
  fontFamily: 'Clash Display, sans-serif',
  fontSize: '20px',
  fontWeight: 600,
  color: 'var(--text-primary)',
  marginBottom: '16px',
}

const pStyle: React.CSSProperties = {
  fontFamily: 'Satoshi, sans-serif',
  fontSize: '16px',
  color: 'var(--text-secondary)',
  lineHeight: 1.65,
}

const ulStyle: React.CSSProperties = {
  fontFamily: 'Satoshi, sans-serif',
  fontSize: '16px',
  color: 'var(--text-secondary)',
  lineHeight: 1.65,
  paddingLeft: '20px',
  marginTop: '12px',
}
