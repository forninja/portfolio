# Axell Bravie Jesimiel — Portfolio

Static site. No build step, no CDN: fonts and JavaScript libraries ship inside `assets/`.

## Deploy to Vercel
1. Upload every file in this folder to a GitHub repo, keeping the folder structure.
   `index.html` must sit at the top level of the repo.
2. vercel.com -> Add New -> Project -> import the repo -> Deploy.
   Application Preset: Other. Leave build command and output directory empty.
3. Every push to GitHub redeploys automatically.

## Files
- `index.html` — main portfolio
- `side-quest.html` — drumming and running
- `css/style.css` — all styles
- `js/main.js` — scroll behaviour, accordion, lightbox
- `assets/img/` — photos and project screenshots
- `assets/fonts/` — Bricolage Grotesque and Instrument Sans (variable, self-hosted)
- `assets/js/` — GSAP, ScrollTrigger and Lenis
- `vercel.json` — clean URLs and cache headers

## Editing
- Text and section order: `index.html`.
- Colours and type: the `:root` block at the top of `css/style.css`.
- Swap a photo: replace the file in `assets/img/`, keeping the same name.
