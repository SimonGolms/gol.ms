import { useEffect, useState } from 'react';

import { Cursor } from './Cursor';

import styles from './TypewriterText.module.css';

type TypewriterTextProps = {
  children: React.ReactNode;
  /** Duration of the write and delete animation, in milliseconds. */
  duration: number;
  isActive?: boolean;
  /** Time the fully typed text stays visible, in milliseconds. */
  pauseMs: number;
};

export function TypewriterText({ children, duration, isActive = false, pauseMs }: TypewriterTextProps) {
  const [isWriting, setIsWriting] = useState(true);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }
    const timeout = setTimeout(() => setIsWriting(false), duration + pauseMs - 100);

    return () => {
      clearTimeout(timeout);
      setIsWriting(true);
    };
  }, [isActive, duration, pauseMs]);

  const status = !isActive ? styles.hidden : isWriting ? styles.write : styles.delete;

  return (
    <>
      <span className={`${styles.text} ${status}`} style={{ animationDuration: `${duration}ms` }}>
        {children}
      </span>
      {isActive && <Cursor />}
    </>
  );
}
