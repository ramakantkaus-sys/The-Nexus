import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  businessType: z.enum(['dental', 'restaurant', 'real-estate', 'agency', 'other']),
  revenueRange: z.enum(['<50k', '50k-200k', '200k-1m', '1m+']).optional(),
  message: z.string().min(20, 'Please tell me a bit more (min 20 characters)').max(2000),
  source: z.enum(['google', 'linkedin', 'referral', 'other']).optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
