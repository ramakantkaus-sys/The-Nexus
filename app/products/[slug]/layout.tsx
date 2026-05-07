import { Metadata } from 'next'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  if (slug === 'psyche-os') {
    return {
      title: 'PSYCHE OS — Know Your Personality | The Paradox',
      description: '26 AI agents analyze your communication, thinking patterns, and behavior to build a psychological profile that goes deeper than any personality test. One-time report. Instant delivery.',
    }
  }
  
  return {
    title: 'Product Details | The Paradox',
  }
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
