# Axell Bravie Jesimiel — portfolio (Next.js)

A redesign of axellbravie.vercel.app as a Next.js web app. Dark "Metronome"
identity (business intelligence + product design + rhythm), with an interactive,
filterable dataset playground.

## Stack
- **Next.js 16** (App Router, TypeScript) — static-prerendered
- **Tailwind CSS v4** — CSS-first theme tokens in `app/globals.css`
- **Motion** (`motion/react`, formerly Framer Motion) — reveals, scroll progress,
  reduced-motion support
- **Radix UI** — accordion + dialog primitives (accessible), restyled
- **Lenis** — smooth scroll (disabled under `prefers-reduced-motion`)
- **Lucide** — icons
- Self-hosted fonts: Schibsted Grotesk (display), Martian Mono (numerals),
  Instrument Sans (body)

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure
```
app/            layout, globals.css (design tokens), home page, /side-quest, icon.svg
components/
  layout/       Nav, Footer, SmoothScroll
  sections/     Hero, About, Capabilities, SelectedWork, Path, SideQuestTeaser, Contact
  interactive/  Playground (live dataset), Reveal, StatCounter, Playhead, ImageFrame, CopyEmail
content/        typed data — site, projects, capabilities, timeline, sideQuest, uberData
public/img/     project screenshots and photos
```

## Editing content
All copy and data live in `content/*.ts`. Add a project in `content/projects.ts`;
edit timeline in `content/timeline.ts`. No component changes needed for content.

## Design tokens
Palette, fonts, easing curves, and animations are defined once in the `@theme`
block of `app/globals.css` and consumed as Tailwind utilities
(`bg-paper`, `text-azure`, `font-mono`, etc.).

## Notes
- The playground dataset (`content/uberData.ts`) is a representative sample whose
  unfiltered totals match the project's real headline figures (1,224 trips /
  9,084 miles / 18 min average). Swap in real rows when available.
- Not deployed. Deploys to Vercel as-is (Next.js preset) when you choose to.
