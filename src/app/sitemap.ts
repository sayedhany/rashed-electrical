import type { MetadataRoute } from "next";
import { areaSlugs } from "@/lib/areas";
import { guideSlugs } from "@/lib/guides";
import { locales } from "@/lib/i18n";
import { productIds } from "@/lib/products";
import { serviceSlugs } from "@/lib/services";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

const staticPaths = [
  "",
  "about",
  "solutions",
  "products",
  "guides",
  "industries",
  "process",
  "coverage",
  "areas",
  "workshop",
  "quote",
  "privacy",
] as const;

function buildAlternates(site: string, path: string) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const arUrl = clean ? `${site}/ar/${clean}/` : `${site}/ar/`;
  const enUrl = clean ? `${site}/en/${clean}/` : `${site}/en/`;
  return {
    languages: {
      ar: arUrl,
      en: enUrl,
      "x-default": arUrl,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      const url = path ? `${site}/${locale}/${path}/` : `${site}/${locale}/`;
      entries.push({
        url,
        lastModified,
        changeFrequency: path === "" || path === "guides" ? "weekly" : "monthly",
        priority:
          path === ""
            ? 1
            : path === "quote" || path === "solutions" || path === "guides"
              ? 0.9
              : 0.8,
        alternates: buildAlternates(site, path),
      });
    }

    for (const slug of serviceSlugs) {
      entries.push({
        url: `${site}/${locale}/${slug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.9,
        alternates: buildAlternates(site, slug),
      });
    }

    for (const productId of productIds) {
      entries.push({
        url: `${site}/${locale}/products/${productId}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: buildAlternates(site, `products/${productId}`),
      });
    }

    for (const guideSlug of guideSlugs) {
      entries.push({
        url: `${site}/${locale}/guides/${guideSlug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: buildAlternates(site, `guides/${guideSlug}`),
      });
    }

    for (const areaSlug of areaSlugs) {
      entries.push({
        url: `${site}/${locale}/areas/${areaSlug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: buildAlternates(site, `areas/${areaSlug}`),
      });
    }
  }

  return entries;
}
