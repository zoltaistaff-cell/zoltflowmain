import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { ToastProvider } from '@/components/ui/toast-stack'
import { CommandPalette } from '@/components/command-palette'
import { CONTACT_EMAIL, CORE_SOLUTIONS, SITE_URL } from '@/lib/content'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ZoltFlow | Intelligent Automation for High-Value Businesses',
    template: '%s | ZoltFlow',
  },
  description:
    'ZoltFlow builds AI workflow automation that responds to inquiries, qualifies opportunities, automates follow-ups, and reduces administrative work for high-value businesses.',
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
    title: 'ZoltFlow | Intelligent Automation for High-Value Businesses',
    description:
      'AI systems for inquiry handling, lead qualification, follow-up, appointment coordination, and CRM workflows across real estate, advisory, lending, insurance, and luxury firms.',
    images: [
      {
        url: '/logo.png',
        width: 576,
        height: 576,
        alt: 'ZoltFlow brand mark',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'ZoltFlow | Intelligent Automation for High-Value Businesses',
    description:
      'AI workflow automation that handles inquiries, qualifies opportunities, and reduces administrative work for high-value businesses.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F2EB' },
    { media: '(prefers-color-scheme: dark)', color: '#090909' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'ZoltFlow',
      description:
        'Business workflow automation for high-value service firms across real estate, wealth management, mortgage, insurance, investment, luxury, and professional services.',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'ZoltFlow',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: CONTACT_EMAIL,
      description:
        'ZoltFlow builds business workflow automation systems for inquiry handling, qualification, follow-up, appointment coordination, and CRM operations. It does not provide financial, investment, lending, or regulated professional advice.',
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${SITE_URL}/#services`,
      name: 'ZoltFlow Automation Solutions',
      itemListElement: CORE_SOLUTIONS.map((solution) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: solution.title,
          description: solution.summary,
          provider: { '@id': `${SITE_URL}/#organization` },
        },
      })),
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
      className={`${geistSans.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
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
