'use client';

import { useEffect, useSyncExternalStore } from 'react';

const KEY = 'theme';

// The theme lives on <html class="dark">; components read it from there.
const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => mo.disconnect();
};
const isDark = () => document.documentElement.classList.contains('dark');

/** Follows the device setting until the visitor picks, then remembers the pick. */
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (!localStorage.getItem(KEY)) document.documentElement.classList.toggle('dark', mq.matches);
    };
    mq.addEventListener('change', follow);
    return () => mq.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    const next = !isDark();
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.setItem(KEY, next ? 'dark' : 'light'); } catch { /* private mode */ }
  };

  return (
    <button className="nl theme-t" type="button" aria-pressed={dark} aria-label="Dark mode" onClick={toggle}>
      <span className="th-light">Dark</span>
      <span className="th-dark">Light</span>
    </button>
  );
}

/** Runs before the page paints, so a dark visitor never sees the light page first. */
export const themeScript = `(function(){try{var s=localStorage.getItem('${KEY}');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;
