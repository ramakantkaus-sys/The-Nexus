import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getProfileByClerkId, getActiveSubscription } from '@/lib/db'
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  const [user, profile, subscription] = await Promise.all([
    currentUser(),
    getProfileByClerkId(userId),
    getActiveSubscription(userId),
  ])

  // If not onboarded yet, send to onboarding
  if (profile && !profile.onboarding_complete) {
    redirect('/onboarding')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      paddingTop: '64px',
      display: 'grid',
      gridTemplateColumns: '240px 1fr',
    }}>
      <DashboardSidebar
        user={{
          firstName: user?.firstName ?? null,
          lastName: user?.lastName ?? null,
          email: profile?.email ?? '',
          imageUrl: user?.imageUrl ?? null,
        }}
        subscription={subscription}
      />
      <main
        id="main-content"
        role="main"
        style={{
          padding: '40px 48px',
          overflowX: 'hidden',
          minWidth: 0,
        }}
      >
        {children}
      </main>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 240px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
