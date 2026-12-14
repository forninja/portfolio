# Axell Bravie Jesimiel: Portfolio

Static site (HTML + CSS). No build step.

## Deploy to Vercel
1. Push this folder to a GitHub repo (index.html must be at the repo root).
2. vercel.com -> Add New -> Project -> Import the repo -> Deploy.
   Framework Preset: Other. Build command and output directory: leave empty.
3. Every push to GitHub redeploys automatically.

CLI alternative: `npm i -g vercel`, then run `vercel --prod` in this folder.

## Files
- index.html: main portfolio
- side-quest.html: My Side Quest (drumming and running)
- style.css: shared styles
- assets/: photos and project screenshots
- vercel.json: clean URLs and image caching
