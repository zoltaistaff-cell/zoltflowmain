import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ZoltFlow',
    short_name: 'ZoltFlow',
    description: 'AI Automation for Real Estate — 24/7 Lead Capture & Showing Booking',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0d0b',
    theme_color: '#0f1a14',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
