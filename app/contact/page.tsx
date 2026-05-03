import type { Metadata } from 'next'
import { ContactPageClient } from '@/components/contact/ContactPageClient'

export const metadata: Metadata = {
  title: 'Book a Free AI Audit',
  description: 'Book a free 15-minute AI audit. No commitment. No sales pitch. Just an honest diagnosis of where AI can help your business.',
}

export default function ContactPage() {
  return <ContactPageClient />
}
