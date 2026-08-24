# Chandan Kumar — Personal Portfolio (aersews)

Interactive personal site and portfolio for Chandan Kumar (aersews): AI projects, full-stack builds, design work, research, and videos. Built as a single-page app with a custom WebGL/3D hero, motion design, and a contact form.

Live site: https://aersews.in

## Tech Stack

- **Vite 6** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **three** / WebGL for the 3D canvas (`PolymathCanvas`)
- **motion** for animation, **lucide-react** for icons, **canvas-confetti** for effects
- Deployed as a static site on **Vercel**

## Getting Started

Prerequisites: Node.js 18+ (npm).

```bash
npm install
npm run dev      # local dev server on http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint     # type-check with tsc --noEmit
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in as needed:

| Variable                    | Required | Description                                                                 |
|-----------------------------|----------|-----------------------------------------------------------------------------|
| `VITE_CONTACT_FORM_ENDPOINT`| No       | Formspree POST URL (e.g. `https://formspree.io/f/xxxx`). If unset, the contact form falls back to opening the visitor's mail client. |

> Secrets are git-ignored (`.env*` is in `.gitignore`). Only `.env.example` is committed.

## Deployment (Vercel)

This repo is configured for Vercel via `vercel.json`:

- **Build command:** `vite build`
- **Output directory:** `dist`
- **SPA fallback:** all routes rewrite to `index.html`

To deploy: import the GitHub repo in the Vercel dashboard, set `VITE_CONTACT_FORM_ENDPOINT` if you want Formspree submissions, and deploy. Pushing to `main` triggers automatic redeploys.

## Project Structure

```
src/
  main.tsx                 # app entry
  App.tsx                  # page composition
  index.css                # global styles (Tailwind)
  data/portfolioData.ts    # content/data
  components/              # sections (Hero, Navbar, Footer, Contact, …) + canvas
  components/canvas/       # WebGL / three.js canvas
  utils/sound.ts           # audio helpers
```

## License

Personal project. All rights reserved.
