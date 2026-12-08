# Content map — landing page

Source of truth for section purpose and approved messaging angles. Copy drafts live in `src/lib/messages.ts` — do not invent claims beyond `PROJECT_BRIEF.md`.

## Section order

| # | Section | Purpose | Primary CTA |
|---|---------|---------|-------------|
| — | Hero | Brand + one promise + action (ad landing) | Quote + WhatsApp |
| 01 | About | Workshop positioning + deliverables | Soft → quote |
| 02 | Why / dual-tier | Conversion: Economic vs Premium + reasons | Dual-tier quote |
| 03 | Core solutions | Show what we build | Deep-link to quote with panel type |
| 04 | Common products | Catalog cards with images + indicative EGP price ranges | Prefill quote |
| — | CTA band | Mid-page conversion for ads | Quote + WhatsApp |
| 05 | Industries | Who buys (wells, gensets, HVAC, factories, OEMs, farms) | Soft → quote |
| 06 | Process | Brief → design → assembly → test → handover | Soft → quote |
| 07 | Coverage | Greater Cairo / industrial zones for local ads | Soft → quote |
| 08 | Quality & standards | Prove engineering discipline | Soft → quote |
| 09 | Partner brands | Component credibility by tier | None (trust strip) |
| 10 | FAQ | Dual-tier, prices, speed, warranty, coverage | Soft → quote |
| 11 | Quick quote / contact | Capture lead | Submit + WhatsApp |
| — | Sticky WhatsApp | Persistent mobile ad conversion | WhatsApp |

Price ranges live in `src/lib/products.ts` — edit there when shop rates change. Always show the disclaimer (indicative, not a fixed offer).

## Advertising notes

- Landing URL for ads: locale home (`/ar/` or `/en/`) — keep hero budget clean.
- Primary conversion: `#quote` + WhatsApp sticky.
- Dual-tier comparison is the main differentiator for paid traffic — do not invent discounts or “limited time” urgency.
- Meta description should mention dual-tier + WhatsApp + Greater Cairo.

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

## Why / dual-tier

Four concrete reasons + Economic vs Premium columns using Tier 1 / Tier 2 brands from the brief only.

## Industries

Water wells & pumps, generators / ATS, HVAC & firefighting, factories & maintenance, machine builders, farms & irrigation — outcome language, not slogans.

## Process

Five steps: Brief → Design → Assembly → Testing → Handover.

## Coverage

Gesr El Suez, El Obour, 10th of Ramadan, El Salam, Ismailia Desert Road, Greater Cairo — other governorates by arrangement.

## Solutions (grid)

1. Motor & pump control (DOL, Star/Delta, soft starter, VFD)
2. ATS panels
3. VFD panels
4. PLC / HMI automation
5. Power factor correction

## Quality pillars

- Neat ducts, wire numbering, ferrules/lugs, color-coding
- Genuine Tier 1 / Tier 2 components
- As-built schematic in door pocket + pre-delivery testing
- Dual-tier quoting (Economic vs Premium) and 1-year assembly warranty

## Brands strip

**Tier 1:** Schneider Electric, ABB, Siemens, Omron  
**Tier 2:** LS Electric, CHINT, Delta, Lovato, Tense, Mean Well, Elsewedy  

## FAQ

Answer Economic vs Premium, quote inputs, indicative prices, reply speed, warranty scope, commissioning, coverage, single-tier requests.

## Locales

- Default: support EN (LTR) and AR (RTL) with a language toggle.
- Every string in UI, forms, errors, and WhatsApp prefill must exist in both locales.

## Out of scope for v1

- Blog, career pages, invented case studies
- Live pricing calculators (quote form collects specs only)
- Fake testimonials or client logos
- Fake urgency / countdown for ads
