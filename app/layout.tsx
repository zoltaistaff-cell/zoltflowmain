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
    'ZoltFlow designs real estate inquiry-to-qualification-to-handoff workflows for buyer, leasing, and showing teams. Request a briefing to scope your stack.',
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
      'Real estate lead qualification, showing coordination, and human-handoff workflows scoped to your team’s existing CRM and calendar.',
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
      'Real estate lead qualification, showing coordination, and human-handoff workflows scoped to your team’s existing CRM and calendar.',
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
        'ZoltFlow designs inquiry-to-qualification-to-handoff automation workflows for real estate buyer, leasing, and showing operations, scoped per team.',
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
