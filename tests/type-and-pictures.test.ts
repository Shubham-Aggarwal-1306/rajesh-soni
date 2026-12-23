import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hiRes, projects } from '../lib/content';

const layout = readFileSync('app/layout.tsx', 'utf8');
const css = readFileSync('app/globals.css', 'utf8');

describe('type', () => {
  it('pairs Rozha One display with Mukta body, and drops Geist and Jacquard 24', () => {
    expect(layout).toContain('Mukta(');
    expect(layout).toContain('Rozha_One(');
    expect(layout).not.toMatch(/Geist|Jacquard/);
    expect(css).not.toMatch(/--font-geist|--font-jacquard/);
    expect(css).toContain('.rw .name{font-family:var(--font-rozha)');
  });
});

describe('4K pictures', () => {
  it('ships every scene at 1920 and 3840 wide', () => {
    for (const n of ['weaver-cut', 'thread-window', 'singers-cut', ...projects.map((p) => `proj-${p.slug}`)]) {
      for (const f of hiRes(n).split(', ').map((x) => x.split(' ')[0])) expect(existsSync(`public${f}`), f).toBe(true);
    }
    for (const p of projects) expect(p.art.srcSet).toContain('-4k.webp 3840w');
  });
});

describe('phone layout', () => {
  it('centres the column and keeps the header on one line', () => {
    const phone = css.slice(css.lastIndexOf('@media (max-width:820px){'));
    for (const rule of ['.rw .btns{justify-content:center}', '.rw .chips{justify-content:center}', '.rw .ig-flow::before{display:none}', '.rw .timeline::before{display:none}', '.rw .ig-step{align-items:center', 'white-space:nowrap'])
      expect(phone, rule).toContain(rule);
  });
});
