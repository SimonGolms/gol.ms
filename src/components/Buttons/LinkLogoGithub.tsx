import { IoLogoGithub } from 'react-icons/io5';

import styles from '../Bar.module.css';

export const LinkLogoGithub = () => {
  return (
    <a aria-label="Link Github" className={styles.icon} href="https://github.com/SimonGolms" rel="me noopener noreferrer" target="_blank">
      <IoLogoGithub />
    </a>
  );
};
