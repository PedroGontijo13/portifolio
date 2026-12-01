# Pedro Gontijo — Portfolio

Personal portfolio of Pedro Gontijo, full stack developer based in Belo Horizonte, Brazil.

🔗 **Live:** https://gontijosportifolio.netlify.app

## What is in it
- **Home** (`/`): selected work, stack and contact, with scroll-driven motion
- **Book** (`/book`) and **Neon** (`/neon`): two alternative takes on the same content, each with its own layout, type and motion
- Each route loads only its own CSS and fonts

## Stack
Vite · React 19 · TypeScript · GSAP · self-hosted fonts (Fontsource)

Deployed on Netlify (`netlify.toml`).

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/
```

## Project notes
- `src/data.ts` holds the profile, the work shown and the stack
- `DESIGN.md` documents the visual system
