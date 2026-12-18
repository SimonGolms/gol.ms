import { ThemeToggle } from '../Theme/ThemeToggle';
import styles from './PageShell.module.css';

type PageShellProps = {
  children: React.ReactNode;
  title: string;
  footer?: React.ReactNode;
};

export function PageShell({ children, footer, title }: PageShellProps) {
  return (
    <div className={styles.container}>
      <header className={styles.bar}>
        <ThemeToggle />
      </header>
      <main className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </main>
      <footer className={styles.bar}>{footer}</footer>
    </div>
  );
}
