export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface ProfileRow {
  id: string
  clerk_user_id: string
  email: string
  first_name: string | null
  last_name: string | null
  business_name: string | null
  industry: 'dental' | 'real_estate' | 'restaurant' | 'agency' | 'other' | null
  role: string | null
  country: string | null
  monthly_revenue: string | null
  team_size: string | null
  biggest_challenge: string | null
  dodo_customer_id: string | null
  onboarding_complete: boolean
  created_at: string
  updated_at: string
}

export interface SubscriptionRow {
  id: string
  profile_id: string | null
  clerk_user_id: string
  dodo_subscription_id: string | null
  dodo_customer_id: string | null
  plan: 'starter' | 'growth' | 'enterprise' | 'audit' | null
  billing: 'monthly' | 'annual' | 'one_time' | null
  status: 'active' | 'cancelled' | 'past_due' | 'paused' | 'trialing' | 'pending'
  current_period_start: string | null
  current_period_end: string | null
  cancel_at_period_end: boolean
  amount: number | null
  currency: string
  created_at: string
  updated_at: string
}

export interface ProjectRow {
  id: string
  profile_id: string | null
  clerk_user_id: string
  name: string
  type: string | null
  status: 'scoping' | 'building' | 'testing' | 'deploying' | 'live' | 'paused' | 'completed'
  description: string | null
  deployment_date: string | null
  go_live_date: string | null
  notes: string | null
  health: 'healthy' | 'warning' | 'issue'
  metric_label_1: string | null
  metric_value_1: string | null
  metric_label_2: string | null
  metric_value_2: string | null
  metric_label_3: string | null
  metric_value_3: string | null
  created_at: string
  updated_at: string
}

export interface ContactSubmissionRow {
  id: string
  name: string
  email: string
  business_name: string | null
  industry: string | null
  plan: string | null
  message: string | null
  source: string | null
  status: 'new' | 'read' | 'replied' | 'converted' | 'not_a_fit'
  notes: string | null
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow
        Insert: {
          id?: string
          clerk_user_id: string
          email: string
          first_name?: string | null
          last_name?: string | null
          business_name?: string | null
          industry?: 'dental' | 'real_estate' | 'restaurant' | 'agency' | 'other' | null
          role?: string | null
          country?: string | null
          monthly_revenue?: string | null
          team_size?: string | null
          biggest_challenge?: string | null
          dodo_customer_id?: string | null
          onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          clerk_user_id?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          business_name?: string | null
          industry?: 'dental' | 'real_estate' | 'restaurant' | 'agency' | 'other' | null
          role?: string | null
          country?: string | null
          monthly_revenue?: string | null
          team_size?: string | null
          biggest_challenge?: string | null
          dodo_customer_id?: string | null
          onboarding_complete?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      subscriptions: {
        Row: SubscriptionRow
        Insert: {
          id?: string
          profile_id?: string | null
          clerk_user_id: string
          dodo_subscription_id?: string | null
          dodo_customer_id?: string | null
          plan?: 'starter' | 'growth' | 'enterprise' | 'audit' | null
          billing?: 'monthly' | 'annual' | 'one_time' | null
          status?: 'active' | 'cancelled' | 'past_due' | 'paused' | 'trialing' | 'pending'
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          amount?: number | null
          currency?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          profile_id?: string | null
          clerk_user_id?: string
          dodo_subscription_id?: string | null
          dodo_customer_id?: string | null
          plan?: 'starter' | 'growth' | 'enterprise' | 'audit' | null
          billing?: 'monthly' | 'annual' | 'one_time' | null
          status?: 'active' | 'cancelled' | 'past_due' | 'paused' | 'trialing' | 'pending'
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          amount?: number | null
          currency?: string
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: ProjectRow
        Insert: {
          id?: string
          profile_id?: string | null
          clerk_user_id: string
          name: string
          type?: string | null
          status?: 'scoping' | 'building' | 'testing' | 'deploying' | 'live' | 'paused' | 'completed'
          description?: string | null
          deployment_date?: string | null
          go_live_date?: string | null
          notes?: string | null
          health?: 'healthy' | 'warning' | 'issue'
          metric_label_1?: string | null
          metric_value_1?: string | null
          metric_label_2?: string | null
          metric_value_2?: string | null
          metric_label_3?: string | null
          metric_value_3?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          profile_id?: string | null
          clerk_user_id?: string
          name?: string
          type?: string | null
          status?: 'scoping' | 'building' | 'testing' | 'deploying' | 'live' | 'paused' | 'completed'
          description?: string | null
          deployment_date?: string | null
          go_live_date?: string | null
          notes?: string | null
          health?: 'healthy' | 'warning' | 'issue'
          metric_label_1?: string | null
          metric_value_1?: string | null
          metric_label_2?: string | null
          metric_value_2?: string | null
          metric_label_3?: string | null
          metric_value_3?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      contact_submissions: {
        Row: ContactSubmissionRow
        Insert: {
          id?: string
          name: string
          email: string
          business_name?: string | null
          industry?: string | null
          plan?: string | null
          message?: string | null
          source?: string | null
          status?: 'new' | 'read' | 'replied' | 'converted' | 'not_a_fit'
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          business_name?: string | null
          industry?: string | null
          plan?: string | null
          message?: string | null
          source?: string | null
          status?: 'new' | 'read' | 'replied' | 'converted' | 'not_a_fit'
          notes?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
