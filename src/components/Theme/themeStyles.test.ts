import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { themeStyles } from './themeStyles.ts';

describe('themeStyles', () => {
  it('sets the background colour per theme', () => {
    assert.equal(
      themeStyles({ dark: '#111', light: '#eee' }),
      ":root{--color-background:#eee}:root[data-theme='dark']{--color-background:#111}",
    );
  });
});
