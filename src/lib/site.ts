/** Canonical public site origin (no trailing slash). Uses NEXT_PUBLIC_SITE_URL, or Vercel's production URL automatically. */
export function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}

/** Production site URL — used in AI discovery files and agent docs. */
export const PRODUCTION_SITE_URL = "https://shh-electrical.vercel.app";

/** 1200×630 landscape card for Facebook / LinkedIn / X / WhatsApp previews. */
export function getOgImage() {
  const site = getSiteUrl();
  return {
    url: `${site}/og-share.jpg`,
    width: 1200,
    height: 630,
    alt: "SH Electrical & Control Systems — electrical and control panels",
  };
}
