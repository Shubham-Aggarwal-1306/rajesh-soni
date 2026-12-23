import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const home = readFileSync('components/Home.tsx', 'utf8');

describe('section order', () => {
  // Dec 23: "we can move projects above it": the loom and its projects follow the weaver, then the skills show
  it('puts the projects after the weaver and before the skills', () => {
    const at = (id: string) => home.indexOf(`id="${id}"`);
    expect(at('about')).toBeLessThan(at('work'));
    expect(at('work')).toBeLessThan(at('skills'));
    expect(at('skills')).toBeLessThan(at('education'));
  });
});
