import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('favicon', () => {
  const svg = readFileSync('public/favicon.svg', 'utf8');
  it('has no background shape behind the mark', () => {
    expect(svg).not.toMatch(/<rect/);
  });
  it('switches to the ivory mark on dark tabs', () => {
    expect(svg).toContain('@media (prefers-color-scheme:dark)');
    expect(svg).toContain('#F3EEE4');
  });
  it('ships a transparent PNG fallback', () => {
    const png = readFileSync('public/logos/favicon-32.png');
    // PNG colour type 6 = RGBA
    expect(png[25]).toBe(6);
  });
});
