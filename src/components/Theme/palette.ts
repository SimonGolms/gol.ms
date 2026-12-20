import type { Viewport } from 'next';

export type ThemePalette = Record<'dark' | 'light', string>;

/** Page background per theme, the single source for the CSS variable, the browser UI and the manifest. */
export const themeColors: ThemePalette = { dark: '#141414', light: '#d4d4d4' };

export const themeViewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: themeColors.light, media: '(prefers-color-scheme: light)' },
    { color: themeColors.dark, media: '(prefers-color-scheme: dark)' },
  ],
};
