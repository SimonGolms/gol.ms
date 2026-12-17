import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';

import { config } from '../utils/config';

import './globals.css';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  description: config.description,
  metadataBase: new URL(config.canonical),
  openGraph: {
    description: config.description,
    locale: config.locale,
    siteName: config.siteName,
    title: config.title,
    type: 'website',
    url: '/',
  },
  title: config.title,
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: '#d4d4d4', media: '(prefers-color-scheme: light)' },
    { color: '#141414', media: '(prefers-color-scheme: dark)' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // next-themes sets data-theme on <html> before hydration
    <html suppressHydrationWarning lang="en">
      <body>
        <ThemeProvider attribute="data-theme" disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
