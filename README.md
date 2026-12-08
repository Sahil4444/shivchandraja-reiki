# Shivchandraja Reiki Healing Center – Demo Website

React 18 + Vite, Tailwind CSS (CDN). Bilingual: English / Marathi (toggle in navbar).

## Run locally
1. Install Node.js 18+
2. `npm install`
3. `npm run dev` -> http://localhost:5173
4. `npm run build` -> output in `dist/`

## Edit content
- Services, crystals, live sessions, recordings, reviews: arrays at the top of `src/App.jsx` (each text is [English, Marathi])
- Phone number: `PH` / `PHD` constants at the top of `src/App.jsx`
- Colours: CSS variables at the top of `src/index.css`
- Favicon: `public/favicon.svg`
- Photos: `src/*.jpg`
