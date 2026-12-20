import { themeViewport } from '../components/Theme/palette';
import { ThemeRoot } from '../components/Theme/ThemeRoot';
import { config } from '../config';
import { siteMetadata } from '../site/site';
import './globals.css';

export const metadata = siteMetadata();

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
