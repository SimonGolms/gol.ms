'use client';

import { useEffect, useState } from 'react';

import { TypeWriterText } from './TypeWriterText';

export const TypeWriter = ({ data, rotateSpeed = 2000, typeSpeed = 150 }: TProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const duration = data[index].length * typeSpeed;
    // Time to switch to next text: write + delete + pause
    const timeout = setTimeout(
      () => {
        setIndex((current) => (current + 1) % data.length);
      },
      duration * 2 + rotateSpeed,
    );

    return () => clearTimeout(timeout);
  }, [data, index, rotateSpeed, typeSpeed]);

  return data.map((text, dataIndex) => (
    <TypeWriterText
      // Texts may repeat, so the position is the only stable identity
      key={dataIndex}
      duration={text.length * typeSpeed}
      isActive={dataIndex === index}
      rotateSpeed={rotateSpeed}
    >
      {text}
    </TypeWriterText>
  ));
};

type TProps = {
  data: string[];
  rotateSpeed?: number; // How long typewriting animation show a full element
  typeSpeed?: number; // Speed of typewriting animation.
};
