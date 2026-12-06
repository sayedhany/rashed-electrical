# Content map — landing page

Source of truth for section purpose and approved messaging angles. Copy drafts live in skills / locale files — do not invent claims beyond `PROJECT_BRIEF.md`.

## Section order

| # | Section | Purpose | Primary CTA |
|---|---------|---------|-------------|
| 1 | Hero | Brand + one promise + action | Quote + WhatsApp |
| 2 | Core solutions | Show what we build | Deep-link to quote with panel type |
| 3 | Common products | Catalog cards with images + indicative EGP price ranges | Prefill quote |
| 4 | Quality & standards | Prove engineering discipline | Soft → quote |
| 5 | Partner brands | Component credibility by tier | None (trust strip) |
| 6 | Quick quote / contact | Capture lead | Submit + WhatsApp |

Price ranges live in `src/lib/products.ts` — edit there when shop rates change. Always show the disclaimer (indicative, not a fixed offer).

## Hero budget

First viewport may contain **only**:

- Brand name / logo
- One headline
- One supporting sentence
- CTA group (Request a Quote + WhatsApp)
- One dominant full-bleed industrial image

No stats, address blocks, brand logos, or secondary promos in the hero.

## Solutions (grid)

Present these four as primary (match brief):

1. Motor & pump control (DOL, Star/Delta, soft starter, VFD)
2. ATS panels
3. PLC / HMI automation
4. Power factor correction (or fold under “panels” if space is tight — prefer visible)

Each item: short title + one-line outcome for the buyer (uptime, safe transfer, control, lower penalties).

## Quality pillars

Use only claims grounded in the brief:

- Neat ducts, wire numbering, ferrules/lugs, color-coding
- Genuine Tier 1 / Tier 2 components
- As-built schematic in door pocket + pre-delivery testing
- Dual-tier quoting (Economic vs Premium) and 1-year assembly warranty

## Brands strip

**Tier 1:** Schneider Electric, ABB, Siemens, Omron  
**Tier 2:** LS Electric, CHINT, Delta, Lovato, Tense, Mean Well, Elsewedy  

Do not add logos without files/approval. Text names are fine until assets exist.

## Locales

- Default: support EN (LTR) and AR (RTL) with a language toggle.
- Every string in UI, forms, errors, and WhatsApp prefill must exist in both locales.
- See `docs/GLOSSARY.md` and skill `bilingual-content`.

## Out of scope for v1

- Blog, career pages, invented case studies
- Live pricing calculators (quote form collects specs only)
- Fake testimonials or client logos
