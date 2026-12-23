# Agent notes

## Source of truth

The approved Story Mode design (home page canvas and design system) is the source of truth. Code matches it; it never redefines it. If the design is wrong, fix the design first.

## Issues

Local markdown in `.scratch/` (private, solo repo). One file per ticket.

## Rules

- Commits: Conventional Commits, `type(scope): subject`, lowercase, header 72 characters or fewer. No co-author or "generated with" trailers.
- One branch and one draft pull request per change. The owner merges.
- British spelling in all copy.
- Never put a phone number on the site.
- Placeholders in `[brackets]` stay in content files and never render on the live site.
- Respect `prefers-reduced-motion`: pinned scroll scenes turn off and every section reads as a still page.
- Keep design tokens in `app/globals.css`; components use the semantic tokens only.
