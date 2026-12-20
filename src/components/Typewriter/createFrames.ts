export type Frame = {
  value: string;
  /** Time until the next frame, in milliseconds. */
  delay: number;
  /** Whether a key is being pressed, which keeps the cursor from blinking. */
  isTyping: boolean;
};

export type FrameOptions = {
  /** Average time per typed character, in milliseconds. */
  charMs: number;
  /** Time per deleted character, in milliseconds. */
  deleteMs: number;
  /** Time a fully typed text stays visible, in milliseconds. */
  pauseMs: number;
  /** Time the line stays empty before the next text, in milliseconds. */
  emptyMs: number;
  /** Probability per letter of mistyping a neighbouring key and correcting it. */
  typoChance: number;
};

const keyboardRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function neighbourKey(char: string) {
  const lower = char.toLowerCase();
  const row = keyboardRows.find((keys) => keys.includes(lower));
  if (!row) {
    return null;
  }
  const index = row.indexOf(lower);
  const neighbours = [row[index - 1], row[index + 1]].filter(Boolean);
  const key = neighbours[Math.floor(Math.random() * neighbours.length)];

  return char === lower ? key : key.toUpperCase();
}

function keystrokeMs(char: string, charMs: number) {
  const base = randomBetween(charMs * 0.5, charMs * 1.5);
  // Humans hesitate briefly at word and phrase boundaries
  return /[\s,.&]/.test(char) ? base + charMs : base;
}

/** Creates the frames to type, show, delete and clear one text like a human would. */
export function createFrames(text: string, { charMs, deleteMs, emptyMs, pauseMs, typoChance }: FrameOptions): Frame[] {
  if (!text) {
    return [{ delay: emptyMs, isTyping: false, value: '' }];
  }

  const frames: Frame[] = [];

  for (let i = 0; i < text.length; i++) {
    const prefix = text.slice(0, i);
    const typo = i > 0 && Math.random() < typoChance ? neighbourKey(text[i]) : null;
    if (typo) {
      frames.push({ delay: randomBetween(charMs * 2, charMs * 4), isTyping: true, value: prefix + typo });
      frames.push({ delay: keystrokeMs(text[i], charMs), isTyping: true, value: prefix });
    }
    frames.push({ delay: keystrokeMs(text[i + 1] ?? '', charMs), isTyping: true, value: prefix + text[i] });
  }
  frames[frames.length - 1].delay = pauseMs;
  frames[frames.length - 1].isTyping = false;

  for (let length = text.length - 1; length >= 0; length--) {
    frames.push({ delay: deleteMs, isTyping: true, value: text.slice(0, length) });
  }
  frames[frames.length - 1].delay = emptyMs;
  frames[frames.length - 1].isTyping = false;

  return frames;
}
