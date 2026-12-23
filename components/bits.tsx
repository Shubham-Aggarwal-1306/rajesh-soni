import type { CSSProperties, ReactNode } from 'react';
import { sectionTitles, type Title } from '../lib/letters';

/** Inline style that also takes CSS custom properties such as --r. */
export const css = (o: Record<string, string | number>) => o as CSSProperties;

type Themed = { light: string; dark?: string };

/** An image with an optional dark-mode twin; CSS shows the one for the current theme. */
export function ThemedImg({ src, alt = '', className, ...rest }: { src: Themed; alt?: string; className?: string } & Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'>) {
  if (!src.dark) return <img src={src.light} alt={alt} className={className} {...rest} />;
  const cls = (t: string) => [className, t].filter(Boolean).join(' ');
  return (
    <>
      <img src={src.light} alt={alt} className={cls('th-light')} {...rest} />
      <img src={src.dark} alt={alt} className={cls('th-dark')} {...rest} />
    </>
  );
}

/** A big section title in cutout cloth letters, read out as plain text. */
export function CutoutTitle({ word, label }: { word: Title; label: string }) {
  return (
    <h2 className="ct">
      <span className="sr">{label}</span>
      <span className="ct-row" aria-hidden="true">
        {sectionTitles[word].map((l, i) => (
          <i key={i} className="lt" style={css({ '--x': l.x, '--y': l.y, '--r': l.r, '--dy': l.dy, '--s': l.s, '--z': l.z })} />
        ))}
      </span>
    </h2>
  );
}

export type Deco = { b: number; z: number; r: number; s: number; at: Record<string, string> };

/** Real shirt buttons sewn into the empty side margins. */
export function Decos({ list }: { list: Deco[] }) {
  return (
    <>
      {list.map((d, i) => (
        <i key={i} className="deco" aria-hidden="true" data-s={d.s} style={css({ '--b': d.b, '--z': d.z + 'px', '--r': d.r + 'deg', ...d.at })} />
      ))}
    </>
  );
}

export function Button({ href, kind, children }: { href: string; kind: 'primary' | 'secondary'; children: ReactNode }) {
  return (
    <a className={`btn btn-${kind}`} href={href}>
      <span className="lbl">{children}</span>
    </a>
  );
}
