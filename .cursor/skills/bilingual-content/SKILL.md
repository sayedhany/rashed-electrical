---
name: bilingual-content
description: >-
  Implements EN/AR copy, locale files, language toggle, and RTL layout for the
  SH Electrical site. Use when adding translations, Arabic strings, dir=rtl, i18n
  dictionaries, WhatsApp prefill locale, or fixing mirrored layouts.
---

# Bilingual content (EN / AR + RTL)

## When to use

Any user-facing string, layout mirroring, or language switch work.

## Source of truth

1. `docs/GLOSSARY.md` — preferred term pairs
2. `docs/CONTENT.md` — section intent
3. `docs/BRAND.md` — voice
4. Never invent contact data — `docs/CONTACT.md`

## Rules

1. **Every** user-facing string ships in EN and AR together (labels, buttons, errors, empty states, `aria-label`, WhatsApp prefill).
2. Arabic uses `dir="rtl"` and `lang="ar"` on the document or locale root; English uses `dir="ltr"` `lang="en"`.
3. Prefer glossary terms; keep brand names and ATS/VFD/PLC/HMI/DOL in Latin.
4. Do not machine-translate engineering claims into awkward Arabic — short, clear B2B MSA.
5. Logical CSS properties (`margin-inline-start`, `padding-inline`, `inset-inline-start`, `text-align: start`) over `left`/`right` where possible.
6. Icons that imply direction (chevrons, arrows) must flip in RTL; brand logos and product photos do not mirror.
7. Numbers in specs (kW, HP, IP) stay consistent; do not mix digit systems in one form.

## Implementation checklist

```
- [ ] Locale dictionary or next-intl/i18n messages updated EN + AR
- [ ] <html> or layout root reflects lang + dir for active locale
- [ ] Language toggle persists (cookie/localStorage) and does not break form state
- [ ] Forms: labels, placeholders, validation messages bilingual
- [ ] Fixed elements (sticky CTA, WhatsApp float) respect inline-start/end
- [ ] No clipped Arabic (font stack includes Cairo or Tajawal)
```

## Suggested message shape

```ts
// messages/en.json & messages/ar.json — same keys
{
  "cta": {
    "requestQuote": "Request a Quote", // AR: اطلب مقايسة الآن
    "whatsapp": "WhatsApp"
  }
}
```

Keys are English-semantic; values carry locale text. Never hardcode only one language in components.

## RTL layout pitfalls

| Issue | Fix |
|-------|-----|
| Absolute `left`/`right` | Use logical inset or `[dir=rtl]` overrides |
| `transform: translateX` nudges | Flip sign under RTL or use logical motion |
| `background-position` for hero text side | Swap under `[dir=rtl]` |
| Input `tel`/`email` | Keep LTR for the value (`dir="ltr"` on field) |

## Copy handoff

If writing new marketing lines, run `marketing-copy` then localize here.  
If naming panel types, run `panel-engineering-copy` then sync glossary if a new term is approved.
