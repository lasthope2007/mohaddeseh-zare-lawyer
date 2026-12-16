import settings from '../data/settings.json';
import { withBase, BASE } from '../lib/urls';

export const GET = () => {
  const manifest = {
    name: settings.siteTitle,
    short_name: 'محدثه زارع',
    description: settings.siteDescription,
    lang: 'fa',
    dir: 'rtl',
    start_url: withBase('/'),
    scope: BASE || '/',
    display: 'standalone',
    background_color: '#081120',
    theme_color: '#0c1930',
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
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
