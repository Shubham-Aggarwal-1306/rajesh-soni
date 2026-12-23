import { describe, expect, it } from 'vitest';
import { clamp, lerp, smooth } from '../lib/motion';

describe('motion helpers', () => {
  it('clamps to 0..1', () => {
    expect(clamp(-2)).toBe(0);
    expect(clamp(0.4)).toBe(0.4);
    expect(clamp(3)).toBe(1);
  });
  it('eases between two points and holds outside them', () => {
    expect(smooth(0, 0.2, 0.6)).toBe(0);
    expect(smooth(0.4, 0.2, 0.6)).toBeCloseTo(0.5);
    expect(smooth(1, 0.2, 0.6)).toBe(1);
  });
  it('interpolates', () => {
    expect(lerp(10, 20, 0.25)).toBe(12.5);
  });
});
