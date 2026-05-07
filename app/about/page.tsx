import type { Metadata } from 'next'
import { AboutPageClient } from '@/components/about/AboutPageClient'

export const metadata: Metadata = {
  title: 'About Ramakant Kaushik | The Paradox',
  description: 'AI Systems Architect based in Gurugram, India. I build AI infrastructure that handles conversations, bookings, and follow-ups for businesses that are tired of losing revenue to things that should have been automated.',
  openGraph: {
    images: [{ url: '/og?title=The+Architect+Behind+The+Paradox&tag=ABOUT&subtitle=Ramakant+Kaushik+·+AI+Systems+Builder', width: 1200, height: 630 }]
  }
}

export default function AboutPage() {
  return <AboutPageClient />
}
