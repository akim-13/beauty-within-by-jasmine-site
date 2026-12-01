import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import CookieConsent from '@/components/CookieConsent';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  // Keyword map (seo/keyword-map.md): brand-first umbrella — training leads (the
  // commercial priority) ahead of treatments + geo. Per-page titles carry the
  // transactional terms.
  title: 'Beauty Within by Jasmine | Microblading Training Academy & Semi-Permanent Makeup | Crowthorne, Berkshire',
  description:
    "ABT-accredited 1:1 microblading and brow training in Crowthorne, Berkshire, from Jasmine Crean, with 15+ years' experience. Plus semi-permanent makeup: microblading, combination brows, lip blush, lash lift and tint.",
  metadataBase: new URL('https://www.beautywithinbyj.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Beauty Within by Jasmine',
    description: '1:1 microblading training & semi-permanent makeup. Crowthorne, Berkshire.',
    type: 'website',
    url: '/',
    siteName: 'Beauty Within by Jasmine',
    locale: 'en_GB',
    images: ['/images/featured-5495.webp'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1C1611',
};

// GA4 (NEXT_PUBLIC_GA_ID) loads only after the visitor accepts cookies: see
// components/CookieConsent.js. Nothing from Google Analytics is in the static HTML.

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Agent-readable site guide (llms.txt). */}
        <link rel="describedby" href="/llms.txt" />
      </head>
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
