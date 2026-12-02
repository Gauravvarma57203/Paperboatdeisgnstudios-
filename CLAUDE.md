# Paperboat Design Studios — website

Claude Code reads this file at the start of every session. Keep it short; the full spec is in `docs/BRIEF.md`.

## What we are building
A production-grade, single-page studio website for Paperboat Design Studios Pvt. Ltd. (Mumbai).
Full requirements, copy and all 20 Vimeo links: **`docs/BRIEF.md`** — read it before planning any section.
Logo for reference: `assets/paperboat-logo.png`.
**Design reference: `reference/original.html`** — the approved look and animations (see "Design source" below).

## Stack (do not change without asking)
- React 19 + Vite, JavaScript (JSX), CSS Modules + two global files (`src/styles/tokens.css`, `src/styles/base.css`)
- No Tailwind, no UI kit, no animation library. `@vimeo/player` is the only extra runtime dependency.
- Node 20.19+ or 22.12+ (Vite requirement). Machine is Windows; use commands that work in PowerShell.

## Commands
- `npm install` — install deps
- `npm run dev` — dev server at http://localhost:5173 (this is how the site is viewed; never tell the user to double-click index.html)
- `npm run build` — production build to `dist/`; must finish with no errors before a phase is "done"
- `npm run preview` — serve `dist/` locally

## Folder structure
```
src/
  data/        works.js (20 videos), site.js (all other copy) — content lives ONLY here
  lib/         vimeo.js (URL parser, embed URLs, oEmbed), motion.js
  hooks/       one hook per file (useInView, useScroll, …)
  context/     ThemeContext, PlayerContext
  styles/      tokens.css, base.css
  components/  common/, layout/, video/  — each component has Name.jsx + Name.module.css
  sections/    one file per page section, in page order
```

## Design source (decided 2 Dec 2026 — overrides docs/BRIEF.md where they differ)
- **Look, layout and animations come from `reference/original.html`** (the user's design). Port its sections, motion and effects to React faithfully. `docs/BRIEF.md` still supplies the content, the Vimeo rules and the quality bar.
- **Fonts (Netflix-style):** headings in **Bebas Neue** (`--f-display`), body/UI in **Inter** (`--f-body`), small labels may keep **JetBrains Mono** (`--f-mono`), all from Google Fonts. This replaces the HTML's Cormorant Garamond / Plus Jakarta Sans. Never bundle Netflix Sans.
- **Hero has no headline.** Do NOT show "We love doing different things, and doing things differently." Hero text is only the small typed eyebrow "MUMBAI • 2D/3D ANIMATION • LIVE ACTION • GENERATIVE AI" plus the lead "From Venice-acclaimed hand-painted cinema to AI-driven brand worlds — 15+ years of visual storytelling by Paperboat Design Studios." Buttons and meta row stay. A visually hidden `<h1>` ("Paperboat Design Studios") keeps SEO/accessibility. The video and the effects carry the hero.
- **Navbar is `position: fixed` and always visible** (do NOT port the HTML's hide-on-scroll "tucked" behaviour).
- **Directors order:** Soumitra Ranade → Aashish Mall → Mayank Patel.
- Use the HTML's colour palettes (dark `#06080B…`, light cream `#F6F2EA…`) and brand colours.
- Spacing/sizes come from tokens in `src/styles/tokens.css`, not hard-coded in components.
- Dark and light themes via `data-theme` on `<html>`, default **dark**; hero and video player stay dark in both.
- Respect `prefers-reduced-motion`; hide custom cursor on touch devices.

## Video rules
- Every video is a Vimeo link in `src/data/works.js`. Unlisted links contain a privacy hash (`vimeo.com/ID/HASH`); the embed URL must be `https://player.vimeo.com/video/ID?h=HASH&...`. Dropping the hash breaks playback.
- Never mount more than one player iframe for cards — iframes mount only inside the modal when a card is clicked. The hero background reel is the single exception.

## How to work with me
- Work in the phases listed in `PROMPTS.md`. Plan first, then build only that phase.
- After each phase: run `npm run build`, fix any errors, and tell me exactly what to look at in the browser.
- Ask before adding a dependency, renaming folders, or changing the design rules above.
- Keep commits small, one per phase, with clear messages.
