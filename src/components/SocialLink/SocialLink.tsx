import type { IconType } from 'react-icons';

import styles from './SocialLink.module.css';

type SocialLinkProps = {
  icon: IconType;
  label: string;
  url: string;
};

export function SocialLink({ icon: Icon, label, url }: SocialLinkProps) {
  return (
    <a aria-label={label} className={styles.link} href={url} rel="me noopener noreferrer" target="_blank">
      <Icon />
    </a>
  );
}
