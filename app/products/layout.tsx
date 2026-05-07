import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Products | The Paradox',
  description: 'Standalone AI products built by The Paradox — from psychological profiling engines to autonomous social media managers. One-time and subscription tools built on real agentic infrastructure.',
}

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
