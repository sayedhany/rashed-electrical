# Contact & lead channels

Do **not** invent missing fields. Refine address street line when a fuller workshop address is ready.

## Channels

| Channel | Value | Status |
|---------|--------|--------|
| Phone (display) | `0115 580 4733` / `+20 115 580 4733` | Set |
| WhatsApp number (E.164) | `201155804733` | Set |
| Email | `sayedhany975@gmail.com` | Set |
| Workshop / office address | Gesr El Suez (`gesr elswis`) | Set — refine full street line when ready |
| Service area copy | Greater Cairo & industrial zones (El Obour, 10th of Ramadan, 6th of October, Gesr El Suez, El Salam, Ismailia Desert Road) | From brief — OK |

## WhatsApp

- Deep link: `https://wa.me/201155804733?text={urlencoded_message}`
- Prefill message should be bilingual or match active locale; include panel type if known from the form.
- Never commit WhatsApp Cloud API tokens — use env vars.
- Suggested env: `WHATSAPP_E164=201155804733`

## Form delivery

| Method | Config |
|--------|--------|
| Formspree | `NEXT_PUBLIC_FORMSPREE_ID` — set as a GitHub repo variable (Settings → Secrets and variables → Actions → Variables). Empty = form opens WhatsApp prefilled. |
| Email fallback | `sayedhany975@gmail.com` |

## Social (optional v1)

Do not link social profiles until URLs are confirmed.

## Ad pixels (paid TikTok / Meta / LinkedIn / X)

Set at build time (see `.env.example`). Empty = pixels off.

| Env | Platform |
|-----|----------|
| `NEXT_PUBLIC_META_PIXEL_ID` | Facebook / Instagram (Meta) |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | LinkedIn Insight |
| `NEXT_PUBLIC_X_PIXEL_ID` | X (Twitter) ads |

Privacy policy URL for ad accounts: `/ar/privacy/` or `/en/privacy/`.
Share preview image: `/og-share.jpg` (1200×630).
