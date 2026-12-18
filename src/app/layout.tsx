import type { Metadata } from 'next';
import { themeViewport } from '../components/Theme/palette';
import { ThemeRoot } from '../components/Theme/ThemeRoot';
import { config } from '../config';
import './globals.css';

const ogImage = {
  alt: config.title,
  height: 630,
  type: 'image/jpeg',
  url: '/assets/images/opengraph-image.jpg',
  width: 1200,
};

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  description: config.description,
  icons: {
    apple: { sizes: '180x180', type: 'image/png', url: '/icons/icon-180.png' },
    icon: [
      { sizes: '48x48', type: 'image/x-icon', url: '/favicon.ico' },
      { sizes: 'any', type: 'image/svg+xml', url: '/icons/icon.svg' },
      { sizes: '16x16', type: 'image/png', url: '/icons/icon-16.png' },
      { sizes: '32x32', type: 'image/png', url: '/icons/icon-32.png' },
    ],
  },
  metadataBase: new URL(config.canonical),
  openGraph: {
    description: config.description,
    images: [ogImage],
    locale: config.locale,
    siteName: config.siteName,
    title: config.title,
    type: 'website',
    url: '/',
  },
  title: config.title,
  twitter: {
    card: 'summary_large_image',
    description: config.description,
    images: [ogImage],
    title: config.title,
  },
};

export const viewport = themeViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes sets data-theme on <html> before hydration
    <html suppressHydrationWarning lang={config.locale}>
      <body>
        <ThemeRoot>{children}</ThemeRoot>
      </body>
    </html>
  );
}
