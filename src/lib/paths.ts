/** Prefix public asset paths with GitHub Pages basePath when set. */
export function assetPath(path: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

/**
 * App route path for plain <a href> (not next/link).
 * Prefer next/link for internal navigation — it applies basePath automatically.
 * Use this only when a raw anchor is required (e.g. download-adjacent CTAs).
 */
export function pagePath(path: string): string {
  return assetPath(path);
}
