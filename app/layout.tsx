import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { LanguageProvider } from './lib/i18n/LanguageContext';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://sanatan.cc'),
  title: {
    default: 'sanatan.cc — Sanatan Vedic Panchang, Dinacharya & Muhurta App',
    template: '%s | sanatan.cc',
  },
  description:
    'Official website for the Sanatan mobile application — 100% offline, ad-free Vedic Panchang, 24-hour Dinacharya planner, Shubh Muhurta Finder, Festivals, and Sacred Prayers.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'sanatan.cc — Sanatan Vedic Panchang & Dinacharya Mobile App',
    description:
      '100% offline, ad-free Vedic calendar, high-precision astronomical Panchang, and classical Shubh Muhurta discovery app launching soon on Google Play.',
    url: 'https://sanatan.cc',
    siteName: 'sanatan.cc',
    locale: 'en_IN',
    type: 'website',
    images: ['/images/feature-graphic.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'sanatan.cc — Sanatan Vedic Panchang & Dinacharya App',
    description:
      '100% offline, zero-tracker Hindu Dharma companion launching soon on Google Play.',
    images: ['/images/feature-graphic.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://sanatan.cc/#organization',
      name: 'sanatan.cc',
      url: 'https://sanatan.cc',
      logo: 'https://sanatan.cc/images/app-icon.png',
      description:
        'Open-source digital initiative dedicated to authentic Hindu Dharma spiritual texts, high-precision mathematical astrology, and Vedic astronomical ephemeris.',
      email: 'mail@sanatan.cc',
      sameAs: [
        'https://github.com/dhirajnavghare/sanatan.cc',
        'https://github.com/dhirajnavghare/sanatan.cc.react.native',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'mail@sanatan.cc',
        contactType: 'technical support',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://sanatan.cc/#website',
      url: 'https://sanatan.cc',
      name: 'sanatan.cc',
      description:
        'Official website for the Sanatan 100% offline Vedic Panchang, Dinacharya, and Shubh Muhurta mobile app.',
      publisher: {
        '@id': 'https://sanatan.cc/#organization',
      },
      inLanguage: ['en', 'hi'],
    },
    {
      '@type': 'MobileApplication',
      '@id': 'https://sanatan.cc/#app',
      name: 'Sanatan — Vedic Panchang & Dinacharya',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Android',
      url: 'https://sanatan.cc/#closed-testing',
      description:
        '100% offline Vedic Panchang, 24-hour Hindu Day Planner, Shubh Muhurta Finder, Festivals & Vrats, Daily Rashifal, and Sacred Prayers with 108 Japa Mala.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@id': 'https://sanatan.cc/#organization',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
