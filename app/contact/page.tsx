import type { Metadata } from 'next'
import { ContactPageClient } from '@/components/contact/ContactPageClient'

export const metadata: Metadata = {
  title: 'Book a Free AI Audit',
  description: 'Book a free 15-minute AI audit. No commitment. No sales pitch. Just an honest diagnosis of where AI can help your business.',
  openGraph: {
    images: [{ url: '/og?title=Let%27s+Build+Your+AI+System&tag=CONTACT&subtitle=Start+with+a+free+AI+audit.+Zero+commitment.', width: 1200, height: 630 }]
  }
}

import { JsonLd } from '@/components/seo/JsonLd'

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://theparadox.online" },
    { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://theparadox.online/contact" }
  ]
}

export default function ContactPage() {
  return (
    <>
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <ContactPageClient />
    </>
  )
}
