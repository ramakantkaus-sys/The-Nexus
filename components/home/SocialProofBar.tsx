"use client"

const ITEMS = [
  { text: 'Built with LangChain' },
  { text: 'LangGraph Architecture' },
  { text: 'Claude API' },
  { text: 'Powered by Twilio' },
  { text: 'OpenAI Integration' },
  { text: 'n8n Automation' },
  { text: 'Deployed on Vercel' },
  { text: 'HIPAA-Aware Systems' },
  { text: 'US · UK · AU · CA' },
  { text: 'ChromaDB Vector Search' },
  { text: 'FastAPI Backend' },
  { text: 'Multi-Agent Systems' },
]

// Duplicate for seamless loop
const ALL = [...ITEMS, ...ITEMS]

export function SocialProofBar() {
  return (
    <div
      style={{
        height: '64px',
        background: 'var(--bg-elevated)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Fade edges */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: '80px', zIndex: 1,
        background: 'linear-gradient(to right, var(--bg-elevated), transparent)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0, width: '80px', zIndex: 1,
        background: 'linear-gradient(to left, var(--bg-elevated), transparent)',
        pointerEvents: 'none',
      }} />

      <div className="animate-marquee marquee-track" style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap' }}>
        {ALL.map((item, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '16px',
              padding: '0 32px',
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-tertiary)',
              letterSpacing: '0.02em',
            }}
          >
            <span
              style={{
                width: '4px',
                height: '4px',
                background: 'var(--border-strong)',
                borderRadius: '50%',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}
