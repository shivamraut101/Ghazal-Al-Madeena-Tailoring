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
  title: 'Ghazal Al Madeena Tailoring & Textile LLC | Luxury Bespoke Tailor in Al Bada\' Dubai',
  description: 'Dubai’s premier house for custom Emirati Kanduras, bespoke executive suits, haute couture Abayas, & imported textiles in Al Bada\'. Call 04 341 5517.',
  keywords: [
    'Ghazal Al Madeena Tailoring',
    'Tailor in Al Bada Dubai',
    'Satwa Tailor',
    'Custom Kandura Dubai',
    'Bespoke Suits Dubai',
    'Abaya Tailor Dubai',
    'Textile Shop Al Bada'
  ],
  authors: [{ name: 'Ghazal Al Madeena Tailoring and Textile LLC' }],
  openGraph: {
    title: 'Ghazal Al Madeena Tailoring & Textile LLC - Al Bada\' Dubai',
    description: 'Premier bespoke tailoring & imported textiles in Al Bada\' Dubai. Traditional Emirati Kanduras, Wool Suits, Abayas, & VIP home measurement service.',
    images: ['/images/hero.png'],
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
    'image': '/images/hero.png',
    'telephone': '04 341 5517',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Al Satwa Road, Al Bada\'',
      'addressLocality': 'Dubai',
      'addressCountry': 'AE'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 25.2155,
      'longitude': 55.2678
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      'opens': '09:00',
      'closes': '22:00'
    },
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
