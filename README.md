# TV Experts Website

React + Vite + Tailwind CSS v4 landing page with an animated video hero.

## Requirements
- **Node.js 20.19 or newer** (22 LTS recommended) — download from https://nodejs.org
  Check with: `node -v`. Older Node versions are the most common reason it won't start.

## Run it (easiest)
- **Windows:** double-click `start.bat`
- **Mac/Linux:** run `./start.sh`

## Run it (manual)
```
npm install
npm run dev
```
Open http://localhost:5173 (it opens automatically).

## Build for hosting
```
npm run build
```
Upload the contents of `dist/` to any host (Netlify, Vercel, cPanel, GitHub Pages).
Do not double-click `dist/index.html` — browsers block it from `file://`; use `npm run preview` instead.

## Customise
- Phone / WhatsApp number: top of `src/App.tsx`
- Hero video: replace `public/hero-bg.mp4` (1080p, 8–15s loop, under ~3 MB)
- Waves & particles: `src/HeroBackground.tsx`
- Colours & animations: `src/index.css`
