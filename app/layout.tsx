import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { ToastProvider } from '@/components/ui/toast-stack'
import { CommandPalette } from '@/components/command-palette'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const spaceGrotesk = Space_Grotesk({
  variable: '--font-heading',
  subsets: ['latin'],
})

const SITE_URL = 'https://www.zoltflow.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ZoltFlow | AI Automation for Real Estate',
    template: '%s | ZoltFlow',
  },
  description:
    'ZoltFlow deploys AI systems that answer every inquiry 24/7, qualify leads, schedule showings, and follow up automatically — so real estate teams close more deals without missing a single call.',
  icons: {
    icon: [
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'ZoltFlow',
    title: 'ZoltFlow | AI Automation for Real Estate',
    description:
      'AI-powered lead capture, showing scheduling, and follow-up automation built for real estate professionals. Never miss another inquiry.',
    images: [
      {
        url: '/logo.png',
        width: 576,
        height: 576,
        alt: 'ZoltFlow — AI Automation for Real Estate',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'ZoltFlow | AI Automation for Real Estate',
    description:
      'AI-powered lead capture, showing scheduling, and follow-up automation built for real estate professionals. Never miss another inquiry.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export const viewport: Viewport = {
  themeColor: '#111112',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'ZoltFlow',
      alternateName: ['ZoltFlow AI', 'ZoltFlow Real Estate AI'],
      description:
        'AI automation and lead-management systems for real estate and property businesses.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'ZoltFlow',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/logo.png`,
      email: 'zolt.ai.staff@gmail.com',
      description:
        'ZoltFlow provides AI automation and lead-management systems for real estate and property businesses. Our AI answers inquiries 24/7, qualifies leads, schedules showings, and follows up automatically.',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider>
          <ToastProvider>
            {children}
            <CommandPalette />
          </ToastProvider>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
