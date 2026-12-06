# Content map — landing page

Source of truth for section purpose and approved messaging angles. Copy drafts live in `src/lib/messages.ts` — do not invent claims beyond `PROJECT_BRIEF.md`.

## Section order

| # | Section | Purpose | Primary CTA |
|---|---------|---------|-------------|
| — | Hero | Brand + one promise + action | Quote + WhatsApp |
| 01 | About | Workshop positioning + deliverables | Soft → quote |
| 02 | Core solutions | Show what we build | Deep-link to quote with panel type |
| 03 | Common products | Catalog cards with images + indicative EGP price ranges | Prefill quote |
| 04 | Industries | Who buys (wells, gensets, HVAC, factories, OEMs, farms) | Soft → quote |
| 05 | Process | Brief → design → assembly → test → handover | Soft → quote |
| 06 | Quality & standards | Prove engineering discipline | Soft → quote |
| 07 | Partner brands | Component credibility by tier | None (trust strip) |
| 08 | FAQ | Dual-tier, quote inputs, warranty, coverage | Soft → quote |
| 09 | Quick quote / contact | Capture lead | Submit + WhatsApp |

Price ranges live in `src/lib/products.ts` — edit there when shop rates change. Always show the disclaimer (indicative, not a fixed offer).

## Hero budget

First viewport may contain **only**:

- Brand name / logo
- One headline
- One supporting sentence
- CTA group (Request a Quote + WhatsApp)
- One dominant full-bleed industrial image

No stats, address blocks, brand logos, or secondary promos in the hero.

## About

Coverage areas and deliverables only from the brief (as-built, numbering, ferrules, testing, 1-year assembly warranty). No invented ISO or client logos.

## Industries (inspired by regional panel shops)

Water wells & pumps, generators / ATS, HVAC & firefighting, factories & maintenance, machine builders, farms & irrigation — outcome language, not slogans.

## Process

Five steps: Brief → Design → Assembly → Testing → Handover. Matches how serious Egyptian / regional shops describe delivery without inventing certifications.

## Solutions (grid)

Present these as primary (match brief):

1. Motor & pump control (DOL, Star/Delta, soft starter, VFD)
2. ATS panels
3. VFD panels
4. PLC / HMI automation
5. Power factor correction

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

## FAQ

Answer Economic vs Premium, quote inputs, warranty scope, commissioning, and coverage areas — conservative language only.

## Locales

- Default: support EN (LTR) and AR (RTL) with a language toggle.
- Every string in UI, forms, errors, and WhatsApp prefill must exist in both locales.
- See `docs/GLOSSARY.md` and skill `bilingual-content`.

## Out of scope for v1

- Blog, career pages, invented case studies
- Live pricing calculators (quote form collects specs only)
- Fake testimonials or client logos
