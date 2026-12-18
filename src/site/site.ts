import type { Metadata, MetadataRoute } from 'next';
import { config } from '../config.ts';

/** Resolves a path against the canonical URL, e.g. `/` to `https://gol.ms/`. */
export function absoluteUrl(path = '/') {
  return new URL(path, config.canonical).href;
}

export function jsonLd() {
  const person = `${absoluteUrl()}#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': person,
        '@type': 'Person',
        image: absoluteUrl(config.image),
        jobTitle: config.jobTitle,
        name: config.name,
        sameAs: config.sameAs,
        url: absoluteUrl(),
      },
      {
        '@id': `${absoluteUrl()}#website`,
        '@type': 'WebSite',
        author: { '@id': person },
        description: config.description,
        inLanguage: config.locale,
        name: config.siteName,
        url: absoluteUrl(),
      },
    ],
  };
}

/** Serializes the JSON-LD for an inline script tag, escaping "<" so it cannot break out of the tag. */
export function serializeJsonLd() {
  return JSON.stringify(jsonLd()).replace(/</g, '\\u003c');
}

export function siteMetadata(): Metadata {
  const ogImage = { alt: config.title, type: 'image/jpeg', ...config.ogImage };

  return {
    alternates: { canonical: '/' },
    description: config.description,
    icons: {
      apple: { sizes: '180x180', type: 'image/png', url: '/icons/icon-180.png' },
      icon: [
        { sizes: '48x48', type: 'image/x-icon', url: '/favicon.ico' },
        { sizes: 'any', type: 'image/svg+xml', url: '/icons/icon.svg' },
        { sizes: '16x16', type: 'image/png', url: '/icons/icon-16.png' },
        { sizes: '32x32', type: 'image/png', url: '/icons/icon-32.png' },
      ],
    },
    metadataBase: new URL(config.canonical),
    openGraph: {
      description: config.description,
      images: [ogImage],
      locale: config.locale,
      siteName: config.siteName,
      title: config.title,
      type: 'website',
      url: '/',
    },
    title: config.title,
    twitter: {
      card: 'summary_large_image',
      description: config.description,
      images: [ogImage],
      title: config.title,
    },
  };
}

/** Creates the web manifest; `color` is used for both the splash background and the browser UI. */
export function siteManifest(color: string): MetadataRoute.Manifest {
  return {
    background_color: color,
    description: config.description,
    display: 'standalone',
    icons: [
      { sizes: 'any', src: '/icons/icon.svg', type: 'image/svg+xml' },
      { sizes: '192x192', src: '/icons/icon-192.png', type: 'image/png' },
      { sizes: '512x512', src: '/icons/icon-512.png', type: 'image/png' },
    ],
    lang: config.locale,
    name: config.siteName,
    short_name: config.name,
    start_url: '/',
    theme_color: color,
  };
}
