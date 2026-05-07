export default function Loading() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-base)',
        paddingTop: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        {/* Animated logo */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              border: '2px solid var(--border-default)',
              borderTopColor: 'var(--cyan-200)',
              borderRadius: '50%',
              animation: 'spin 800ms linear infinite',
            }}
          />
        </div>
        <p style={{ fontFamily: 'Satoshi, sans-serif', fontSize: '13px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Loading
        </p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
