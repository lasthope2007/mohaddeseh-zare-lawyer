import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import RevealObserver from '@/components/layout/RevealObserver';
import { navigation, profile, settings } from '@/lib/settings';
import { SITE_URL, withBase } from '@/lib/urls';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: settings.siteTitleLong,
    template: '%s',
  },
  description: settings.siteDescription,
  applicationName: settings.siteTitle,
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
  icons: {
    icon: [
      { url: withBase('/favicon.ico'), sizes: '32x32' },
      { url: withBase('/favicons/favicon-32x32.png'), type: 'image/png', sizes: '32x32' },
      { url: withBase('/favicons/favicon-16x16.png'), type: 'image/png', sizes: '16x16' },
      { url: withBase('/favicons/icon-192.png'), type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: withBase('/favicons/apple-touch-icon.png'), sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#07130f',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main">
          پرش به محتوای اصلی
        </a>
        <Header
          items={navigation}
          brandName={profile.name}
          brandTitle={profile.title}
          phoneIntl={settings.phoneIntl}
          phoneDisplay={settings.phoneDisplay}
          instagram={settings.instagram}
          instagramUrl={settings.instagramUrl}
          location={settings.location}
        />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
