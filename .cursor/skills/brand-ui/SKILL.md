---
name: brand-ui
description: >-
  Applies SH Electrical brand colors, typography, motion, and imagery. Use when styling
  components, choosing fonts, hero overlays, CSS variables, hover states, or
  avoiding generic AI visual defaults.
---

# Brand UI

## When to use

Visual design, CSS tokens, typography, motion, or image treatment.

## Read first

- `docs/BRAND.md`
- `PROJECT_BRIEF.md` (palette)

## Tokens (required)

```css
:root {
  --color-navy: #0F233C;
  --color-orange: #F26522;
  --color-white: #FFFFFF;
  --color-slate: #F4F6F9;
  --color-text: #0F233C;
  --color-text-muted: #5A6B7D;
  --color-on-navy: #FFFFFF;
}
```

- Navy = brand surface & authority.
- Orange = CTAs and small accents only.
- Slate = alternating section ground.

## Typography

- Arabic: Cairo or Tajawal.
- Latin: distinctive geometric sans (Manrope / Outfit / Plus Jakarta Sans). Do **not** ship Inter/Roboto/Arial as the sole stack.
- Pair both in `font-family` so AR/EN switches stay on-brand.

## Hero & imagery

- Full-bleed industrial photo (edge-to-edge). Use files under `assets/` when suitable.
- Navy scrim/gradient for text contrast; white or near-white type on photo.
- No inset rounded media cards in the hero; no floating badges on media.

## Motion (ship ≥2)

1. Hero text/CTA entrance (opacity + short translate)
2. Section reveal on scroll (subtle)
3. Button hover/focus (color/underline — no neon glow)

Keep duration short (~200–500ms); respect `prefers-reduced-motion`.

## Hard avoid

- Purple / indigo gradients
- Cream + serif + terracotta “template” look
- Emoji decoration
- Multi-layer soft shadows and glassmorphism stacks
- Card grids in the hero

## Component surfaces

| Surface | Treatment |
|---------|-----------|
| Hero | Full-bleed image + navy overlay |
| Solutions | Prefer open layout; light dividers; cards only if selectable |
| Form | Cards/fields OK — interaction container |
| Brands | Simple strip / grayscale or mono logos on slate |

## Checklist

```
- [ ] CSS variables match docs/BRAND.md
- [ ] Brand readable without nav (brand test)
- [ ] Orange reserved for actions
- [ ] Fonts load for both scripts
- [ ] Motion present but restrained
```
