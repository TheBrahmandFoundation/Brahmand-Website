import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#05080c',
    theme_color: '#7fd96b',
    icons: [
      {
        src: '/brand/brahmand-icon-64.png',
        sizes: '64x64',
        type: 'image/png',
      },
      {
        src: '/brand/brahmand-icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
