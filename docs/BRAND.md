# Brand — SH Electrical & Control Systems

## Identity

| Item | Value |
|------|--------|
| Legal / display name | SH Electrical & Control Systems |
| Arabic name | SH للأنظمة الكهربائية والتحكم |
| Short mark | SH |
| Tagline EN | Electrical Panels • Control • ATS • BMS • Fire |
| Tagline AR | اللوحات الكهربائية • التحكم • ATS • BMS • الفاير |
| Founder | El-Sayed Hany Mohamed El-Sayed Rashed |
| Market | Greater Cairo & industrial zones (Egypt) |

## Voice

- Authoritative, engineering-driven, practical, B2B.
- Speak to contractors and plant operators — not consumers.
- Prefer specifics (wire numbering, ferrules, as-built drawings) over adjectives (“best”, “world-class”).
- Never hypey, never startup-speak, never emoji-heavy marketing.

## Color tokens

| Token | Hex | Role |
|-------|-----|------|
| `--color-navy` | `#0F233C` | Primary surfaces, headlines, trust |
| `--color-orange` | `#F26522` | CTA, accents, energy |
| `--color-white` | `#FFFFFF` | Page / card backgrounds |
| `--color-slate` | `#F4F6F9` | Section backgrounds, subtle panels |
| `--color-text` | `#0F233C` | Body (on light) |
| `--color-text-muted` | `#5A6B7D` | Secondary copy |
| `--color-on-navy` | `#FFFFFF` | Text on navy |

Orange is for action only — not large backgrounds. Navy owns brand presence. **SH** mark uses orange.

## Typography

| Role | Recommendation |
|------|----------------|
| Arabic UI / body | Cairo or Tajawal |
| Latin display / UI | Distinctive geometric sans (e.g. Manrope, Outfit, Plus Jakarta Sans) — **not** Inter/Roboto/Arial alone |
| Weights | Regular 400, Medium 500, Bold 700 |
| Direction | `dir="rtl"` for AR; `dir="ltr"` for EN |

Pair Latin + Arabic stacks so both scripts look intentional and equally weighted.

## Imagery

- Real industrial context: control panels, neat wiring, workshop, site commissioning.
- Prefer photos from `assets/` when available.
- Full-bleed hero; dark navy gradient overlay for text legibility.
- No stock “handshake” / abstract circuit art as the primary visual.

## Logo usage

- Primary mark: typographic **SH** (orange) + “Electrical & Control Systems” / Arabic descriptor via `BrandLogo`.
- Do not use the retired Rashed lockup image as the live brand.
- Brand must read as a **hero-level** signal in the first viewport — not only nav text.
- Component brand artwork lives in `public/brands/` (Powered by). Logos identify parts we commonly install — not official distributor status unless confirmed.
- Do not invent client logos or unapproved co-branding.

## Motion

Ship 2–3 intentional motions, e.g.:

1. Hero content fade/slide-in on load
2. Subtle solution-row reveal on scroll
3. CTA hover / focus feedback

Avoid continuous glow, parallax noise, or autoplaying carousels in the hero.

## Anti-patterns

- Purple / indigo gradients
- Cream + serif + terracotta “AI default” look
- Card-heavy dashboards in the hero
- Floating badges, promo chips, or emoji clusters on media
- Invented ISO / certification claims
