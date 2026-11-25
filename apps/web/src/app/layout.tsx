import type { Metadata } from 'next';
import './styles.css';

const siteUrl = 'https://shopoasis.ke';
const defaultTitle = 'Oasis Kenya | Thoughtfully chosen everyday style';
const defaultDescription =
  'Discover thoughtfully chosen everyday style at Oasis Kenya. Explore available products, sizes and current prices.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: '%s | Oasis Kenya',
  },
  description: defaultDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    siteName: 'Oasis Kenya',
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    images: [
      {
        url: '/oasis-editorial.jpg',
        width: 1376,
        height: 768,
        alt: 'Oasis — thoughtfully chosen everyday style',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: ['/oasis-editorial.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Oasis',
      url: siteUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Oasis Kenya',
      url: siteUrl,
      inLanguage: 'en-KE',
    },
  ];
  const safeJson = JSON.stringify(structuredData).replace(/</g, '\\u003c');

  return (
    <html lang="en-KE">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />
        {children}
      </body>
    </html>
  );
}
