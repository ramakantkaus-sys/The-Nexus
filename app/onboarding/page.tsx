import type { Metadata } from 'next'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getProfileByClerkId } from '@/lib/db'
import { OnboardingClient } from '@/components/onboarding/OnboardingClient'

export const metadata: Metadata = {
  title: 'Setup Your Account | The Paradox',
  robots: { index: false, follow: false },
}

export default async function OnboardingPage() {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const profile = await getProfileByClerkId(userId)

  // If already onboarded, send to dashboard
  if (profile?.onboarding_complete) redirect('/dashboard')

  return <OnboardingClient userId={userId} existingProfile={profile} />
}
