'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { markCurrentSection, resetMotion, tick } from '../lib/motion';

/**
 * The page root. Runs the scroll story when the visitor allows motion; with
 * reduced motion on, the pinned scenes turn off and every section reads as a
 * still page. Classes are set on the element directly, so the server HTML
 * stays the same as the first client render.
 */
export function Story({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = ref.current;
    if (!R) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const timers: number[] = [];

    const run = () => {
      const vh = window.innerHeight;
      // 100vw counts the scrollbar; CSS subtracts this so nothing pokes out sideways
      document.documentElement.style.setProperty('--sbw', `${window.innerWidth - document.documentElement.clientWidth}px`);
      markCurrentSection(R, vh);
      const pin = !mq.matches;
      R.classList.toggle('is-pin', pin);
      if (!pin) {
        resetMotion(R);
        R.classList.remove('landed');
        return;
      }
      R.classList.toggle('landed', tick(R, window.innerWidth, vh));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; run(); });
    };

    R.classList.add('is-live');
    mq.addEventListener('change', run);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    run();
    timers.push(window.setTimeout(() => R.classList.add('woven'), 120));
    // pictures that load late change the layout, so measure again
    [400, 1500, 3000].forEach((t) => timers.push(window.setTimeout(onScroll, t)));

    return () => {
      mq.removeEventListener('change', run);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  return <div ref={ref} className="rw">{children}</div>;
}
