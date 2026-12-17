import { ToggleTheme } from './Buttons/ToggleTheme';

import styles from './Bar.module.css';

export const Header = () => {
  return (
    <header className={styles.bar}>
      <ToggleTheme />
    </header>
  );
};
