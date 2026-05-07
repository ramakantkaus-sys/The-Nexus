import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { updateProfile } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    await updateProfile(userId, {
      business_name: body.business_name || null,
      industry: body.industry || null,
      role: body.role || null,
      country: body.country || null,
      monthly_revenue: body.monthly_revenue || null,
      team_size: body.team_size || null,
      biggest_challenge: body.biggest_challenge || null,
      onboarding_complete: true,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json({ error: 'Save failed' }, { status: 500 })
  }
}

export const runtime = 'nodejs'
