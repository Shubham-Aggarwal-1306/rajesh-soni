import { render } from '@testing-library/react';
import { beforeAll, describe, expect, it } from 'vitest';
import { Home } from '../components/Home';
import { contact, person } from '../lib/content';

beforeAll(() => {
  window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
});

const page = () => render(<Home />).container;

describe('home page', () => {
  it('never shows a phone number', () => {
    const c = page();
    expect(c.innerHTML).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
    expect(c.innerHTML).not.toMatch(/tel:/i);
  });

  it('keeps placeholders in content but never renders them', () => {
    expect(contact.lead).toContain('[');
    const text = page().textContent ?? '';
    expect(text).not.toMatch(/\[[^\]]*\]/);
    expect(text).toContain('The quickest way to reach me is email.');
  });

  it('hides the resume buttons until there is a resume to link', () => {
    expect(person.resumeUrl).toBeNull();
    expect(page().textContent).not.toContain('Resume (PDF)');
  });

  it('has every scene the scroll story drives', () => {
    const c = page();
    const n = (s: string) => c.querySelectorAll(s).length;
    expect(n('.hero .stage .frame-slot')).toBe(1);
    expect(n('.frame .win .shot')).toBe(2);
    expect(n('#about .weaver img')).toBe(1);
    expect(n('.show .show-pin .skill')).toBe(5);
    expect(n('.proj')).toBe(3);
    expect(n('.proj + .ig')).toBe(3);
    expect(n('.ig')).toBe(5);
    expect(n('.tl')).toBe(2);
    expect(n('.deco')).toBe(9);
    expect(n('.singers-art img')).toBe(1);
  });

  it('points every nav link at a section on the page', () => {
    const c = page();
    const links = [...c.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    expect(links.length).toBeGreaterThan(5);
    for (const a of links) expect(c.querySelector(a.getAttribute('href')!), a.getAttribute('href')!).not.toBeNull();
  });

  it('reads the name and titles as text for screen readers and search', () => {
    const c = page();
    expect(c.querySelector('h1')?.textContent).toBe('Rajesh Soni');
    const h2 = [...c.querySelectorAll('h2')].map((h) => h.textContent);
    expect(h2).toEqual(['About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']);
  });

  it('gives every content image alt text', () => {
    const c = page();
    for (const sel of ['.shot:not(.inside)', '#about .weaver img', '.proj-art img', '.singers-art img'])
      c.querySelectorAll<HTMLImageElement>(sel).forEach((img) => expect(img.alt.length).toBeGreaterThan(20));
  });
});
