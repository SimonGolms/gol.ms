import { SocialLink } from '../components/SocialLink/SocialLink';
import { ThemeToggle } from '../components/Theme/ThemeToggle';
import { Typewriter } from '../components/Typewriter/Typewriter';
import { config } from '../config';
import { serializeJsonLd } from '../site/site';
import styles from './page.module.css';

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd() }} />
      <div className={styles.container}>
        <header className={styles.bar}>
          <ThemeToggle />
        </header>
        <main className={styles.content}>
          <h1 className={styles.title}>{config.heading}</h1>
          <Typewriter texts={config.typewriterTexts} />
        </main>
        <footer className={styles.bar}>
          {config.socialLinks.map((link) => (
            <SocialLink key={link.url} {...link} />
          ))}
        </footer>
      </div>
    </>
  );
}
