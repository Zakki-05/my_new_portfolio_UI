# ZAKKI.DEV — Frontend

React + TypeScript + Three.js + Tailwind CSS frontend for Mohammad Zakki Adnaan P's developer portfolio.

## Features

- **Cinematic 3D Hero**: Interactive particle field and floating wireframe geometries powered by React Three Fiber & Three.js (automatically disabled when `prefers-reduced-motion` is enabled or WebGL is unavailable).
- **Interactive API Playground**: Live mock explorer for FastAPI endpoints with Python `httpx` snippets.
- **Interactive Terminal**: Command-line interface (`help`, `about`, `skills`, `projects`, `contact`, `clear`).
- **Ask Zakki AI Chatbot**: Streaming responses, suggested prompts, Web Speech API voice input, and Text-to-Speech output.
- **Multilingual**: English & Tamil (`i18next`).
- **Accessibility & PWA**: Skip links, ARIA landmarks, custom cursor (desktop only), service worker, and Web App Manifest.

## Scripts

- `npm run dev` — Start Vite dev server on port 3000
- `npm run build` — Run `tsc -b` and `vite build`
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview production build
