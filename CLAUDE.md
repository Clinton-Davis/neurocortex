# NeuroCortex Ltd — company website

Public face of NeuroCortex Ltd (Irish AI / software / human-development company) at **neurocortex.net**.
Owner: Clint Davis. This file is the shared project memory: keep it current when something about the site changes.

## Brand rules

- Keep **NeuroCortex** (the company) separate from **Clinton Davis coaching** (clintondavis.com). Coaching is linked out to, not sold here.
- Tone: clean, professional, calm. Dark theme (slate-950 background, sky accents).

## Stack

- SvelteKit 2 + Svelte 5 + Tailwind 4 (via `@tailwindcss/postcss`), Vite 8, Node 20.19 (`.nvmrc`).
- Icons: Tabler icons webfont, loaded from CDN in `src/app.html`.
- Adapter: `@sveltejs/adapter-netlify`. Netlify builds `npm run build` → `build/`.

## Hosting & deploy

- GitHub `Clinton-Davis/neurocortex`, branch `master`. Netlify deploys on push. DNS for neurocortex.net is on Netlify.
- Claude cannot push from this machine: commit locally, then give the user `git push`.

## Pages

| Route | File | Notes |
|---|---|---|
| `/` | `src/routes/+page.svelte` | Home |
| `/about` | `src/routes/about/` | Split into section components; copy lives in `about-content.ts` |
| `/projects` | `src/routes/projects/+page.svelte` | Cards from the `projects` array (badge, icon, color key, logo in `/static`, title, tagline, roleLabel, roleText, link). Colour keys: cyan, purple, emerald, red, amber |
| `/contact` | `src/routes/contact/+page.svelte` | Posts to `/api/contact` |
| `/api/contact` | `src/routes/api/contact/+server.ts` | Validates, then proxies to the Django contact API |

Shared layout: `src/routes/+layout.svelte`, `src/lib/components/layout/SiteHeader.svelte` and `SiteFooter.svelte`.
Global styles and helper classes (`.page-shell`, `.page-title`, `.page-copy`): `src/app.css`.
Images/logos: `static/`.

## Current projects listed

WiseWithin (wisewithin.app), Clinton Davis Coaching (clintondavis.com), NeoMasculinity Solutions (neomasculinity.solutions), Stillora (stillora.neurocortex.net; logo `static/stillora-logo.png`, amber #E3A857).

## Contact form

- Env vars (Netlify UI, or `.env` locally — never commit): `NEUROCORTEX_CONTACT_API_URL`, `NEUROCORTEX_CONTACT_API_SECRET` (sent as `X-Contact-Key`), `NEUROCORTEX_CONTACT_ORIGIN`, `NEUROCORTEX_CONTACT_DEBUG`.
- Read via `$env/static/private`, so they are baked in at **build** time: changing them in Netlify needs a redeploy.
- Validation: name 4–99 chars, valid email ≤254, message 40–10,000 chars.

## Planning docs

`Docs/` (git-ignored, local only): `plan.md` (site plan), `about-plan.md` (About page copy), `neurocortex-contact-api.md` (backend API).

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build
npm run check    # type/svelte check
npm run format   # prettier
```

## Known loose ends

- Footer social links point to generic homepages (facebook.com, x.com, etc.), not real accounts.
- Footer has commented-out Blog / Press / Accessibility links.
- `.netlify/` build output is committed to git; it probably shouldn't be.
- `README.md` is still the default create-svelte boilerplate.

## Pending work

- (none)

## Change log

Add a dated line when something notable changes.

- 2026-12-13 — Created this file.
- 2026-12-13 — Added the Stillora card to /projects (new `amber` colour key).
