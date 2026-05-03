import type { Metadata } from 'next'
import './globals.css'
import { CustomCursor } from '@/components/layout/CustomCursor'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'The Paradox | Intelligence Agency',
    template: '%s | The Paradox'
  },
  description: 'Building the agentic infrastructure for the next generation of industry leaders. AI-first engineering, vertical automation, and multimodal systems.',
  metadataBase: new URL('https://theparadox.online'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://theparadox.online',
    siteName: 'The Paradox',
    title: 'The Paradox | AI That Works While You Don\'t',
    description: 'Purpose-built AI systems for dental practices, restaurants, real estate teams, and agencies. Stop losing revenue to missed conversations.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'The Paradox — AI Systems' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Paradox | AI Systems That Work While You Don\'t',
    description: 'Purpose-built AI systems that handle every conversation, booking, and follow-up — automatically.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <CustomCursor />
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
