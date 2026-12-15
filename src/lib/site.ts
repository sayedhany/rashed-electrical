/** Production site URL — used in AI discovery files and agent docs. */
export const PRODUCTION_SITE_URL = "https://shh-electrical.vercel.app";

/** Canonical public site origin (no trailing slash). Uses NEXT_PUBLIC_SITE_URL, Vercel's URL, or PRODUCTION_SITE_URL in production builds. */
export function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : process.env.NODE_ENV === "production"
          ? PRODUCTION_SITE_URL
          : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}

/** Google Drive file ID for the 16:9 narrated company overview video. */
export const INTRO_VIDEO_DRIVE_ID = "1Qtx0gFVVLEDZn29M9FE5DlQppJTWuM3G";

export function getIntroVideoEmbedUrl() {
  return `https://drive.google.com/file/d/${INTRO_VIDEO_DRIVE_ID}/preview`;
}

export function getIntroVideoWatchUrl() {
  return `https://drive.google.com/file/d/${INTRO_VIDEO_DRIVE_ID}/view`;
}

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
