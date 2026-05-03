import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI for Dental Practices | DentalMind | The Paradox',
  description: 'Reduce dental no-shows by 35%, answer 100% of calls, fill cancelled slots automatically. AI built specifically for dental offices. 48-hour deployment.',
}

export default function DentalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
