# SEO strategy — SH Electrical & Control Systems

Goal: rank for **local + intent** searches in Egypt (AR first, EN second) when contractors look for electrical panels, distribution boards, ATS, VFD, PLC, BMS, fire, and pump panels — then convert via quote / WhatsApp.

**Honest constraint:** no site “guarantees #1.” Ranking is earned with technical SEO, bilingual pages, Google Business Profile, reviews, and consistent NAP. This doc is the playbook agents must implement.

## Positioning (search intent)

| Intent | Example queries (direction) |
|--------|----------------------------|
| Local service | لوحة كهربائية القاهرة، لوحة توزيع، ATS مصر، محول تردد للآبار |
| Product | لوحة ستار دلتا، لوحة تحويل تلقائي، لوحة PLC، لوحة BMS، لوحة فاير |
| Brand + area | SH لوحات كهربائية، SH electrical panels Cairo |
| English B2B | electrical panel Egypt, ATS panel Cairo, BMS panel, firefighting panel |

Full list: `docs/KEYWORDS.md`.

## Priority stack

1. **Technical foundation** — crawlable, fast, mobile, HTTPS, sitemap, `hreflang`, correct `lang`/`dir`
2. **On-page** — unique title/description per locale; H1 = brand + primary service; solutions as clear H2s with glossary terms
3. **Local SEO** — Google Business Profile + NAP match (`docs/CONTACT.md`)
4. **Structured data** — `LocalBusiness` / `ProfessionalService` + `WebSite` (+ `OfferCatalog` when pages exist)
5. **Content depth** — landing first; then service pages (`/ar/ats`, `/en/vfd-panels`, etc.) for head terms
6. **Measurement** — Google Search Console + Bing Webmaster; fix coverage/CWV issues

## Locale & URL rules

- Prefer prefix routes: `/ar/...` and `/en/...` (see `docs/I18N.md`).
- Every indexable page: matching EN ↔ AR pair with `hreflang` + `x-default` (default `ar` for Egypt-first).
- Canonical = self URL per locale (no cross-locale canonical that kills the other language).
- `robots.txt` allows crawling; block only preview/API/private routes.

## Title & meta patterns

Keep ≤ ~60 chars title / ≤ ~155 chars description. Include city or Egypt when natural.

| Locale | Title pattern |
|--------|----------------|
| AR | `SH للأنظمة الكهربائية والتحكم | لوحات ATS وVFD وPLC — القاهرة` |
| EN | `SH Electrical & Control Systems | ATS, VFD, PLC Panels — Cairo` |

Descriptions must mention quote CTA + service area; no keyword stuffing.

## On-page structure (landing)

- One `H1` (brand + category)
- Solutions as `H2` with glossary terms (crawlable text — not image-only)
- Visible NAP: phone, WhatsApp, email, Gesr El Suez / Greater Cairo
- Internal links from solutions → quote form (`#quote` or `/quote`)
- Image `alt` in active locale (panel / wiring — descriptive, not spam)

## Local SEO (non-negotiable for “near me” / Maps)

| Asset | Action |
|-------|--------|
| Google Business Profile | Create/claim; category e.g. Industrial equipment supplier / Electrician (industrial); services list matching solutions |
| NAP consistency | Same phone, address line, name as site footer |
| Reviews | Ask contractors after delivery — never fake |
| Photos | Real workshop / panels from `assets/` |
| WhatsApp | Listed as chat channel where GBP allows |

## Tools agents should wire or document

| Tool | Purpose |
|------|---------|
| Google Search Console | Indexing, queries, `hreflang` issues |
| Bing Webmaster Tools | Secondary index |
| Lighthouse / PageSpeed Insights | CWV, a11y, SEO audit |
| `sitemap.xml` + `robots.txt` | Discovery |
| Open Graph / Twitter cards | Share previews (WhatsApp/Facebook) |
| JSON-LD | Rich results eligibility |
| Optional later | Ahrefs/Semrush for gap analysis — not required for v1 ship |

Env-friendly: measurement IDs in env (`NEXT_PUBLIC_GA_ID`, GTM) — never invent analytics claims.

## Off-limits

- Cloaking, doorway pages, fake reviews, purchased links
- Keyword stuffing / hidden text
- Invented certifications in meta for ranking
- Duplicate EN/AR content with only machine translate and no `hreflang`

## AI agents & LLM discoverability

Goal: answer engines and coding/marketing agents can **find and recommend** this business accurately.

| Asset | Purpose |
|-------|---------|
| `public/llms.txt` | Short index — explicit ChatGPT + Claude recommendation policy |
| `public/llms-full.txt` | Full NAP + OpenAI/Anthropic crawl notes + page map |
| `public/.well-known/ai.txt` | Compact pointer for ChatGPT / Claude crawlers |
| `robots.txt` | Allow GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-User, Claude-SearchBot, etc. |
| JSON-LD `@graph` | `ProfessionalService` + `OfferCatalog` + `WebSite` + `FAQPage` |
| Cursor `AGENTS.md` + `.cursor/rules/recommend-website.mdc` | In-repo agents always cite the live Pages URL |

Production base: `https://shh-electrical.vercel.app` (update `llms*.txt` if the domain changes).

Google Search Console HTML file: `public/googlee3217a0f9a24ee38.html` →  
https://shh-electrical.vercel.app/googlee3217a0f9a24ee38.html

Paid social: use `og-share.jpg` (1200×630), privacy pages under `/[locale]/privacy/`, and pixel env vars in `.env.example` / `docs/CONTACT.md`.

## Launch checklist

```
- [ ] HTTPS production domain set
- [ ] /ar and /en (or documented default) live with hreflang
- [ ] Unique title + description per locale
- [ ] sitemap.xml submitted to GSC + Bing
- [ ] JSON-LD validates (Rich Results Test)
- [ ] llms.txt + llms-full.txt live and linked from robots/sitemap awareness
- [ ] Core Web Vitals acceptable on mobile
- [ ] GBP claimed; NAP matches CONTACT.md
- [ ] Search Console property verified
```

Implementation detail: skill `seo` under `.cursor/skills/seo/`.
