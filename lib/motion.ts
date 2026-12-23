// The scroll story, ported from the approved canvas: one camera flies through the
// thread window into its spade opening, onto the weaver, and down into About;
// then the projects, the infographics, the skills show and the singers.
// Only transform and opacity change, and nothing runs when motion is off.

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type El = HTMLElement;

/** Marks the nav link of the section in view. Runs with or without motion. */
export function markCurrentSection(R: El, vh: number) {
  const links = R.querySelectorAll<El>('.nl[data-s]');
  let cur = '';
  links.forEach((a) => {
    const el = R.querySelector('#' + a.dataset.s);
    if (el && el.getBoundingClientRect().top < vh * 0.45) cur = a.dataset.s ?? '';
  });
  links.forEach((a) => a.classList.toggle('cur', a.dataset.s === cur));
}

/** Clears every inline style the story set, so the page reads as still. */
export function resetMotion(R: El) {
  const qa = (s: string) => R.querySelectorAll<El>(s);
  qa('.frame, .hero-text, .frame .shot, .frame .haze, .skill, .skill-icon, .skill-text, .proj-art, .proj-text, .tl, .ig-step, .stack-row').forEach((el) => {
    el.style.transform = '';
    el.style.opacity = '';
    el.style.transformOrigin = '';
  });
  qa('.ig').forEach((el) => el.style.removeProperty('--d'));
  qa('.deco').forEach((el) => {
    el.style.removeProperty('--py');
    el.style.removeProperty('--pr');
  });
  const frame = R.querySelector<El>('.frame');
  if (frame) {
    (['left', 'top', 'width', 'height'] as const).forEach((k) => (frame.style[k] = ''));
    ['--edge', '--soft', '--foot'].forEach((k) => frame.style.removeProperty(k));
  }
  qa('.frame .shot.inside, .singers-art img').forEach((el) => el.style.removeProperty('--w'));
  const cue = R.querySelector<El>('.cue');
  if (cue) cue.style.opacity = '';
}

/** One frame of the story. Returns true once the camera has landed in About. */
export function tick(R: El, vw: number, vh: number): boolean {
  const q = <T extends El = El>(s: string) => R.querySelector<T>(s);
  const qa = (s: string) => R.querySelectorAll<El>(s);
  const sm = smooth;

  const frame = q('.frame'), text = q('.hero-text'), haze = q('.frame .haze');
  const shots = qa('.frame .shot');
  const heroEl = q('.hero'), stage = q('.stage'), slot = q('.frame-slot'), weaver = q('#about .weaver img');
  let landed = false;

  if (frame && text && haze && heroEl && stage && slot && weaver && shots.length >= 2) {
    const hero = heroEl.getBoundingClientRect();
    const p = clamp(-hero.top / Math.max(1, hero.height - vh));
    const e1 = sm(p, 0.04, 0.24);
    text.style.opacity = String(1 - e1);
    text.style.transform = 'translateY(' + -48 * e1 + 'px)';
    const sr = stage.getBoundingClientRect();
    const sl = slot.getBoundingClientRect();
    const im = weaver.getBoundingClientRect();
    const R0 = [sl.left, sl.top, sl.width, sl.height], R1 = [0, 0, vw, vh], R2 = [im.left, im.top, im.width, im.height];
    const e2 = sm(p, 0.06, 0.34), e5 = sm(p, 0.66, 0.98);
    const A = R0.map((v, i) => lerp(v, R1[i], e2));
    const F = A.map((v, i) => lerp(v, R2[i], e5));
    frame.style.left = F[0] - sr.left + 'px';
    frame.style.top = F[1] - sr.top + 'px';
    frame.style.width = F[2] + 'px';
    frame.style.height = F[3] + 'px';
    // the soft left edge, the blur and the foot fade give way as the camera flies in
    const mob = vw <= 820;
    frame.style.setProperty('--edge', ((mob ? 0 : 9) * (1 - e2)).toFixed(2) + '%');
    frame.style.setProperty('--soft', ((mob ? 0 : 34) * (1 - e2)).toFixed(2) + '%');
    frame.style.setProperty('--foot', ((mob ? 22 : 14) * (1 - e2)).toFixed(2) + '%');
    haze.style.opacity = String(0.85 * (1 - e2));
    const fw = F[2], fh = F[3], ar = 1.5, ox = 0.7345, oy = 0.5255;
    const dw = Math.max(fw, fh * ar), dh = Math.max(fh, fw / ar);
    const offX = (dw - fw) * 0.78, offY = (dh - fh) / 2;
    shots[0].style.transformOrigin = (((ox * dw - offX) / fw) * 100).toFixed(2) + '% ' + (((oy * dh - offY) / fh) * 100).toFixed(2) + '%';
    const zoom = (q: number) => {
      const e3 = sm(q, 0.26, 0.56);
      return 1 + 6 * e3 * e3;
    };
    shots[0].style.transform = 'scale(' + zoom(p) + ')';
    // the mesh dissolves off the weaver: the window fades only while the close-up sits exactly on his spot in it
    const H0 = 0.39, H1 = 0.43;
    shots[0].style.opacity = String(1 - sm(p, H0, H1));
    shots[1].style.setProperty('--w', sm(p, H0 - 0.03, H0).toFixed(4));
    // the weaver's box in the window picture, as a share of it (same picture as the close-up, scaled down)
    const WX = 0.7346, WY = 0.5497, WW = 0.3212, WA = 1027 / 775;
    const z = zoom(Math.min(p, H1));
    const Ox = ox * dw - offX, Oy = oy * dh - offY;
    const cx = Ox + z * (WX * dw - offX - Ox), cy = Oy + z * (WY * dh - offY - Oy);
    const cw = Math.min(fw, fh * WA);
    const k0 = (z * WW * dw) / cw, x0 = cx - fw / 2, y0 = cy - fh / 2;
    // after the hand-off the close-up settles into the frame, which then carries him down into About
    const g = sm(p, H1, 0.66);
    shots[1].style.transform = 'translate(' + lerp(x0, 0, g).toFixed(1) + 'px,' + lerp(y0, 0, g).toFixed(1) + 'px) scale(' + lerp(k0, 1, g).toFixed(4) + ')';
    landed = p >= 0.999;
    const cue = q('.cue');
    if (cue) cue.style.opacity = String(1 - sm(p, 0, 0.08));
  }

  // shirt buttons: drift a little slower than the page and turn slightly
  qa('.deco').forEach((el) => {
    const r = el.parentElement!.getBoundingClientRect();
    const t = (vh / 2 - (r.top + r.height / 2)) / vh;
    const s = Number(el.dataset.s || 1);
    el.style.setProperty('--py', (t * 70 * s).toFixed(1) + 'px');
    el.style.setProperty('--pr', (t * 14 * s).toFixed(2) + 'deg');
  });

  // skills: the show holds still while each group fades in over its stitched icon
  const showEl = q('.show');
  const skills = qa('.skill');
  if (showEl && skills.length) {
    const show = showEl.getBoundingClientRect();
    const sp = clamp(-show.top / Math.max(1, show.height - vh)) * skills.length;
    skills.forEach((el, i) => {
      const d = sp - i - 0.5;
      const o = i === 0
        ? d < 0 ? 1 : 1 - sm(d, 0.3, 0.5)
        : i === skills.length - 1
          ? d > 0 ? 1 : sm(d, -0.5, -0.3)
          : sm(d, -0.5, -0.3) * (1 - sm(d, 0.3, 0.5));
      el.style.opacity = o.toFixed(3);
      const ic = el.querySelector<El>('.skill-icon');
      if (ic) ic.style.transform = 'translateY(' + (-d * 40).toFixed(1) + 'px) rotate(' + (-4 + d * 6).toFixed(2) + 'deg) scale(' + (0.92 + 0.08 * o).toFixed(3) + ')';
      const tx = el.querySelector<El>('.skill-text');
      if (tx) tx.style.transform = 'translateY(' + (-d * 18).toFixed(1) + 'px)';
    });
  }

  // projects: each picture drifts up and fades in as its section arrives
  const prog = (el: Element) => {
    const r = el.getBoundingClientRect();
    return clamp((vh - r.top) / (r.height + vh));
  };
  const ptexts = qa('.proj-text');
  qa('.proj-art').forEach((el, i) => {
    const t = prog(el.parentElement!);
    el.style.opacity = sm(t, 0.08, 0.34).toFixed(3);
    el.style.transform = 'translateY(' + ((0.5 - t) * 120).toFixed(1) + 'px)';
    if (ptexts[i]) {
      ptexts[i].style.opacity = sm(t, 0.16, 0.4).toFixed(3);
      ptexts[i].style.transform = 'translateY(' + ((0.5 - t) * 50).toFixed(1) + 'px)';
    }
  });
  qa('.tl').forEach((el) => (el.style.opacity = sm(prog(el), 0.05, 0.3).toFixed(3)));

  // infographics: the running stitch sews across, and each cloth patch lands as the thread reaches it
  qa('.ig').forEach((el) => {
    const t = prog(el);
    el.style.setProperty('--d', sm(t, 0.1, 0.38).toFixed(3));
    const steps = el.querySelectorAll<El>('.ig-step, .stack-row');
    steps.forEach((st, i) => {
      const a = 0.1 + (i / Math.max(1, steps.length)) * 0.26, o = sm(t, a, a + 0.08);
      st.style.opacity = o.toFixed(3);
      st.style.transform = 'translateY(' + ((1 - o) * 16).toFixed(1) + 'px) rotate(' + ((1 - o) * (i % 2 ? 3 : -3)).toFixed(2) + 'deg)';
    });
  });

  const singers = q('.singers-art');
  const sing = q('.singers-art img');
  if (singers && sing) sing.style.setProperty('--w', sm(prog(singers), 0.08, 0.36).toFixed(4));

  return landed;
}
