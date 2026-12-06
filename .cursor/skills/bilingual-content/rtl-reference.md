# RTL reference (Arabic)

Read from `SKILL.md` when implementing layout or CSS for `dir="rtl"`.

## Document setup

```html
<html lang="ar" dir="rtl">
```

Toggle updates `lang` and `dir` together. Font stack must include an Arabic face (Cairo / Tajawal).

## Prefer logical properties

| Physical (avoid) | Logical (prefer) |
|------------------|------------------|
| `margin-left` | `margin-inline-start` |
| `padding-right` | `padding-inline-end` |
| `left` / `right` | `inset-inline-start` / `end` |
| `text-align: left` | `text-align: start` |
| `border-left` | `border-inline-start` |

## Keep LTR islands

Apply `dir="ltr"` (and often `unicode-bidi: isolate`) on:

- Phone, email, URLs
- Numeric specs entered by the user
- Latin brand strings inside Arabic paragraphs when order breaks

## Flexbox & grid

- `row` direction flips automatically under RTL in modern browsers when `dir` is set on an ancestor.
- For manual row reverse hacks, prefer relying on `dir` instead of `flex-direction: row-reverse` unless mirroring a specific icon-only control.

## Icons & chevrons

- Directional icons (back, next, external-arrow implying forward): flip in RTL.
- Logos, partner marks, photos of panels: **do not** mirror.

## Hero with side-weighted text

If EN hero text sits on the inline-start half over a photo:

- Under RTL, keep text on the **start** side (right in AR) or deliberately mirror the scrim.
- Test both locales — don’t ship a left-only gradient that leaves Arabic text on a busy photo region.

## Forms

- Labels follow text direction.
- `input[type="tel"]`, `email`, and OTP-like fields: `dir="ltr"` on the control.
- Validation icons that sit “at the end” of the field should use logical positioning.

## QA pass (AR)

```
- [ ] No horizontal scrollbar at 375px
- [ ] Nav / language toggle order feels natural in RTL
- [ ] WhatsApp float sits on inline-end consistently
- [ ] Arabic not truncated (line-height ≥ 1.6 for body AR)
- [ ] Mixed EN terms inside AR sentences read in the right order
```
