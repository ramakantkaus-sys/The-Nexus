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

export default function HomePage() {
  return (
    <>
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
