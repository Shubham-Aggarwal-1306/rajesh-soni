# Rajesh Soni

The portfolio site of Rajesh Soni, AI engineer.

A single home page told through scroll: a stone jali window, a weaver at his loom, the projects stitched in cloth, and folk musicians at the close. Light and dark, with a calmer version for visitors who turn motion off.

## Stack

- Next.js (App Router) with TypeScript, exported as a static site
- Hosted on Vercel
- Vitest and Testing Library for unit tests, Playwright for a browser smoke test
- ESLint, husky and commitlint (Conventional Commits)

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm test         # unit tests
npm run build    # static export to out/
```

## Content rules

- Facts come from Rajesh's resume only.
- No phone number anywhere on the site.
- Unknown facts sit in `[brackets]` in the content files and are hidden on the live site.
