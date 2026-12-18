import type { Metadata } from 'next';
import Link from 'next/link';

import { ThemeToggle } from '../components/ThemeToggle/ThemeToggle';
import { config } from '../config';

import styles from './page.module.css';

export const metadata: Metadata = {
  title: `Page not found | ${config.name}`,
};

export default function NotFound() {
  return (
    <div className={styles.container}>
      <header className={styles.bar}>
        <ThemeToggle />
      </header>
      <main className={styles.content}>
        <h1 className={styles.title}>404</h1>
        <p className={styles.lead}>
          This page does not exist.{' '}
          <Link className={styles.link} href="/">
            Go to the homepage
          </Link>
        </p>
      </main>
      <footer className={styles.bar} />
    </div>
  );
}
