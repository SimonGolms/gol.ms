import type { MetadataRoute } from 'next';
import { themeColors } from '../components/Theme/palette';
import { config } from '../config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: themeColors.dark,
    description: config.description,
    display: 'standalone',
    icons: [
      { sizes: 'any', src: '/icons/icon.svg', type: 'image/svg+xml' },
      { sizes: '192x192', src: '/icons/icon-192.png', type: 'image/png' },
      { sizes: '512x512', src: '/icons/icon-512.png', type: 'image/png' },
    ],
    lang: config.locale,
    name: config.siteName,
    short_name: config.name,
    start_url: '/',
    theme_color: themeColors.dark,
  };
}
