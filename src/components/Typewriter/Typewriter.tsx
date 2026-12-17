'use client';

import { useEffect, useState } from 'react';

import { createFrames, type Frame } from './createFrames';
import { Cursor } from './Cursor';

import styles from './Typewriter.module.css';

type TypewriterProps = {
  texts: string[];
  /** Average time per typed character, in milliseconds. */
  charMs?: number;
  /** Time per deleted character, in milliseconds. */
  deleteMs?: number;
  /** Time the line stays empty before the next text, in milliseconds. */
  emptyMs?: number;
  /** Time a fully typed text stays visible before it is deleted, in milliseconds. */
  pauseMs?: number;
  /** Probability per letter of mistyping a neighbouring key and correcting it. */
  typoChance?: number;
};

/** Joins the texts into one readable sentence, e.g. "A, B and happy" for ["A", "B", "... and happy"]. */
function toSentence(texts: string[]) {
  return texts
    .map((text) => text.replace(/^\.{3}\s*/, ''))
    .reduce((sentence, text) => (sentence ? `${sentence}${text.startsWith('and ') ? ' ' : ', '}${text}` : text), '');
}

export function Typewriter({ texts, charMs = 120, deleteMs = 45, emptyMs = 500, pauseMs = 2000, typoChance = 0.04 }: TypewriterProps) {
  const [frame, setFrame] = useState<Pick<Frame, 'isTyping' | 'value'>>({ isTyping: false, value: '' });

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frames: Frame[] = [];
    let frameIndex = 0;
    let textIndex = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const showNextFrame = () => {
      if (frameIndex >= frames.length) {
        const text = texts[textIndex];
        frames = isReducedMotion
          ? [{ delay: pauseMs * 2, isTyping: false, value: text }]
          : createFrames(text, { charMs, deleteMs, emptyMs, pauseMs, typoChance });
        frameIndex = 0;
        textIndex = (textIndex + 1) % texts.length;
      }
      const next = frames[frameIndex++];
      setFrame(next);
      timeout = setTimeout(showNextFrame, next.delay);
    };
    showNextFrame();

    return () => clearTimeout(timeout);
  }, [texts, charMs, deleteMs, emptyMs, pauseMs, typoChance]);

  return (
    <>
      <p className="sr-only">{toSentence(texts)}</p>
      <p aria-hidden="true" className={styles.typewriter}>
        {frame.value}
        <Cursor isBlinking={!frame.isTyping} />
      </p>
    </>
  );
}
