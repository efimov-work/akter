import type { Metadata, Viewport } from 'next';
import { Onest, Prata } from 'next/font/google';
import Analytics from '@/components/Analytics';
import ChatWidget from '@/components/ChatWidget';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Motion from '@/components/Motion';
import { DESCRIPTION, GOOGLE_VERIFICATION, KEYWORDS, NOINDEX, SITE_NAME, siteOrigin, siteUrl, TITLE, YANDEX_VERIFICATION } from '@/lib/seo';
import './globals.css';
import './site.css';

const prata = Prata({ subsets: ['latin', 'cyrillic'], weight: '400', variable: '--font-prata', display: 'swap' });
const onest = Onest({ subsets: ['latin', 'cyrillic'], weight: ['400', '500'], variable: '--font-onest', display: 'swap' });

const SITE_URL = siteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: { default: TITLE, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  category: 'real estate',
  keywords: KEYWORDS,
  alternates: { canonical: SITE_URL },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION
  },
  robots: NOINDEX
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1
        }
      },
  verification: {
    google: GOOGLE_VERIFICATION,
    yandex: YANDEX_VERIFICATION
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F1417'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${prata.variable} ${onest.variable}`}>
      <body>
        <div className="lp">
          <a className="site-skip" href="#content">К содержанию</a>
          <Header />
          {children}
          <Footer />
          <Motion />
          <ChatWidget />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
