# SH Electrical & Control Systems — Brand Identity & Workshop Opening Kit

Everything in `branding/` is print- and signmaker-ready for opening a physical workshop / office in Greater Cairo (stored outside `public/` so it does not inflate the Vercel web deployment).

---

## 1. Color Specifications (Give Directly to Printers & Signmakers)

| Role | Hex | RGB | CMYK (Offset / Vinyl Print) | Industrial Coating / RAL Match |
|---|---|---|---|---|
| **Deep Navy** (Primary) | `#0F233C` | `15, 35, 60` | `C95 M78 Y45 K54` | RAL 5011 (Steel Blue) / RAL 5004 |
| **Industrial Safety Orange** (Accent) | `#F26522` | `242, 101, 34` | `C0 M72 Y95 K0` | RAL 2004 (Pure Orange) / Pantone 165 C |
| **Architectural White** | `#FFFFFF` | `255, 255, 255` | `C0 M0 Y0 K0` | RAL 9016 |
| **Slate Gray** (Secondary surface) | `#F4F6F9` | `244, 246, 249` | `C3 M2 Y1 K0` | RAL 7035 (Light Gray — standard panel finish) |

> **Rule of thumb:** Navy (`#0F233C`) owns 70–80% of physical surfaces (fascia backgrounds, workwear, card fronts, headers). Orange (`#F26522`) is strictly for the **SH** mark, divider lines, safety notices, and phone/CTA highlights.

---

## 2. Typography

- **Arabic:** `Cairo` or `Tajawal` (Bold 700 for headlines, Medium/SemiBold 500–600 for service lists).
- **English / Numbers:** `Outfit` or `Manrope` (Bold 700 for `SH` and phone numbers, SemiBold 600 for engineering tags).
- When handing `.svg` files to an Egyptian print shop or CorelDRAW/Illustrator signmaker, convert text to **Curves / Outlines** (`Ctrl+Shift+O` in Illustrator) if they do not have `Cairo` & `Outfit` installed.

---

## 3. Print-Ready Vector Assets (`branding/vector/`)

| Asset | File | Recommended Physical Size & Egyptian Print Specs |
|---|---|---|
| **Square Mark** | `vector/logo-mark-square.svg` | Avatar, embroidery patch (`8×8 cm`), hard-hat decal (`5×5 cm`), laser mark |
| **Bilingual Logo (On Light)** | `vector/logo-primary-on-light.svg` | Invoices, envelopes, white walls, white vans |
| **Bilingual Logo (On Dark)** | `vector/logo-primary-on-dark.svg` | Navy signage, workwear back print, dark folders |
| **Storefront Fascia Sign** | `vector/shop-facade-sign.svg` | **300×80 cm** (or scaled to shopfront width). **4mm matte navy Alucobond** cladding + **3D CNC/laser-cut acrylic letters** (10mm white/orange acrylic with internal waterproof LED modules) |
| **Glass Door Decal** | `vector/door-hours-decal.svg` | **60×84 cm** matte laminated outdoor vinyl (or frosted-glass backing) applied inside/outside entrance door; update working hours before cutting |
| **Business Card (Front)** | `vector/business-card-front.svg` | **90×50 mm** (add 3 mm bleed). **350–400 gsm Couché / Bristol**, matte velvet lamination + optional Spot UV on the orange `SH` mark |
| **Business Card (Back)** | `vector/business-card-back.svg` | Double-sided on the same 350–400 gsm stock |
| **Panel & Boiler Nameplate** | `vector/panel-nameplate-sticker.svg` | **100×50 mm**. **Anodized brushed aluminum (0.8–1.0 mm) laser-etched/screen-printed** with 4 corner rivets for MDB/ATS/Boiler cabinets, OR **3M/waterproof silver PVC sticker** for smaller DBs |
| **Workshop Roll-Up Standee** | `vector/rollup-banner.svg` | **85×200 cm** anti-curl PVC banner on heavy-base aluminum roll-up cassette (reception corner & trade expos) |
| **A4 Letterhead / Quotation** | `vector/letterhead-a4.svg` | **210×297 mm** on **100–120 gsm matte white bond paper** — used for printed dual-tier quotations, invoices, and As-Built schematic cover sheets |
| **Company Rubber Stamps** | `vector/rubber-stamp.svg` | **Circular 45×45 mm** (official documents & As-Built sign-off) + **Rectangular 55×22 mm** (invoices, gate passes & warranty cards) in **Dark Navy ink pad** |

---

## 4. Photorealistic Reference Mockups (`branding/mockups/`)

Use these images when briefing your signmaker, uniform tailor, and vehicle wrapper, as well as for your **Google Business Profile** and social media launch posts:

- `mockups/mockup-storefront-sign.jpg` — Exterior Alucobond fascia + illuminated 3D letters + glass door
- `mockups/mockup-business-cards.jpg` — Matte navy/white double-sided business cards
- `mockups/mockup-workwear-uniform.jpg` — Navy technician polo, orange-piped work jacket, and white electrical safety helmet
- `mockups/mockup-panel-nameplate.jpg` — Riveted anodized metal nameplate on steel cabinet door
- `mockups/mockup-rollup-reception.jpg` — Workshop reception wall 3D logo + roll-up standee
- `mockups/mockup-van-branding.jpg` — White Greater Cairo delivery/service van wrap

---

## 5. Workshop Opening Physical Checklist

1. **Before printing anything:** Add your exact **building/street number** in Gesr El Suez to `docs/CONTACT.md`, `shop-facade-sign.svg`, `door-hours-decal.svg`, and `letterhead-a4.svg` (currently lists `Gesr El Suez, Cairo`).
2. **Exterior & Entrance:** Order the Alucobond + 3D acrylic fascia sign (`shop-facade-sign.svg`) and glass door hours vinyl (`door-hours-decal.svg`).
3. **Reception & Sales:** Print 1× roll-up banner (`rollup-banner.svg`), 500–1,000× double-sided business cards (`business-card-front/back.svg`), A4 quotation/As-Built sheets (`letterhead-a4.svg`), and 2× self-inking navy stamps (`rubber-stamp.svg`).
4. **Every Panel & Steam Boiler Built:** Rivet or stick `panel-nameplate-sticker.svg` onto the cabinet door, stamp the As-Built schematic inside the door pocket, and attach the **1-Year Assembly Warranty**.
5. **Field Team & Delivery:** Embroider `logo-mark-square.svg` on navy polos/jackets, apply 5×5 cm helmet decals, and optionally print the downloadable [sh-product-catalog.pdf](../public/catalog/sh-product-catalog.pdf) for contractor visits.
6. **Digital Sync:** Upload `mockup-storefront-sign.jpg` (or your real installed storefront photo once mounted) + real workshop photos to **Google Business Profile** linking to `https://shh-electrical.vercel.app/ar/`.
