import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service | The Paradox',
  description: 'The legal agreement governing your use of our AI systems.',
}

export default function TermsPage() {
  const lastUpdated = 'May 24, 2024'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', paddingTop: '120px', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="section-label" style={{ marginBottom: '16px' }}>AGREEMENT</div>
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
          Terms of Service
        </h1>
        <p style={{ fontFamily: 'Geist Mono, monospace', fontSize: '13px', color: 'var(--text-tertiary)', marginBottom: '48px' }}>
          LAST REVISED: {lastUpdated}
        </p>

        <div className="legal-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <section>
            <h2 style={h2Style}>1. Acceptance of Terms</h2>
            <p style={pStyle}>
              By accessing or using The Paradox website or services, you agree to be bound by these Terms of Service. If you do not agree to these terms, you may not use our services.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>2. Services Provided</h2>
            <p style={pStyle}>
              The Paradox provides AI-driven communication systems, including voice agents, chat systems, and automated workflows. These services are provided "as is" and we continuously work to improve their accuracy and reliability.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>3. User Obligations</h2>
            <p style={pStyle}>
              You agree to use our systems only for lawful purposes. You are responsible for ensuring that your use of our AI agents complies with all local regulations regarding telecommunications and data privacy (such as TCPA in the US).
            </p>
          </section>

          <section>
            <h2 style={h2Style}>4. Intellectual Property</h2>
            <p style={pStyle}>
              The infrastructure, code, and design of The Paradox systems are our intellectual property. Upon full payment for a project, you are granted a license to use the specific instance of the AI system built for your business.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>5. Limitation of Liability</h2>
            <p style={pStyle}>
              The Paradox shall not be liable for any indirect, incidental, or consequential damages arising out of your use of our AI systems. While we aim for 100% uptime, we do not guarantee uninterrupted service.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>6. Termination</h2>
            <p style={pStyle}>
              We reserve the right to terminate or suspend access to our services if these terms are violated or if your use of our systems causes harm to our infrastructure or reputation.
            </p>
          </section>

          <section>
            <h2 style={h2Style}>7. Governing Law</h2>
            <p style={pStyle}>
              These terms are governed by the laws of India, without regard to its conflict of law principles.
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
