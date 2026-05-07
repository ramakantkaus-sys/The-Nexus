import type { Metadata } from 'next'
import { ResourcesClient } from '@/components/resources/ResourcesClient'

export const metadata: Metadata = {
  title: 'Free AI Resources | The Paradox',
  description: 'Free guides, templates, and frameworks for businesses exploring AI automation. No fluff — just practical tools you can use today.',
}

export default function ResourcesPage() {
  return <ResourcesClient />
}
