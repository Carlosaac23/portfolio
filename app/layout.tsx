import type { Metadata, Viewport } from 'next';

import { GeistSerif } from 'geist/font/serif';

import Footer from '@/components/footer';

import './globals.css';

const title = 'Carlos Acosta | Software Engineering';
const description =
  'Self-taught developer based in Colombia, building useful software through backend development and working toward AI engineering. Explore my projects and get in touch.';
const url = 'https://carlosaac23.me';
const image = '/app/<static/og-image.png>';
const imageAlt =
  'Carlos Acosta — self-taught developer based in Colombia. Backend development, with a growing focus on AI.';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    'Carlos Acosta',
    'Backend Developer',
    'Software Engineer',
    'TypesScript',
    'JavaScript',
    'React',
    'Go',
    'Golang',
    'AI',
    'Node.js',
    'Python',
    'Next.js',
    'Portfolio',
  ],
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
    url,
    siteName: 'Carlos Acosta',
    images: [
      {
        url: image,
        type: 'image/png',
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: image, alt: imageAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: '#fafafa',
  colorScheme: 'light',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${GeistSerif.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Footer />
      </body>
    </html>
  );
}
