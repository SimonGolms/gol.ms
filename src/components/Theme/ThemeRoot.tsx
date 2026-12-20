import { ThemeProvider } from 'next-themes';
import { themeColors } from './palette';
import { ThemeColor } from './ThemeColor';
import { themeStyles } from './themeStyles';

/** Provides the selected theme and applies its colours to the page and the browser UI. */
export function ThemeRoot({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" disableTransitionOnChange>
      <style dangerouslySetInnerHTML={{ __html: themeStyles(themeColors) }} />
      <ThemeColor />
      {children}
    </ThemeProvider>
  );
}
