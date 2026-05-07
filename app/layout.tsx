import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor } from '@/components/layout/CustomCursor'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner'
import { CrispChat } from '@/components/chat/CrispChat'
import { SocialFloat } from '@/components/ui/SocialFloat'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Viewport } from 'next'
import { JsonLd } from '@/components/seo/JsonLd'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { MicrosoftClarity } from '@/components/analytics/MicrosoftClarity'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "The Paradox",
  "alternateName": "theparadox.online",
  "url": "https://theparadox.online",
  "logo": "https://theparadox.online/logo.png",
  "description": "The Paradox builds custom AI systems for small and medium businesses — AI voice receptionists, lead re-engagement automation, multi-agent workflows, and intelligent business communication systems. Deployed in 48 hours.",
  "founder": {
    "@type": "Person",
    "name": "Ramakant Kaushik",
    "jobTitle": "AI Systems Builder",
    "url": "https://theparadox.online/about"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "rkaus@theparadox.online",
    "contactType": "customer service",
    "availableLanguage": "English"
  },
  "areaServed": ["US", "GB", "CA", "AU", "IN"],
  "priceRange": "$$",
  "knowsAbout": [
    "AI automation", "LangChain", "LangGraph", "n8n", "Make.com",
    "Twilio", "OpenAI", "Claude", "Business process automation",
    "AI voice agents", "Lead re-engagement", "Appointment automation"
  ],
  "sameAs": [
    "https://linkedin.com/in/ramakant-kaushik-933355208/"
  ]
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://theparadox.online'),
  title: {
    default: 'The Paradox | AI Systems That Work While You Don\'t',
    template: '%s | The Paradox',
  },
  description: 'The Paradox builds AI systems that handle conversations, bookings, follow-ups, and lead reactivation for businesses that are tired of losing revenue to things that should have been automated. Built by Ramakant Kaushik.',
  keywords: ['AI systems', 'AI automation', 'AI receptionist', 'dental AI', 'restaurant AI', 'real estate AI', 'Ramakant Kaushik', 'The Paradox', 'LangChain', 'multi-agent AI'],
  authors: [{ name: 'Ramakant Kaushik', url: 'https://theparadox.online' }],
  creator: 'Ramakant Kaushik',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://theparadox.online',
    siteName: 'The Paradox',
    title: 'The Paradox | AI Systems That Work While You Don\'t',
    description: 'Purpose-built AI infrastructure for businesses that are tired of losing revenue to missed calls, dead leads, and manual processes.',
    images: [
      {
        url: '/og?title=AI+That+Works.+While+You+Don%27t.&subtitle=Custom+AI+systems+deployed+in+48+hours.',
        width: 1200,
        height: 630,
        alt: 'The Paradox — AI Systems That Work While You Don\'t',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Paradox | AI Systems That Work While You Don\'t',
    description: 'Purpose-built AI infrastructure. Built by Ramakant Kaushik.',
    images: ['/og?title=AI+That+Works.+While+You+Don%27t.'],
    creator: '@ramakantkaushik',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'ADD_YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE_HERE',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: '#6EE7F7',
          colorBackground: '#07070F',
          colorInputBackground: '#0D0D1A',
          colorInputText: '#F0F4FF',
          colorTextOnPrimaryBackground: '#07070F',
          colorText: '#F0F4FF',
          colorTextSecondary: '#8B91AA',
          borderRadius: '12px',
          fontFamily: 'Satoshi, sans-serif',
        },
        elements: {
          card: {
            backgroundColor: '#0D0D1A',
            border: '1px solid rgba(255,255,255,0.06)',
            boxShadow: '0 0 0 1px rgba(110,231,247,0.06)',
          },
          formButtonPrimary: {
            background: 'linear-gradient(135deg, #6EE7F7 0%, #22D3EE 100%)',
            color: '#07070F',
            fontWeight: 700,
            fontFamily: 'Satoshi, sans-serif',
          },
          headerTitle: {
            fontFamily: 'Clash Display, sans-serif',
            color: '#F0F4FF',
          },
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <JsonLd data={ORGANIZATION_SCHEMA} />
        </head>
        <body>
          <a href="#main-content" className="skip-to-content">Skip to main content</a>
          <CustomCursor />
          <LoadingScreen />
          <Navbar />
          <main id="main-content" role="main">{children}</main>
          <Footer />
          <ScrollToTop />
          <CookieConsentBanner />
          <CrispChat />
          <SocialFloat />
          <Analytics />
          <SpeedInsights />
          <GoogleAnalytics />
          <MicrosoftClarity />
        </body>
      </html>
    </ClerkProvider>
  )
}
