# Quote form field spec

Stable IDs for implementation. Labels come from locale files / glossary.

## `panelType` options

| ID | EN label | AR label |
|----|----------|----------|
| `distribution` | Electrical distribution | لوحة توزيع كهربائية |
| `motor-pump` | Motor & pump control | لوحة تحكم محركات ومضخات |
| `ats` | ATS panel | لوحة تحويل تلقائي (ATS) |
| `vfd` | VFD panel | لوحة محول تردد (VFD) |
| `plc` | PLC / HMI automation | أتمتة PLC / HMI |
| `bms` | BMS panel | لوحة BMS |
| `fire` | Fire alarm & firefighting | إنذار ومكافحة حريق |
| `pfc` | Power factor correction | تحسين معامل القدرة |
| `other` | Other / not sure | أخرى / غير متأكد |

## `brandTier` options

| ID | EN | AR |
|----|----|-----|
| `tier1` | Tier 1 — Premium (Schneider, ABB, Siemens, Omron) | الفئة الأولى — ممتاز |
| `tier2` | Tier 2 — Economic (LS, CHINT, Delta, …) | الفئة الثانية — اقتصادي |

## `powerUnit`

`hp` | `kw`

## URL prefill

`?panel=distribution|ats|vfd|plc|motor-pump|bms|fire|pfc` maps to `panelType`.
