import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ghazal-al-madeena.vercel.app'),
  title: 'Ghazal Al Madeena Tailoring | Emirati, Saudi, Kuwaiti Kandura, Suits & Alterations Dubai',
  description: 'Master bespoke tailoring in Al Bada Satwa, Dubai. Custom Emirati Kandura, Saudi & Kuwaiti Kandura, executive suits, blazers, safari suits, Pakistani Shalwar Kameez, & shirt-pant alterations. Call 04 341 5517.',
  keywords: [
    'Ghazal Al Madeena Tailoring',
    'Emirati Kandura Dubai',
    'Saudi Kandura Tailor Dubai',
    'Kuwaiti Kandura Dubai',
    'Men Suits Tailor Al Bada',
    'Custom Blazer Dubai',
    'Safari Suit Tailor Dubai',
    'Pakistani Dress Tailor Dubai',
    'Pakistani Shalwar Kameez Dubai',
    'Shirt Pant Alteration Satwa',
    'Tailor in Al Bada Satwa Dubai'
  ],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'Ghazal Al Madeena Tailoring & Textile LLC - Al Bada Dubai',
    description: 'Premier bespoke tailoring in Al Bada Dubai. Traditional Emirati, Saudi & Kuwaiti Kanduras, Bespoke Suits, Safari Suits, Pakistani Dress & Shirt/Pant Alterations.',
    images: ['/images/logo.webp'],
    type: 'website',
    locale: 'en_AE',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Tailor',
    'name': 'Ghazal Al Madeena Tailoring and Textile LLC',
    'image': '/images/hero.webp',
    'telephone': '04 341 5517',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Al Bada',
      'addressLocality': 'Dubai',
      'addressCountry': 'AE'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 25.2155,
      'longitude': 55.2678
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday', 'Monday', 'Wednesday', 'Thursday'],
        'opens': '09:00',
        'closes': '22:30'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Tuesday'],
        'opens': '09:00',
        'closes': '22:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Friday'],
        'opens': '10:00',
        'closes': '22:00'
      }
    ],
    'priceRange': '$$',
    'currenciesAccepted': 'AED'
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ivory-100 text-charcoal-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
