import type { Metadata } from 'next'
import { TestimonialsClient } from '@/components/testimonials/TestimonialsClient'

export const metadata: Metadata = {
  title: 'Client Results | The Paradox',
  description: 'Real results from real businesses. See what AI systems built by The Paradox have achieved for dental practices, real estate teams, restaurants, and agencies.',
  openGraph: {
    title: 'Client Results — The Paradox',
    description: 'AI systems. Real numbers. Real businesses.',
  },
}

export default function TestimonialsPage() {
  return <TestimonialsClient />
}
