'use client';

import { useEffect, useState } from 'react';

import { TypewriterText } from './TypewriterText';

type TypewriterProps = {
  texts: string[];
  /** Time each text is typed out per character, in milliseconds. */
  charMs?: number;
  /** Time a fully typed text stays visible before it is deleted, in milliseconds. */
  pauseMs?: number;
};

export function Typewriter({ texts, charMs = 150, pauseMs = 2000 }: TypewriterProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const duration = texts[index].length * charMs;
    // Time to switch to next text: write + delete + pause
    const timeout = setTimeout(() => setIndex((current) => (current + 1) % texts.length), duration * 2 + pauseMs);

    return () => clearTimeout(timeout);
  }, [texts, index, charMs, pauseMs]);

  return texts.map((text, textIndex) => (
    <TypewriterText
      // Texts may repeat, so the position is the only stable identity
      key={textIndex}
      duration={text.length * charMs}
      isActive={textIndex === index}
      pauseMs={pauseMs}
    >
      {text}
    </TypewriterText>
  ));
}
