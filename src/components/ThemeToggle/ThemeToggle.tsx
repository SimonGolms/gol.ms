'use client';

import { useTheme } from 'next-themes';
import { IoMoonSharp, IoSunnySharp } from 'react-icons/io5';

import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button className={styles.button} type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      {/* Both variants are rendered and toggled via CSS so the server-rendered markup never mismatches the stored theme */}
      <span className={styles.toLight}>
        <IoSunnySharp aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className={styles.toDark}>
        <IoMoonSharp aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
