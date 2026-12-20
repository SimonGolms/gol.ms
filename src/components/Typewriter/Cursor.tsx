import styles from './Cursor.module.css';

type CursorProps = {
  isBlinking: boolean;
};

export function Cursor({ isBlinking }: CursorProps) {
  return <span aria-hidden="true" className={`${styles.cursor} ${isBlinking ? styles.blinking : ''}`} />;
}
