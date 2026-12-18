import type { ThemePalette } from './palette.ts';

/** Creates the CSS that applies the palette's background colour to the light and dark theme. */
export function themeStyles({ dark, light }: ThemePalette) {
  return `:root{--color-background:${light}}:root[data-theme='dark']{--color-background:${dark}}`;
}
