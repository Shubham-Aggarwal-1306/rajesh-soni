import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('app/globals.css', 'utf8');

describe('stylesheet', () => {
  it('keeps the rules the scroll story depends on', () => {
    for (const sel of ['.rw.is-pin .show{', '.rw.is-pin .show-pin{', '.rw.is-pin .hero{height:200vh}', '.rw.is-pin.landed .frame', '.rw.is-live.woven .hero .stitched-name', ':root.dark .rw{'])
      expect(css, sel).toContain(sel);
  });
  it('points at shipped files, not canvas blobs', () => {
    expect(css).not.toContain('/_blob/');
  });
  it('uses the self-hosted fonts', () => {
    expect(css).not.toMatch(/'Geist'|'Rozha One'|'Jacquard 24'/);
  });
});

describe('page width', () => {
  it('clips sideways overflow so the page never scrolls sideways', () => {
    expect(css).toMatch(/html,body\{overflow-x:clip\}/)
    expect(css).toContain('@supports not (overflow:clip){body{overflow-x:hidden}}')
    // a clip on .rw stops lazy pictures loading in Chrome
    expect(css).not.toContain('.rw{overflow-x:clip}')
  })
  it('never sizes past the scrollbar with a bare 100vw', () => {
    expect(css).not.toMatch(/\(100vw - 1200px\)/)
  })
})

describe('cut-out shadows', () => {
  it('uses one drop-shadow on cut-outs, since two in a row leave light fragments in Chrome', () => {
    const rules = css.split('}').filter((r) => /\.deco|\.weaver img|\.singers-art img/.test(r))
    for (const r of rules) expect(r).not.toMatch(/drop-shadow\([^)]*\)\)?\s*drop-shadow/)
  })
})
