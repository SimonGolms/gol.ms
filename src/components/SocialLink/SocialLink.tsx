import { IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5';

import styles from './SocialLink.module.css';

const icons = {
  github: IoLogoGithub,
  linkedin: IoLogoLinkedin,
};

type SocialLinkProps = {
  icon: keyof typeof icons;
  label: string;
  url: string;
};

export function SocialLink({ icon, label, url }: SocialLinkProps) {
  const Icon = icons[icon];

  return (
    <a aria-label={label} className={styles.link} href={url} rel="me noopener noreferrer" target="_blank">
      <Icon aria-hidden="true" />
    </a>
  );
}
