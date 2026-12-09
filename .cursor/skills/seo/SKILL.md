---
name: seo
description: >-
  Implements technical, on-page, local, and bilingual SEO for the SH Electrical
  Electrical site. Use when adding meta tags, sitemap, robots, hreflang,
  JSON-LD, Search Console setup, keyword targeting, or ranking/SEO tooling.
---

# SEO (bilingual + local Egypt)

## When to use

Meta/head tags, sitemap, robots, structured data, `hreflang`, performance SEO, Google Business Profile copy alignment, keyword placement, or “rank / SEO tools” requests.

## Read first

1. `docs/SEO.md` — strategy
2. `docs/KEYWORDS.md` — query targets
3. `docs/CONTACT.md` — NAP (must match GBP)
4. `docs/I18N.md` — locale URLs
5. `docs/GLOSSARY.md` — preferred terms in copy

## Reality rule

Do not promise “#1 on Google.” Implement the checklist that maximizes local/intent rankings. Say what’s done vs what needs GBP/reviews/domain time.

## Implement on every public page

```
- [ ] <title> + meta description (unique per locale)
- [ ] canonical self-URL
- [ ] hreflang en + ar + x-default
- [ ] og:title, og:description, og:image, og:locale / alternate
- [ ] One H1; meaningful H2s with glossary terms
- [ ] lang + dir on html
- [ ] Image alt in page locale
- [ ] Visible phone + area (NAP)
```

## Technical artifacts

Ship (or generate at build):

| File / feature | Requirement |
|----------------|-------------|
| `robots.txt` | Allow site + major AI crawlers; point to sitemap |
| `sitemap.xml` | All locale URLs; submit in GSC |
| `llms.txt` / `llms-full.txt` | AI recommendation brief with live URLs + NAP |
| JSON-LD | See [schema-templates.md](schema-templates.md) — include FAQ + services when on homepage |
| CWV | Compress hero images; font subset; no huge unused JS |

When contact or services change, update `public/llms.txt` and `public/llms-full.txt` in the same change.

## Bilingual SEO

- Index both `/ar` and `/en` (or equivalent).
- Reciprocal `hreflang`; never canonical all traffic to one language.
- Translate meta properly — not raw machine dump.
- Arabic pages: real RTL content density, not EN with `dir=rtl` only.

Example:

```html
<link rel="alternate" hreflang="ar" href="https://EXAMPLE.com/ar" />
<link rel="alternate" hreflang="en" href="https://EXAMPLE.com/en" />
<link rel="alternate" hreflang="x-default" href="https://EXAMPLE.com/ar" />
```

Replace `EXAMPLE.com` with real production host from env.

## Local SEO wiring

- Footer/header NAP = `docs/CONTACT.md` exactly.
- `tel:+201155804733` links; WhatsApp `wa.me/201155804733`.
- Schema `telephone`, `email`, `address` aligned.
- Document GBP setup steps for the owner (categories, services, photos).

## Tools to connect at launch

1. Google Search Console — verify domain/DNS or HTML tag via env
2. Bing Webmaster — import from GSC if possible
3. PageSpeed Insights / Lighthouse — fix SEO + performance audits
4. Rich Results Test — validate JSON-LD
5. Optional: GA4 / GTM IDs from env only

## On-page copy + keywords

- Use `marketing-copy` + `panel-engineering-copy` for readable text.
- Primary keywords in title, H1, first paragraph — once each, natural.
- Service sections named with glossary AR/EN terms.

## Anti-patterns

- Hidden keyword blocks
- Fake review schema
- Doorway pages per minor typo
- Claiming official distributor status for Schneider/ABB/etc. in meta

## Deeper refs

- [technical-checklist.md](technical-checklist.md)
- [schema-templates.md](schema-templates.md)
