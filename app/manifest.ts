import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'The Paradox — AI Systems',
    short_name: 'The Paradox',
    description: 'AI systems that work while you don\'t.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07070F',
    theme_color: '#6EE7F7',
    orientation: 'portrait',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
