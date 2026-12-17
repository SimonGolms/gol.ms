import { IoLogoLinkedin } from 'react-icons/io5';

import styles from '../Bar.module.css';

export const LinkLogoLinkedIn = () => {
  return (
    <a
      aria-label="Link LinkedIn"
      className={styles.icon}
      href="https://www.linkedin.com/in/simongolms/"
      rel="me noopener noreferrer"
      target="_blank"
    >
      <IoLogoLinkedin />
    </a>
  );
};
