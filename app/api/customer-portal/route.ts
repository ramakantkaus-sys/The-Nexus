import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getProfileByClerkId } from '@/lib/db'
import { dodo } from '@/lib/dodo'

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const profile = await getProfileByClerkId(userId)
    if (!profile?.dodo_customer_id) {
      return NextResponse.json(
        { error: 'No Dodo customer found' },
        { status: 404 }
      )
    }

    // Create a Customer Portal session
    const portal = await (dodo as any).customerPortal.create({
      customer_id: profile.dodo_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/account`,
    })

    return NextResponse.json({ url: portal.url })
  } catch (error) {
    console.error('Customer portal error:', error)
    return NextResponse.json(
      { error: 'Portal creation failed' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'
