import { LinkLogoGithub } from './Buttons/LinkLogoGithub';
import { LinkLogoLinkedIn } from './Buttons/LinkLogoLinkedIn';

import styles from './Bar.module.css';

export const Footer = () => {
  return (
    <footer className={styles.bar}>
      <LinkLogoLinkedIn />
      <LinkLogoGithub />
    </footer>
  );
};
