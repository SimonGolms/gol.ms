import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { toSentence } from './toSentence.ts';

describe('toSentence', () => {
  it('joins the texts with commas', () => {
    assert.equal(toSentence(['A', 'B', 'C']), 'A, B, C');
  });

  it('joins a trailing "... and" text without a comma', () => {
    assert.equal(toSentence(['Developer', 'Tekkie', '... and happy']), 'Developer, Tekkie and happy');
  });

  it('returns an empty string for no texts', () => {
    assert.equal(toSentence([]), '');
  });
});
