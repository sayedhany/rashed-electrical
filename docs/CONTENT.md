# Content map — landing page

Source of truth for section purpose and approved messaging angles. Copy drafts live in `src/lib/messages.ts` — do not invent claims beyond `PROJECT_BRIEF.md`.

## Homepage section order (slim conversion path)

| # | Section | Purpose | Primary CTA |
|---|---------|---------|-------------|
| — | Hero | Brand + one promise + action (ad landing) | Quote + WhatsApp |
| 01 | About | Workshop positioning + deliverables | Soft → quote |
| 02 | Why / dual-tier | Conversion: Economic vs Premium + reasons | Dual-tier quote + products link |
| 03 | Core solutions | Show what we build | Deep-link to solution pages + products |
| — | CTA band | Mid-page conversion for ads | Quote + WhatsApp |
| 04 | Partner brands (Powered by) | Component credibility by tier | Soft → quote |
| 05 | FAQ | Dual-tier, prices, speed, warranty, coverage | Soft → quote |
| 06 | Quick quote / contact | Capture lead | Submit + WhatsApp |
| — | Sticky WhatsApp | Persistent mobile ad conversion | WhatsApp |

## Secondary routes (moved off homepage)

| Route | Content |
|-------|---------|
| `/about/` | About SH — who we are, focus areas, deliverables |
| `/products/` | Common products catalog + indicative EGP ranges |
| `/industries/` | Who we build for |
| `/process/` | Brief → design → assembly → test → handover |
| `/coverage/` | Service area + map |
| `/workshop/` | Quality standards + gallery |
| `/solutions/` | All solution pages index |
| `/quote/` | Standalone quote form |
| `/[service]/` | Per-solution detail (distribution, ATS, VFD, …) |

Price ranges live in `src/lib/products.ts` — edit there when shop rates change. Always show the disclaimer (indicative, not a fixed offer).

## Advertising notes

- Landing URL for ads: locale home (`/ar/` or `/en/`) — keep hero budget clean and homepage slim.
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

Four concrete reasons + Economic vs Premium columns using Tier 1 / Tier 2 brands from the brief only. Secondary CTA links to `/products/`.

## Industries (`/industries/`)

Water wells & pumps, generators / ATS, HVAC / BMS & firefighting, factories & maintenance, machine builders, farms & irrigation — outcome language, not slogans.

## Process (`/process/`)

Five steps: Brief → Design → Assembly → Testing → Handover.

## Coverage (`/coverage/`)

Gesr El Suez, El Obour, 10th of Ramadan, 6th of October, El Salam, Ismailia Desert Road, Greater Cairo — other governorates by arrangement. Includes map section.

## Solutions (grid on home + `/solutions/`)

1. Electrical distribution (MDB / SDB / DB, lighting & power)
2. Motor & pump control (DOL, Star/Delta, soft starter, VFD)
3. ATS panels
4. VFD panels
5. PLC / HMI automation
6. BMS panels
7. Fire alarm & firefighting panels
8. Power factor correction

## Quality pillars (`/workshop/`)

- Neat ducts, wire numbering, ferrules/lugs, color-coding
- Genuine Tier 1 / Tier 2 components
- As-built schematic in door pocket + pre-delivery testing
- Dual-tier quoting (Economic vs Premium) and 1-year assembly warranty

## Brands strip

**Tier 1:** Schneider Electric, ABB, Siemens, Omron  
**Tier 2:** LS Electric, CHINT, Delta, Lovato, Tense, Mean Well, Elsewedy  

## FAQ

Answer Economic vs Premium, quote inputs, indicative prices, reply speed, warranty scope, commissioning, coverage, single-tier requests, full electrical scope (not control-only).

## Locales

- Default: support EN (LTR) and AR (RTL) with a language toggle.
- Every string in UI, forms, errors, and WhatsApp prefill must exist in both locales.

## Out of scope for v1

- Blog, career pages, invented case studies
- Live pricing calculators (quote form collects specs only)
- Fake testimonials or client logos
- Fake urgency / countdown for ads
