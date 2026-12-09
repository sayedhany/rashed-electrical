---
name: landing-page
description: >-
  Builds and edits the SH Electrical marketing landing page sections and layout order.
  Use when creating the homepage, hero, solutions grid, quality section, brands
  strip, or page structure — not for form field logic alone.
---

# Landing page

## When to use

Homepage / landing structure, section order, hero composition, or section scaffolding.

## Read first

1. `PROJECT_BRIEF.md`
2. `docs/CONTENT.md`
3. `docs/BRAND.md`
4. Then `brand-ui`, `marketing-copy`, `bilingual-content` as needed

## Fixed homepage order (slim conversion path)

1. **Hero** — brand, one headline, one support line, Quote + WhatsApp, full-bleed image
2. **About** — workshop positioning + deliverables list
3. **Why / dual-tier** — Economic vs Premium + conversion reasons (ad landing)
4. **Core solutions** — distribution, pump/motor, ATS, VFD, PLC, BMS, fire (± PFC)
5. **CTA band** — mid-page Quote + WhatsApp; sticky WhatsApp on mobile
6. **Partner brands (Powered by)** — Tier 1 / Tier 2 strip
7. **FAQ** — dual-tier, prices, speed, warranty, coverage
8. **Quick-quote / contact** — use `quote-form` skill for behavior

## Secondary routes (not on homepage)

| Route | Sections |
|-------|----------|
| `/about/` | About SH + focus areas + deliverables |
| `/products/` | Common products + indicative EGP ranges |
| `/industries/` | Industries grid |
| `/process/` | Brief → handover |
| `/coverage/` | Coverage + map |
| `/workshop/` | Quality + gallery |

Do not reorder the homepage without an explicit product decision.

## Hero rules (non-negotiable)

- One composition, full-bleed visual plane
- Brand is hero-level (not only a nav word)
- No cards, stats, logo clouds, or promo chips in the first viewport
- Primary CTA: Request a Quote / اطلب مقايسة الآن + WhatsApp secondary

## Section pattern

Each section:

- One purpose
- One headline
- One short supporting sentence
- Content that serves that purpose only

## Layout notes

- Prefer CSS grid/flex with logical properties for RTL readiness
- Solutions: 2×2 on desktop, stacked on mobile; selection may deep-link `?panel=` into the form
- Quality: four concrete pillars — no vague “quality is our passion”
- Brands: single strip; label tiers if space allows
- Form: last major block before footer

## Footer (minimal)

Company name, service-area line from brief, language toggle if not in header, contact TODOs from `docs/CONTACT.md` — never invent numbers.

## Checklist

```
- [ ] Section order matches CONTENT.md
- [ ] Hero passes brand test (brand survives without nav)
- [ ] EN + AR strings present (bilingual-content)
- [ ] No invented certifications or client logos
- [ ] Mobile: readable type, tappable CTAs, no horizontal overflow
```
