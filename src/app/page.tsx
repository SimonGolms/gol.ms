import { Main } from '../components/Main';
import { config } from '../utils/config';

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
      <Main />
    </>
  );
}
