import { createServiceRoleClient } from './supabase/server'
import type { Database } from '@/types/supabase'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

type SubscriptionInsert = Database['public']['Tables']['subscriptions']['Insert']

// ── Profile queries ──────────────────────────────────────────────────

export async function getProfileByClerkId(clerkUserId: string): Promise<Profile | null> {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('clerk_user_id', clerkUserId)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function upsertProfile(profile: Partial<ProfileInsert> & { clerk_user_id: string, email?: string }) {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('profiles')
    // @ts-ignore - Supabase type inference bug
    .upsert(profile as any, { onConflict: 'clerk_user_id' })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateProfile(clerkUserId: string, updates: ProfileUpdate) {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('profiles')
    // @ts-ignore - Supabase type inference bug
    .update(updates as any)
    .eq('clerk_user_id', clerkUserId)
    .select()
    .single()
  if (error) throw error
  return data
}

// ── Subscription queries ─────────────────────────────────────────────

type Subscription = Database['public']['Tables']['subscriptions']['Row']

export async function getActiveSubscription(clerkUserId: string): Promise<Subscription | null> {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('clerk_user_id', clerkUserId)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .single()
  if (error && error.code !== 'PGRST116') throw error
  return data
}

export async function upsertSubscription(clerkUserId: string, subscriptionData: Partial<SubscriptionInsert>) {
  const profile = await getProfileByClerkId(clerkUserId)
  if (!profile) throw new Error('Profile not found')

  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('subscriptions')
    // @ts-ignore - Supabase type inference bug
    .upsert({
      profile_id: profile.id,
      clerk_user_id: clerkUserId,
      ...subscriptionData,
    } as any, { onConflict: 'clerk_user_id' })
    .select()
    .single()
  if (error) throw error
  return data
}

type Project = Database['public']['Tables']['projects']['Row']

export async function getProjectsByClerkId(clerkUserId: string): Promise<Project[]> {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('clerk_user_id', clerkUserId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

// ── Contact submission ───────────────────────────────────────────────

export async function saveContactSubmission(
  submission: Partial<Database['public']['Tables']['contact_submissions']['Insert']> & { name: string, email: string }
) {
  const supabase = createServiceRoleClient()
  const { data, error } = await supabase
    .from('contact_submissions')
    // @ts-ignore - Supabase type inference bug
    .insert(submission as any)
    .select()
    .single()
  if (error) throw error
  return data
}
