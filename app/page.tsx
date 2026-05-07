import { Hero } from '@/components/home/Hero'
import { SocialProofBar } from '@/components/home/SocialProofBar'
import { ProblemSection } from '@/components/home/ProblemSection'
import { ServicesSection } from '@/components/home/ServicesSection'
import { ProcessSection } from '@/components/home/ProcessSection'
import { IndustriesSection } from '@/components/home/IndustriesSection'
import { ProjectsPreview } from '@/components/home/ProjectsPreview'
import { MetricsSection } from '@/components/home/MetricsSection'
import { PricingSection } from '@/components/home/PricingSection'
import { FinalCTA } from '@/components/home/FinalCTA'
import { JsonLd } from '@/components/seo/JsonLd'

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does AI system deployment take?",
      "acceptedAnswer": { "@type": "Answer", "text": "Starter and Growth AI systems deploy in 48–72 hours for core setup. Custom enterprise multi-agent builds take 10–14 days. All timelines assume timely provision of access credentials and information by the client." }
    },
    {
      "@type": "Question",
      "name": "What is the cost of an AI system from The Paradox?",
      "acceptedAnswer": { "@type": "Answer", "text": "Starter plans start at $497/month. Growth plans are $997/month. Enterprise pricing is custom based on scope. Annual billing saves 20%. Every engagement begins with a free AI audit — no payment until you've agreed the scope." }
    },
    {
      "@type": "Question",
      "name": "What industries does The Paradox serve?",
      "acceptedAnswer": { "@type": "Answer", "text": "The Paradox has deployed AI systems for dental practices, real estate teams, restaurants, and digital agencies. Custom systems are also built for any business with repeatable communication workflows." }
    },
    {
      "@type": "Question",
      "name": "Is there a refund policy?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. A full refund is offered if the system is not deployed within the stated 48-hour window (where delays are on our side), if the system materially differs from the agreed specification, for duplicate charges, and within the first 7 days of a new plan before build begins." }
    },
    {
      "@type": "Question",
      "name": "Does The Paradox work with businesses outside the US?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. The Paradox is based in India and works with teams across the US, UK, Canada, and Australia. The majority of engagements are conducted fully remotely across time zones." }
    }
  ]
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={FAQ_SCHEMA} />
      <Hero />
      <SocialProofBar />
      <ProblemSection />
      <div id="services"><ServicesSection /></div>
      <ProcessSection />
      <IndustriesSection />
      <ProjectsPreview />
      <MetricsSection />
      <div id="pricing"><PricingSection /></div>
      <FinalCTA />
    </>
  )
}
