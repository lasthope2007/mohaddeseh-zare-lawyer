import type { MetadataRoute } from 'next';
import settings from '@/data/settings.json';
import { withBase } from '@/lib/urls';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: settings.siteTitle,
    short_name: 'محدثه زارع',
    description: settings.siteDescription,
    lang: 'fa',
    dir: 'rtl',
    start_url: withBase('/'),
    scope: withBase('/'),
    display: 'standalone',
    background_color: '#07130f',
    theme_color: '#07130f',
    icons: [
      {
        src: withBase('/favicons/icon-192.png'),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: withBase('/favicons/icon-512.png'),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
