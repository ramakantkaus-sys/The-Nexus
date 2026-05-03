import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/about/AboutPageClient'

export const metadata: Metadata = {
  title: 'About Ramakant Kaushik | The Paradox',
  description: 'AI Systems Architect based in Gurugram, India. I build AI infrastructure that handles conversations, bookings, and follow-ups for businesses that are tired of losing revenue to things that should have been automated.',
}

export default function AboutPage() {
  return <AboutPageClient />
}
