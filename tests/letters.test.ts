import { describe, expect, it } from 'vitest';
import { sectionTitles } from '../lib/letters';

describe('cutout letter tiles', () => {
  it('maps each letter to its cell on the 7 by 4 sprite', () => {
    const a = sectionTitles.ABOUT[0];
    expect(a.x).toBe('0.000%');
    expect(a.y).toBe('0.000%');
    const t = sectionTitles.ABOUT[4];
    // T is letter 19: column 5, row 2
    expect(t.x).toBe('83.333%');
    expect(t.y).toBe('66.667%');
  });

  it('shares one seed across the titles in page order, like the canvas', () => {
    // seed 1 is the first letter of ABOUT, seed 6 the first of SKILLS
    expect(sectionTitles.ABOUT[0].r).toBe('5deg');
    expect(sectionTitles.SKILLS[0].r).toBe('-8deg');
    expect(sectionTitles.SKILLS[0].z).toBe(String(1 + (6 * 7) % 5));
  });

  it('has a tile for every letter of every title', () => {
    for (const [word, tiles] of Object.entries(sectionTitles)) expect(tiles).toHaveLength(word.length);
  });
});
