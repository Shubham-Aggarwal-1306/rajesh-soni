// Everything a visitor reads, from Rajesh's resume only (Story Mode, Dec 18 2026:
// "right now follow the resume"). Unknown facts sit in [brackets]; the page
// drops them with withoutPlaceholders(), so they never show on the live site.
// Never add a phone number here.

export const person = {
  name: 'Rajesh Soni',
  role: 'AI Engineer',
  email: 'rajeshsoni20187@gmail.com',
  github: 'https://github.com/rajesh-sonii',
  linkedin: 'https://www.linkedin.com/in/r-soni',
  // [Resume PDF without the phone number.] Resume buttons stay hidden until this is set.
  resumeUrl: null as string | null,
};

export const hero = {
  lead: 'I build AI-enabled web and mobile apps with TypeScript, React and React Native.',
};

export const about = {
  say: 'I build the parts between an API and a screen.',
  body: [
    "I'm an AI engineer, working in production since May 2025. I build web and mobile apps in TypeScript, React and React Native, and the AI features inside them.",
    'At Unthinkable Solutions I work on Days of Poker, across its admin panel, website and mobile app.',
  ],
};

type Themed = { light: string; dark?: string };
export type Patch = { src: Themed; x: string; y: string; w: string; r?: string };
export type Shelf = { name: string; c: string; tc: string; patches: Patch[]; tags: string[] };

const img = (n: string) => `/images/${n}.webp`;
const one = (n: string): Themed => ({ light: img(n) });
/** Dec 23 "Use 4K pics": each scene ships at 1920 wide and 3840 wide; the browser picks by screen size and pixel density */
export const hiRes = (n: string) => `/images/${n}.webp 1920w, /images/${n}-4k.webp 3840w`;

export const shelves: Shelf[] = [
  {
    name: 'AI and LLM engineering', c: 'var(--madder)', tc: 'var(--madder)',
    patches: [{ src: one('icon-ai'), x: '0', y: '0', w: '100%' }],
    tags: ['LLM API integration', 'Prompt engineering', 'Streaming UI (SSE)', 'Structured output', 'GitHub Copilot', 'Cursor'],
  },
  {
    name: 'Languages', c: 'var(--ink)', tc: 'var(--ink)',
    patches: [
      { src: one('tech-typescript'), x: '6%', y: '4%', w: '40%', r: '-6deg' },
      { src: one('tech-javascript'), x: '52%', y: '8%', w: '39%', r: '5deg' },
      { src: one('tech-html5'), x: '8%', y: '50%', w: '37%', r: '4deg' },
      { src: one('tech-css3'), x: '54%', y: '52%', w: '37%', r: '-4deg' },
    ],
    tags: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    name: 'Frameworks and state', c: '#C9962B', tc: 'var(--ink)',
    patches: [
      { src: one('tech-react'), x: '2%', y: '8%', w: '56%', r: '-5deg' },
      { src: one('tech-redux'), x: '46%', y: '42%', w: '50%', r: '6deg' },
    ],
    tags: ['React', 'React Native', 'Redux Toolkit', 'RTK Query', 'React Hooks'],
  },
  {
    name: 'UI and architecture', c: 'var(--madder)', tc: 'var(--madder)',
    patches: [
      { src: one('icon-ui'), x: '0', y: '0', w: '78%' },
      { src: one('tech-mui'), x: '58%', y: '56%', w: '40%', r: '-6deg' },
    ],
    tags: ['MUI', 'Component-based architecture', 'REST APIs', 'Data validation', 'Responsive design'],
  },
  {
    name: 'Tools and practices', c: 'var(--ink)', tc: 'var(--ink)',
    patches: [
      { src: one('tech-git'), x: '4%', y: '4%', w: '40%', r: '-5deg' },
      { src: { light: img('tech-github'), dark: img('tech-github-ivory') }, x: '52%', y: '2%', w: '40%', r: '4deg' },
      { src: one('tech-bitbucket'), x: '6%', y: '52%', w: '40%', r: '5deg' },
      { src: one('tech-postman'), x: '54%', y: '50%', w: '40%', r: '-4deg' },
    ],
    tags: ['Git', 'GitHub', 'Bitbucket', 'Postman', 'Chrome DevTools', 'Performance debugging'],
  },
];

export type Infographic = { title: string; steps: { k: string; n: string }[] };

export const igAi: Infographic = {
  title: 'The parts of an AI feature',
  steps: [
    { k: 'LLM API', n: 'The app calls the model' },
    { k: 'Prompt', n: 'Prompts written and tested' },
    { k: 'Structured output', n: 'Replies come back in a set shape' },
    { k: 'Streaming UI', n: 'Text appears as it arrives, over SSE' },
  ],
};

export type Project = {
  slug: string; name: string; cap: string; color: string; flip?: boolean;
  art: { src: string; srcSet: string; alt: string; width: number; height: number };
  body: string; chips: string[]; link?: { href: string; label: string };
  ig: Infographic; aside?: string[];
};

export const projectsLead = 'Days of Poker from my day job, and two projects of my own: FreightLedger and Baat-Cheet.';

export const projects: Project[] = [
  {
    slug: 'days-of-poker', name: 'Days of Poker', cap: 'At Unthinkable Solutions', color: 'var(--madder)',
    art: { src: img('proj-days-of-poker'), srcSet: hiRes('proj-days-of-poker'), width: 1920, height: 764, alt: 'Days of Poker as stitched cloth: a laptop with an admin dashboard, a green felt poker table with cards and chips, and a phone showing a scrolling reel' },
    body: 'A home for live and online poker players. I work on its admin panel, website and mobile app: a reel feed with virtual scrolling, preloading and fast downloads, app components with Yup validation, and Liquid Glass in the interface.',
    chips: ['React', 'React Native', 'TypeScript', 'Yup'],
    link: { href: 'https://daysofpoker.com', label: 'daysofpoker.com' },
    ig: {
      title: 'What I built for Days of Poker',
      steps: [
        { k: 'Admin, web and app', n: 'Work across the admin panel, website and mobile app' },
        { k: 'Reel feed', n: 'Virtual scrolling with preloading and fast downloads' },
        { k: 'App components', n: 'Mobile app components with Yup validation' },
        { k: 'Liquid Glass', n: 'Used to enhance the interface' },
      ],
    },
  },
  {
    slug: 'freightledger', name: 'FreightLedger', cap: 'My project', color: 'var(--ink)', flip: true,
    art: { src: img('proj-freightledger'), srcSet: hiRes('proj-freightledger'), width: 1920, height: 899, alt: 'FreightLedger as stitched cloth: a freight truck joined by a gold thread to an invoice, one line circled in red and checked under a magnifying glass' },
    body: 'Audits carrier invoices for US mid-market shippers. It flags billing errors and finds detention charges that were never billed.',
    chips: ['React', 'TypeScript', 'RTK Query', 'Material UI'],
    ig: {
      title: 'How an invoice audit runs',
      steps: [
        { k: 'Carrier invoices', n: 'Audited for US mid-market shippers' },
        { k: 'Flag errors', n: 'Billing discrepancies marked' },
        { k: 'Find detention', n: 'Detention charges that were never billed' },
        { k: 'Inspect', n: 'Inspection screens to review each one' },
      ],
    },
    aside: ['RTK Query caches responses and stops duplicate requests.', 'Redux Toolkit keeps each piece of state scoped.'],
  },
  {
    slug: 'baat-cheet', name: 'Baat-Cheet', cap: 'My project', color: 'var(--madder)',
    art: { src: img('proj-baat-cheet'), srcSet: hiRes('proj-baat-cheet'), width: 1920, height: 1036, alt: 'Baat-Cheet as stitched cloth: two phones joined by a gold thread through two speech bubbles, with a notification bell and a friend request' },
    body: 'Real-time one-to-one chat over WebSockets, with friend requests and live notifications.',
    chips: ['JavaScript', 'Socket.io', 'CSS3'],
    ig: {
      title: 'How a message travels',
      steps: [
        { k: 'Send', n: 'One-to-one chat in the browser' },
        { k: 'Socket.io', n: 'Over a live WebSocket connection' },
        { k: 'Deliver', n: 'Shows up in real time' },
        { k: 'Notify', n: 'Friend requests and live notifications' },
      ],
    },
  },
];

export const stack: { name: string; c: string; tools: { src: Themed; label: string }[] }[] = [
  { name: 'Days of Poker', c: 'var(--madder)', tools: [
    { src: one('tech-react'), label: 'React' }, { src: one('tech-react'), label: 'React Native' }, { src: one('tech-typescript'), label: 'TypeScript' },
  ] },
  { name: 'FreightLedger', c: 'var(--ink)', tools: [
    { src: one('tech-react'), label: 'React' }, { src: one('tech-typescript'), label: 'TypeScript' },
    { src: one('tech-redux'), label: 'Redux Toolkit, RTK Query' }, { src: one('tech-mui'), label: 'Material UI' },
  ] },
  { name: 'Baat-Cheet', c: 'var(--madder)', tools: [
    { src: one('tech-javascript'), label: 'JavaScript' }, { src: one('tech-html5'), label: 'HTML5' }, { src: one('tech-css3'), label: 'CSS3' },
    { src: { light: img('tech-socketio'), dark: img('tech-socketio-ivory') }, label: 'Socket.io' },
  ] },
];

export const experience = {
  say: 'AI Engineer at Unthinkable Solutions',
  body: 'Days of Poker: the admin panel, website and mobile app.',
  when: 'May 2025 to now',
  rows: [
    { title: 'Admin panel, website and app', body: 'I build features for the admin panel and website in React and the mobile app in React Native, with app components that check their input with Yup.' },
    { title: 'Reels that play without waiting', body: 'I built the reel feed with virtual scrolling, preloading and fast downloads, and used Liquid Glass to lift the interface.' },
    { title: 'A feed that keeps its place', body: 'I fixed scroll position and layout shift between the feed and a post, caused by images and video loading late.' },
    { title: 'Notification settings that stay in sync', body: 'I built notification preference flows on REST APIs that keep the app and the server consistent across sessions.' },
  ],
};

export const education = [
  { years: '2018 to 2021', title: 'Diploma in Computer Engineering', place: 'Ch. Bansi Lal Government Polytechnic, Haryana' },
  { years: '2022 to 2025', title: 'B.Tech in Computer Science and Engineering (AI and ML)', place: 'Guru Jambheshwar University of Science and Technology, Haryana' },
];

export const contact = {
  say: "If you're hiring, I'd like to hear about it.",
  lead: "[The roles I'm open to.] The quickest way to reach me is email.",
};

/** Drops [bracketed] placeholders so unknown facts never reach the live page. */
export function withoutPlaceholders(text: string): string {
  return text.replace(/\s*\[[^\]]*\]\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
}
