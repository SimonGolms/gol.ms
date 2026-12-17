import { IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5';

import { SocialLink } from '../components/SocialLink/SocialLink';
import { ThemeToggle } from '../components/ThemeToggle/ThemeToggle';
import { Typewriter } from '../components/Typewriter/Typewriter';
import { config } from '../config';

import styles from './page.module.css';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@id': `${config.canonical}/#person`,
      '@type': 'Person',
      image: `${config.canonical}${config.image}`,
      jobTitle: config.jobTitle,
      name: config.name,
      sameAs: config.sameAs,
      url: `${config.canonical}/`,
    },
    {
      '@id': `${config.canonical}/#website`,
      '@type': 'WebSite',
      author: { '@id': `${config.canonical}/#person` },
      description: config.description,
      inLanguage: config.locale,
      name: config.siteName,
      url: `${config.canonical}/`,
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" to prevent breaking out of the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className={styles.container}>
        <header className={styles.bar}>
          <ThemeToggle />
        </header>
        <main className={styles.content}>
          <h1 className={styles.title}>Hi, I am Simon</h1>
          <Typewriter
            texts={[
              'App & Website Developer',
              'Tekkie',
              'Fan of filter coffee',
              'Photographer',
              'Traveller',
              'Scooter driver',
              'Sportsman',
              'Beer Lover',
              '... and happy',
            ]}
          />
        </main>
        <footer className={styles.bar}>
          <SocialLink icon={IoLogoLinkedin} label="Link LinkedIn" url="https://www.linkedin.com/in/simongolms/" />
          <SocialLink icon={IoLogoGithub} label="Link Github" url="https://github.com/SimonGolms" />
        </footer>
      </div>
    </>
  );
}
