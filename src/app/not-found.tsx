import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '../components/PageShell/PageShell';
import { config } from '../config';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: `Page not found | ${config.name}`,
};

export default function NotFound() {
  return (
    <PageShell title="404">
      <p className={styles.lead}>
        This page does not exist.{' '}
        <Link className={styles.link} href="/">
          Go to the homepage
        </Link>
      </p>
    </PageShell>
  );
}
