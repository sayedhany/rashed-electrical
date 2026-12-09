import type { MetadataRoute } from "next";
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
  "industries",
  "process",
  "coverage",
  "workshop",
  "quote",
  "privacy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${site}/llms.txt`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${site}/llms-full.txt`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  for (const locale of locales) {
    for (const path of staticPaths) {
      const url = path ? `${site}/${locale}/${path}` : `${site}/${locale}`;
      entries.push({
        url,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "quote" ? 0.9 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [
              l,
              path ? `${site}/${l}/${path}` : `${site}/${l}`,
            ]),
          ),
        },
      });
    }

    for (const slug of serviceSlugs) {
      entries.push({
        url: `${site}/${locale}/${slug}`,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${site}/${l}/${slug}`]),
          ),
        },
      });
    }

    for (const productId of productIds) {
      entries.push({
        url: `${site}/${locale}/products/${productId}`,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${site}/${l}/products/${productId}`]),
          ),
        },
      });
    }
  }

  return entries;
}
