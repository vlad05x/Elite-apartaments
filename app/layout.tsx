import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const viewport: Viewport = {
  themeColor: '#0b0b0b',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Dubai Luxury Homes | Buy & Rent Apartments',
    template: '%s | Dubai Luxury Homes'
  },
  description:
    'Discover luxury apartments in Dubai for sale and rent. Prime locations, curated listings, concierge service.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Dubai Luxury Homes',
    description:
      'Discover luxury apartments in Dubai for sale and rent. Prime locations, curated listings, concierge service.',
    type: 'website',
    url: 'https://example.com',
    siteName: 'Dubai Luxury Homes',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1600&auto=format&fit=crop',
        width: 1600,
        height: 900,
        alt: 'Dubai skyline at night',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dubai Luxury Homes',
    description: 'Curated luxury real estate in Dubai',
  },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Dubai Luxury Homes',
    url: 'https://example.com',
    sameAs: [
      'https://www.instagram.com/',
      'https://www.facebook.com/',
      'https://www.linkedin.com/'
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
    brand: {
      '@type': 'Brand',
      name: 'Dubai Luxury Homes',
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <PageTransition>
          {children}
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
