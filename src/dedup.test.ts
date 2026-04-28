import { describe, expect, it } from 'vitest';
import { removeConsecutiveDupes } from './dedup.js';

describe('removeConsecutiveDupes', () => {
  it('removes a single pair of consecutive duplicates', () => {
    const a = [1, 1, 2];
    const len = removeConsecutiveDupes(a);
    expect(len).toBe(2);
    expect(a.slice(0, len)).toEqual([1, 2]);
  });

  it('returns the array unchanged when no duplicates', () => {
    const a = [1, 2, 3];
    const len = removeConsecutiveDupes(a);
    expect(len).toBe(3);
    expect(a.slice(0, len)).toEqual([1, 2, 3]);
  });

  it('handles an empty array', () => {
    const a: number[] = [];
    expect(removeConsecutiveDupes(a)).toBe(0);
  });
});
