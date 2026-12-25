# Chandan Kumar — Portfolio (`aersews.in`)

Fast, honest freelancer portfolio and case-study site for Chandan Kumar (`@aersews`), built with Vite 6, React 19, TypeScript (strict), Tailwind CSS v4, self-hosted variable fonts, and build-time static HTML pre-rendering.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # strict tsc --noEmit
npm run build    # vite build + static HTML pre-render (dist/)
```

## Updating content without touching components

All copy, links, availability, services, FAQs, credentials, and case studies live in `src/content/`:

- **Availability, reply time, email, WhatsApp, booking link, payment terms:** edit `src/content/profile.ts`
- **Services (max 5, ranked by proof):** edit `src/content/services.ts`
- **Proof strip, education, publications, awards:** edit `src/content/credentials.ts`
- **FAQ:** edit `src/content/faq.ts`
- **Add or edit a case study:** edit/create a file in `src/content/projects/`, export it in `src/content/projects/index.ts`, add its route metadata in `scripts/prerender.mjs` and `public/sitemap.xml`, and add a 1200×630 card in `public/og/<slug>.png`

To swap in real project screenshots later, place optimized WebP files in `public/images/` and render them inside `src/components/ProjectCover.tsx` (keep explicit `width`/`height` and `loading="lazy"`).

## Contact form setup (Formspree or Resend)

Copy `.env.example` to `.env.local` (or set env vars in Vercel):

1. **Formspree (simplest):** set `VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id`.
2. **Vercel serverless + Resend (`api/contact.ts`):** set `VITE_CONTACT_FORM_ENDPOINT=/api/contact` plus server-side `RESEND_API_KEY`, `CONTACT_TO_EMAIL=chandan.cse.ai@gmail.com`, and `CONTACT_FROM_EMAIL`. Optionally set `TURNSTILE_SECRET_KEY`.
3. **If unset:** the form opens the visitor's email client pre-filled to `chandan.cse.ai@gmail.com`.

## Analytics (optional, privacy-friendly)

No Google Tag Manager or tracking scripts ship by default. If you want lightweight analytics, add a single deferred Plausible or Umami script to `index.html` (CSP in `vercel.json` already allows `https://plausible.io`).

## Deploying on Vercel (`portfolio-v2` branch)

```bash
git checkout -b portfolio-v2
git add .
git commit -m "Rebuild aersews.in portfolio v2"
git push -u origin portfolio-v2
```

Open a Pull Request on GitHub from `portfolio-v2` into `main`. Vercel builds `npm run build`, publishes `dist/` with security headers and immutable caching from `vercel.json`, strips `dist/assets/aistudio/`, and serves true HTTP 404 via `dist/404.html`.
