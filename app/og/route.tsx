import { ImageResponse } from 'next/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') ?? "AI That Works. While You Don't."
  const subtitle = searchParams.get('subtitle') ?? 'theparadox.online'
  const tag = searchParams.get('tag') ?? 'THE PARADOX'

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: '#07070F',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background glow */}
        <div style={{
          position: 'absolute', top: '-100px', left: '-100px',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(139,63,247,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', right: '-100px',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(110,231,247,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        {/* Top: tag */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <div style={{
            background: 'rgba(110,231,247,0.1)',
            border: '1px solid rgba(110,231,247,0.25)',
            borderRadius: '999px', padding: '6px 18px',
            fontSize: '14px', fontWeight: 700,
            color: '#6EE7F7', letterSpacing: '0.1em',
          }}>
            {tag}
          </div>
        </div>

        {/* Middle: title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{
            fontSize: title.length > 40 ? '54px' : '68px',
            fontWeight: 700, color: '#F0F4FF',
            lineHeight: 1.05, letterSpacing: '-0.02em',
            maxWidth: '900px',
          }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: '22px', color: '#8B91AA', lineHeight: 1.5, maxWidth: '700px' }}>
              {subtitle}
            </div>
          )}
        </div>

        {/* Bottom: branding */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px',
              background: 'linear-gradient(135deg, #6EE7F7 0%, #8B3FF7 50%, #FF8C3B 100%)',
              borderRadius: '10px',
            }} />
            <div style={{ fontSize: '18px', fontWeight: 700, color: '#F0F4FF', letterSpacing: '-0.01em' }}>
              The Paradox
            </div>
          </div>
          <div style={{ fontSize: '15px', color: '#4A4F66' }}>theparadox.online</div>
        </div>

        {/* Grid overlay texture */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
