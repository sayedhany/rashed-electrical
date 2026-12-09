---
name: panel-engineering-copy
description: >-
  Keeps panel, ATS, VFD, PLC, and shop-practice terminology accurate for SH Electrical
  marketing and forms. Use when naming solutions, writing technical blurbs,
  labels for DOL/Star-Delta/soft starter, or clarifying Tier 1 vs Tier 2 brands.
---

# Panel engineering copy

## When to use

Technical product naming, solution descriptions, form option labels, quality/engineering claims.

## Guardrails

- Accurate industrial language; no consumer metaphors.
- Prefer terms in `docs/GLOSSARY.md`.
- Do not invent ratings, IP classes, IEC/ISO numbers, or test procedures not in the brief.
- Conservative when unsure — shorter and safer beats specific-and-wrong.

## Product taxonomy (site)

| Family | Includes | Buyer outcome |
|--------|----------|---------------|
| Electrical distribution | MDB, SDB, DB, lighting & power panels | Organized main/sub distribution |
| Motor & pump control | DOL, Star/Delta, soft starter, VFD | Controlled starting / speed for pumps & motors |
| ATS | Grid ↔ generator transfer, interlocks, phase sequence, ATS controllers | Safe automatic power transfer |
| PLC & HMI | Custom automation panels | Machine / line / irrigation control |
| BMS | Building management interface / control cabinets | HVAC & building automation I/O |
| Fire | Fire alarm interface, firefighting pump / zone panels | Contractor fire packages |
| Power factor correction | Capacitor bank panels | Reduce utility PF penalties |
| Documentation & support | As-built CAD, numbering, insulation/continuity tests, 1-year assembly warranty | Maintainable, inspectable panels |

## Starter types (do not confuse)

| Term | Meaning (short) |
|------|-----------------|
| DOL | Full-voltage direct start — simple, higher inrush |
| Star/Delta | Reduced-voltage start via winding reconnection |
| Soft starter | Electronic reduced-voltage / torque control at start |
| VFD / inverter | Variable frequency & voltage — speed control |

## Brand tiers (copy-safe)

- **Tier 1 (Premium / heavy duty):** Schneider Electric, ABB, Siemens, Omron  
- **Tier 2 (Economic / cost-effective industrial):** LS Electric, CHINT, Delta (PLC/HMI/VFD), Lovato, Tense, Mean Well, Elsewedy Cables  

Always frame as client-budget choice — never insult Tier 2.

## Quality claims allowed (from brief)

- Neat cable ducts  
- Full wire numbering (cable markers)  
- Insulated ferrules/lugs on terminations  
- Strict color-coding  
- 100% genuine components (within chosen tier)  
- Printed as-built schematic in door pocket  
- Pre-delivery testing  
- 1-year **assembly** warranty (not a blanket product OEM warranty claim)

## Phrases to avoid

- “Military-grade”, “unlimited warranty”, “fully IEC-certified panel shop” without evidence  
- Mixing “inverter” as UPS vs VFD without context — on this site **inverter ≈ VFD** unless copy is about power backup  
- Calling every panel a “smart IoT panel” unless PLC/HMI scope is real

## Form option labels (EN → AR)

Use glossary; keep abbreviations in Latin: `Star/Delta`, `VFD`, `ATS`, `PLC`.

## Checklist

```
- [ ] Terminology matches glossary
- [ ] Starter / VFD / ATS distinctions correct
- [ ] Tier lists unchanged unless brief updates
- [ ] No invented certifications
```
