import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { createFrames, type FrameOptions } from './createFrames.ts';

const options: FrameOptions = { charMs: 100, deleteMs: 40, emptyMs: 500, pauseMs: 2000, typoChance: 0 };

describe('createFrames', () => {
  it('types, pauses on, deletes and clears the text', () => {
    const frames = createFrames('abc', options);

    assert.deepEqual(
      frames.map(({ value }) => value),
      ['a', 'ab', 'abc', 'ab', 'a', ''],
    );
    assert.deepEqual(frames[2], { delay: options.pauseMs, isTyping: false, value: 'abc' });
    assert.deepEqual(frames.at(-1), { delay: options.emptyMs, isTyping: false, value: '' });
  });

  it('corrects every typo with the intended character', () => {
    const frames = createFrames('hello world', { ...options, typoChance: 1 });
    const typed = frames.slice(0, frames.findIndex(({ value }) => value === 'hello world') + 1);

    assert.ok(typed.length > 'hello world'.length, 'expected typos to add frames');
    for (const [index, { value }] of typed.entries()) {
      const previous = typed[index - 1]?.value ?? '';
      const isTypo = !'hello world'.startsWith(value);
      if (isTypo) {
        assert.equal(typed[index + 1].value, previous, `expected "${value}" to be corrected`);
      }
    }
  });

  it('keeps the case of mistyped letters', () => {
    const frames = createFrames('AB', { ...options, typoChance: 1 });

    assert.ok(frames.every(({ value }) => value === value.toUpperCase()));
  });

  it('returns a single empty frame for an empty text', () => {
    assert.deepEqual(createFrames('', options), [{ delay: options.emptyMs, isTyping: false, value: '' }]);
  });
});
