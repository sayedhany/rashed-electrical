/** Canonical public site origin (no trailing slash). Set in CI for GitHub Pages. */
export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}

/** Production GitHub Pages URL — used in AI discovery files and agent docs. */
export const PRODUCTION_SITE_URL =
  "https://sayedhany.github.io/rashed-electrical";
