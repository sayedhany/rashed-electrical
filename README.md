# SH Electrical & Control Systems

Bilingual (EN/AR, LTR/RTL) B2B marketing site for industrial control panels — quote form + WhatsApp.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- **pnpm** (`packageManager` pinned in `package.json`)

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm catalog   # regenerate public/catalog/sh-product-catalog.pdf
```

Locales: `/ar` (default) and `/en`. Product catalog PDF downloads from the Products section.

## Deploy

**Production (Vercel):** https://shh-electrical.vercel.app/ar/

No `NEXT_PUBLIC_BASE_PATH` on Vercel (site is at the domain root). Optional:

- `NEXT_PUBLIC_SITE_URL=https://shh-electrical.vercel.app` (also inferred from Vercel env)
- `NEXT_PUBLIC_FORMSPREE_ID=…` and ad pixel IDs as needed
- `NEXT_PUBLIC_GA_ID` optionally overrides the default Google Analytics 4 ID `G-5X87FQNNK8` — see [docs/ANALYTICS.md](docs/ANALYTICS.md)

Google Search Console HTML verification file: `public/googlee3217a0f9a24ee38.html` →  
`https://shh-electrical.vercel.app/googlee3217a0f9a24ee38.html`

## Docs

| File | Purpose |
|------|---------|
| [PROJECT_BRIEF.md](./PROJECT_BRIEF.md) | Business truth |
| [AGENTS.md](./AGENTS.md) | Agent instructions |
| [docs/BRAND.md](./docs/BRAND.md) | Visual identity |
| [docs/CONTENT.md](./docs/CONTENT.md) | Landing map |
| [docs/GLOSSARY.md](./docs/GLOSSARY.md) | EN ↔ AR terms |
| [docs/CONTACT.md](./docs/CONTACT.md) | Phone / WhatsApp / email |
| [docs/SEO.md](./docs/SEO.md) | SEO playbook |
| [docs/KEYWORDS.md](./docs/KEYWORDS.md) | Target queries |

## Skills

`.cursor/skills/` — `landing-page`, `brand-ui`, `bilingual-content`, `quote-form`, `marketing-copy`, `panel-engineering-copy`, `seo`
