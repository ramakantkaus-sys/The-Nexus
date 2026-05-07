import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'The Paradox — AI That Works. While You Don\'t.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          background: '#07070F',
          padding: '64px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Background gradient */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'radial-gradient(ellipse 50% 60% at 80% 20%, rgba(139,63,247,0.15) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 20% 80%, rgba(110,231,247,0.10) 0%, transparent 60%)' }} />

        {/* Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', position: 'relative' }}>
          <div style={{ width: '24px', height: '2px', background: '#6EE7F7' }} />
          <span style={{ fontSize: '14px', color: '#6EE7F7', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
            AI SYSTEMS ARCHITECT
          </span>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: '72px', fontWeight: 800, color: '#F0F4FF', lineHeight: 1.0, margin: '0 0 16px', letterSpacing: '-0.03em', position: 'relative' }}>
          THE PARADOX
        </h1>

        {/* Tagline */}
        <p style={{ fontSize: '28px', color: '#8B91AA', margin: '0 0 40px', lineHeight: 1.4, position: 'relative' }}>
          AI That Works. While You Don't.
        </p>

        {/* URL */}
        <span style={{ fontSize: '18px', color: '#4A4F66', position: 'relative' }}>
          theparadox.online
        </span>
      </div>
    ),
    { ...size }
  )
}
