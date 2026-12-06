# Rashed Electrical & Control Systems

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
pnpm catalog   # regenerate public/catalog/rashed-product-catalog.pdf
```

Locales: `/ar` (default) and `/en`. Product catalog PDF downloads from the Products section.

## GitHub Pages

Static export (`output: "export"`). On push to `main`, Actions deploys to:

`https://<user>.github.io/rashed-electrical/`

Set in the workflow:

- `NEXT_PUBLIC_BASE_PATH=/rashed-electrical`
- `NEXT_PUBLIC_SITE_URL=https://<user>.github.io/rashed-electrical`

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
