// Cutout cloth letters for the big section titles. Each letter is a cell of the
// 7 by 4 sprite, tipped and lifted a little so the word reads as a ransom note.
export type Tile = { x: string; y: string; r: string; dy: string; s: string; z: string };

const rots = [-7, 5, -3, 8, -5.5, 2.5, -8, 6, -2, 7, -4.5, 3.5, -6];
const dys = [0, -0.1, 0.08, -0.04, 0.12, -0.08, 0.05, -0.12, 0.06, 0.02, -0.06];
const scs = [1, 0.88, 1.1, 0.94, 1.14, 0.9, 1.04, 0.86, 1.08];

// One seed runs through every title in this order, as on the canvas (the projects now come before the skills on the page, but the letters keep their look).
const words = ['ABOUT', 'SKILLS', 'PROJECTS', 'EXPERIENCE', 'EDUCATION', 'CONTACT'] as const;
export type Title = (typeof words)[number];

let seed = 0;
const tiles = (w: string): Tile[] =>
  w.split('').map((ch) => {
    const i = ch.charCodeAt(0) - 65;
    seed++;
    return {
      x: (((i % 7) / 6) * 100).toFixed(3) + '%',
      y: ((Math.floor(i / 7) / 3) * 100).toFixed(3) + '%',
      r: rots[seed % rots.length] + 'deg',
      dy: String(dys[seed % dys.length]),
      s: String(scs[seed % scs.length]),
      z: String(1 + ((seed * 7) % 5)),
    };
  });

export const sectionTitles = Object.fromEntries(words.map((w) => [w, tiles(w)])) as Record<Title, Tile[]>;
