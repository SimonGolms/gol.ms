import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createPlayback, type Frame, type FrameOptions } from './createPlayback.ts';

const options: FrameOptions = { charMs: 100, deleteMs: 40, emptyMs: 500, pauseMs: 2000, typoChance: 0 };

function take(playback: { next(): Frame }, count: number) {
  return Array.from({ length: count }, () => playback.next());
}

describe('createPlayback', () => {
  it('types, pauses on, deletes and clears the text', () => {
    const frames = take(createPlayback(['abc'], options), 6);

    assert.deepEqual(
      frames.map(({ value }) => value),
      ['a', 'ab', 'abc', 'ab', 'a', ''],
    );
    assert.deepEqual(frames[2], { delay: options.pauseMs, isTyping: false, value: 'abc' });
    assert.deepEqual(frames[5], { delay: options.emptyMs, isTyping: false, value: '' });
  });

  it('continues with the next text and wraps around after the last one', () => {
    const playback = createPlayback(['a', 'b'], options);
    // Each single-letter text has a typed frame and a cleared frame
    const values = take(playback, 6).map(({ value }) => value);

    assert.deepEqual(values, ['a', '', 'b', '', 'a', '']);
  });

  it('corrects every typo with the intended character', () => {
    const text = 'hello world';
    const frames = take(createPlayback([text], { ...options, typoChance: 1 }), 2 * text.length * 2);
    const typed = frames.slice(0, frames.findIndex(({ value }) => value === text) + 1);

    assert.ok(typed.length > text.length, 'expected typos to add frames');
    for (const [index, { value }] of typed.entries()) {
      const previous = typed[index - 1]?.value ?? '';
      const isTypo = !text.startsWith(value);
      if (isTypo) {
        assert.equal(typed[index + 1].value, previous, `expected "${value}" to be corrected`);
      }
    }
  });

  it('keeps the case of mistyped letters', () => {
    const frames = take(createPlayback(['AB'], { ...options, typoChance: 1 }), 8);

    assert.ok(frames.every(({ value }) => value === value.toUpperCase()));
  });

  it('shows each text as one static frame for reduced motion', () => {
    const playback = createPlayback(['a', 'b'], options, { reducedMotion: true });

    assert.deepEqual(take(playback, 3), [
      { delay: options.pauseMs * 2, isTyping: false, value: 'a' },
      { delay: options.pauseMs * 2, isTyping: false, value: 'b' },
      { delay: options.pauseMs * 2, isTyping: false, value: 'a' },
    ]);
  });

  it('shows an empty line for an empty text or no texts', () => {
    const emptyFrame = { delay: options.emptyMs, isTyping: false, value: '' };

    assert.deepEqual(createPlayback([''], options).next(), emptyFrame);
    assert.deepEqual(createPlayback([], options).next(), emptyFrame);
  });
});
