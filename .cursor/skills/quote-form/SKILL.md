---
name: quote-form
description: >-
  Designs and implements the SH Electrical quick-quote / contact form and WhatsApp
  handoff. Use when building form fields, validation, panel-type selectors,
  brand-tier choices, dual-language labels, or lead submission wiring.
---

# Quote form

## When to use

Quick-quote wizard, contact form fields, validation, submit handlers, WhatsApp deep links from form state.

## Goal

Convert contractors/operators into a clear quote request with enough specs for Economic vs Premium pricing — without a fake online price calculator.

## Required fields

| Field | Type | Notes |
|-------|------|--------|
| Panel type | select / cards | Motor-pump, ATS, VFD, PLC, PFC, Other |
| Motor power | number + unit toggle | HP or kW (optional if ATS/PFC-only) |
| Brand tier | radio | Tier 1 Premium / Tier 2 Economic |
| Name or company | text | Required |
| Phone | tel | Required; store as entered; `dir="ltr"` |
| Project location | text | Optional but encouraged |
| Notes | textarea | Optional |

Conditional: if panel type is ATS or PFC, motor power can be optional or replaced with load/current note in Notes.

## UX

- Cards/segmented controls OK — this is an interaction container.
- Prefill panel type from URL (`?panel=ats`) when user clicked a solution.
- Show dual-tier explanation in one short line (glossary).
- Primary submit: send lead (webhook/API via env — never hardcode secrets).
- Secondary: **WhatsApp** with prefilled summary of selections (locale-matched).
- Success state: confirm next step (“We’ll reply with Economic and Premium options”) in EN+AR.
- Errors: inline, bilingual.

## WhatsApp prefill (pattern)

```
EN: Quote request — {panel}, {power}, {tier}. From {name}, {phone}. {notes}
AR: طلب مقايسة — {panel}, {power}, {tier}. من {name}، {phone}. {notes}
```

Link: `https://wa.me/{E164}?text=...` — number from `docs/CONTACT.md` / env (`TODO` until provided).

## Validation

- Phone required; basic length check for Egypt (`01…` local or `+20…`) — stay permissive, don’t block international wrongly.
- Panel type required.
- Tier required.
- Honeypot or simple bot protection if public.

## Privacy / hygiene

- No secrets in repo; `FORM_ENDPOINT`, `WHATSAPP_E164` in env.
- Don’t log full payloads to third-party analytics without consent copy.

## i18n

All labels/placeholders/errors via locale files — follow `bilingual-content`. Field values for panel types should use stable IDs (`ats`, `vfd`) with localized labels.

## Checklist

```
- [ ] Fields match table above
- [ ] EN + AR complete
- [ ] WhatsApp uses env/TODO number — not invented
- [ ] Solution deep-link prefills panel type
- [ ] Success + error states accessible
```
