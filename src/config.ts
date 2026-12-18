const socialLinks = [
  { icon: 'linkedin', label: 'LinkedIn profile', url: 'https://www.linkedin.com/in/simongolms/' },
  { icon: 'github', label: 'GitHub profile', url: 'https://github.com/SimonGolms' },
] as const;

export const config = {
  canonical: 'https://gol.ms',
  description:
    'Simon Golms – App & Website Developer building modern web and mobile apps. Tekkie, photographer, traveller and filter-coffee fan.',
  heading: 'Hi, I am Simon',
  image: '/assets/images/simon-golms.jpg',
  jobTitle: 'App & Website Developer',
  locale: 'en',
  name: 'Simon Golms',
  sameAs: socialLinks.map(({ url }) => url),
  siteName: 'Simon Golms | App & Website Developer',
  socialLinks,
  /** Page background per theme, also used for the browser UI. Keep in sync with globals.css. */
  themeColors: { dark: '#141414', light: '#d4d4d4' },
  title: 'Simon Golms | App & Website Developer',
  typewriterTexts: [
    'App & Website Developer',
    'Tekkie',
    'Fan of filter coffee',
    'Photographer',
    'Traveller',
    'Scooter driver',
    'Sportsman',
    'Beer lover',
    '... and happy',
  ],
};
