import type { Metadata } from 'next'
import { PricingClient } from './PricingClient'

export const metadata: Metadata = {
  title: 'Investment & ROI | The Paradox',
  description: 'Simple, transparent pricing for AI systems that recover lost revenue. From Starter deployments to custom Enterprise multi-agent architectures.',
  openGraph: {
    images: [{ url: '/og?title=Simple+Pricing.+Clear+Value.&tag=PRICING&subtitle=Starter+%24497%2Fmo+·+Growth+%24997%2Fmo+·+Enterprise+Custom', width: 1200, height: 630 }]
  }
}

import { JsonLd } from '@/components/seo/JsonLd'

const PRICING_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI Systems for Small Business",
  "provider": { "@type": "ProfessionalService", "name": "The Paradox", "url": "https://theparadox.online" },
  "description": "Custom AI communication systems, voice receptionists, and automation workflows for small and medium businesses. Deployed in 48 hours.",
  "offers": [
    {
      "@type": "Offer",
      "name": "Starter Plan",
      "price": "497",
      "priceCurrency": "USD",
      "priceSpecification": { "@type": "RecurringChargeSpecification", "billingDuration": "P1M" },
      "description": "Single AI communication channel, 500 conversations/month, 48-hour deployment."
    },
    {
      "@type": "Offer",
      "name": "Growth Plan",
      "price": "997",
      "priceCurrency": "USD",
      "priceSpecification": { "@type": "RecurringChargeSpecification", "billingDuration": "P1M" },
      "description": "All channels, AI voice receptionist, 2000 conversations/month, CRM integration."
    },
    {
      "@type": "Offer",
      "name": "Enterprise Plan",
      "description": "Custom multi-agent architecture, unlimited conversations, dedicated Slack, custom reporting."
    }
  ]
}

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://theparadox.online" },
    { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://theparadox.online/pricing" }
  ]
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={PRICING_SCHEMA} />
      <JsonLd data={BREADCRUMB_SCHEMA} />
      <PricingClient />
    </>
  )
}
