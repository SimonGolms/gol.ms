import { useEffect, useState } from 'react';

import { Cursor } from './Cursor';

import styles from './TypeWriterText.module.css';

export const TypeWriterText = ({ children, duration, isActive = false, rotateSpeed }: TProps) => {
  const [isWriting, setIsWriting] = useState(true);

  useEffect(() => {
    if (!isActive) {
      return undefined;
    }
    const timeout = setTimeout(() => setIsWriting(false), duration + rotateSpeed - 100);

    return () => {
      clearTimeout(timeout);
      setIsWriting(true);
    };
  }, [isActive, duration, rotateSpeed]);

  const status = !isActive ? styles.hidden : isWriting ? styles.write : styles.delete;

  return (
    <>
      <div className={`${styles.text} ${status}`} style={{ animationDuration: `${duration}ms` }}>
        {children}
      </div>
      {isActive && <Cursor />}
    </>
  );
};

type TProps = {
  children: React.ReactNode;
  duration: number;
  isActive?: boolean;
  rotateSpeed: number; // How long typewriting animation show a full element
};
