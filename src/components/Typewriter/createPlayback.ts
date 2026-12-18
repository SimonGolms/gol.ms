import { createFrames, type Frame, type FrameOptions } from './createFrames.ts';

export type { Frame, FrameOptions };

type PlaybackEnvironment = {
  /** Shows each text as one static frame instead of typing it. */
  reducedMotion?: boolean;
};

/** Endlessly cycles through the texts; every call to `next` returns the frame to show and how long to show it. */
export function createPlayback(texts: readonly string[], options: FrameOptions, { reducedMotion = false }: PlaybackEnvironment = {}) {
  let frames: Frame[] = [];
  let frameIndex = 0;
  let textIndex = 0;

  return {
    next(): Frame {
      if (frameIndex >= frames.length) {
        const text = texts[textIndex] ?? '';
        frames = reducedMotion ? [{ delay: options.pauseMs * 2, isTyping: false, value: text }] : createFrames(text, options);
        frameIndex = 0;
        textIndex = texts.length ? (textIndex + 1) % texts.length : 0;
      }

      return frames[frameIndex++];
    },
  };
}
