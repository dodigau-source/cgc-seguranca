import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';
import { SiteHeader } from '@/components/sections/site-header';
import { FloatingWhatsApp } from '@/components/floating-whatsapp';
import { SmoothScroll } from '@/components/smooth-scroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Segurança, Climatização e Reformas em São José dos Campos`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'câmeras de segurança São José dos Campos',
    'CFTV SJC',
    'instalação de ar-condicionado São José dos Campos',
    'reformas São José dos Campos',
    'construção civil SJC',
    'alarmes e cercas elétricas',
    'portões automáticos',
    'CGC Segurança e Serviços',
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Segurança e Serviços em São José dos Campos`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'business',
};

export const viewport: Viewport = {
  themeColor: '#0B1B2E',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': site.url,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phoneTel,
  priceRange: '$$',
  image: `${site.url}/icon.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  areaServed: [
    'São José dos Campos',
    'Jacareí',
    'Caçapava',
    'Taubaté',
    'Vale do Paraíba',
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '08:00',
    closes: '18:00',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: site.ratingValue,
    reviewCount: site.reviewCount,
    bestRating: 5,
  },
  knowsAbout: [
    'Câmeras de segurança (CFTV)',
    'Ar-condicionado',
    'Reformas e pisos',
    'Construção civil',
    'Instalações elétricas',
    'Alarmes e cercas elétricas',
    'Portões automáticos',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        {children}
        <FloatingWhatsApp />
        <SmoothScroll />
      </body>
    </html>
  );
}
