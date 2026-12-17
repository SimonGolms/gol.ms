'use client';

import { useTheme } from 'next-themes';
import { IoMoonSharp, IoSunnySharp } from 'react-icons/io5';

import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      aria-label="Toggle Theme"
      className={styles.button}
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      {/* Both icons are rendered and toggled via CSS so the server-rendered markup never mismatches the stored theme */}
      <IoSunnySharp className={styles.sun} />
      <IoMoonSharp className={styles.moon} />
    </button>
  );
}
