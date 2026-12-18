'use client';

import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { themeColors } from './palette';

/** Points the browser UI colour at the selected theme instead of the system colour scheme. */
export function ThemeColor() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (resolvedTheme !== 'dark' && resolvedTheme !== 'light') {
      return;
    }
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = themeColors[resolvedTheme];
    }
  }, [resolvedTheme]);

  return null;
}
