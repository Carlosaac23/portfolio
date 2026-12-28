import type { Metadata, Viewport } from 'next';

import { Analytics } from '@vercel/analytics/next';
import { GeistSerif } from 'geist/font/serif/variable';

import Footer from '@/components/footer';

import socialImage from './og-image.png';
import './globals.css';

const title = 'Carlos Acosta | Backend Developer';
const description =
  'Backend Developer in Colombia building APIs and developer tools.  Explore my projects in backend development and my growing focus on AI.';
const url = 'https://www.carlosaac23.me';
const imageAlt = 'Carlos Acosta, Backend Developer, with his illustrated avatar';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: 'Carlos Acosta' }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/',
    siteName: 'Carlos Acosta',
    images: [
      {
        url: socialImage.src,
        type: 'image/png',
        width: socialImage.width,
        height: socialImage.height,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: socialImage.src, alt: imageAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${GeistSerif.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
