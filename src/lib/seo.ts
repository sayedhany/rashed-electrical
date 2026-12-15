import { contact } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/paths";
import { services } from "@/lib/services";
import {
  getIntroVideoEmbedUrl,
  getIntroVideoWatchUrl,
  getOgImage,
  getSiteUrl,
} from "@/lib/site";
import type { Metadata, Viewport } from "next";

export const sharedViewport: Viewport = {
  themeColor: "#0F233C",
};

export function getSharedRootMetadata(): Metadata {
  const site = getSiteUrl();
  return {
    metadataBase: new URL(site),
    applicationName: "SH Electrical & Control Systems",
    manifest: assetPath("/site.webmanifest"),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      icon: [
        { url: assetPath("/favicon.ico"), sizes: "any" },
        { url: assetPath("/favicon.svg"), type: "image/svg+xml" },
        { url: assetPath("/icons/icon-16.png"), sizes: "16x16", type: "image/png" },
        { url: assetPath("/icons/icon-32.png"), sizes: "32x32", type: "image/png" },
        { url: assetPath("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
        { url: assetPath("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      ],
      shortcut: assetPath("/favicon.ico"),
      apple: [
        {
          url: assetPath("/icons/apple-touch-icon.png"),
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
  };
}

export function localePageUrl(site: string, locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${site}/${locale}/${clean}/` : `${site}/${locale}/`;
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  ogImage,
  ogType = "website",
  publishedTime,
  modifiedTime,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  ogImage?: { url: string; width?: number; height?: number; alt: string };
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const site = getSiteUrl();
  const url = localePageUrl(site, locale, path);
  const arUrl = localePageUrl(site, "ar", path);
  const enUrl = localePageUrl(site, "en", path);
  const og = ogImage ?? getOgImage();

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ar: arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
    openGraph: {
      siteName: "SH Electrical & Control Systems",
      title,
      description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_EG",
      type: ogType,
      url,
      images: [og],
      ...(ogType === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [og.url],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildItemListJsonLd({
  id,
  name,
  items,
}: {
  id: string;
  name: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) {
  return {
    "@type": "ItemList",
    "@id": id,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: item.url,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildVideoJsonLd({
  locale,
  site,
}: {
  locale: Locale;
  site: string;
}) {
  return {
    "@type": "VideoObject",
    "@id": `${site}/#overview-video`,
    name:
      locale === "ar"
        ? "فيديو تعريفي — SH للأنظمة الكهربائية والتحكم"
        : "SH Electrical & Control Systems — Workshop & Panel Overview",
    description:
      locale === "ar"
        ? "جولة بالشرح الصوتي داخل ورشة SH في جسر السويس: لوحات التوزيع والتحويل التلقائي ATS والمحركات وVFD وPLC وBMS والفاير ومكاوي البخار والغلايات (2–36+ كيلووات) ونظام المقايسة بفئتين."
        : "Narrated walkthrough of our Gesr El Suez workshop covering MDB/DB distribution boards, ATS, motor & VFD panels, PLC/BMS/fire cabinets, 2–36+ kW industrial steam irons & boilers, and dual-tier quoting.",
    thumbnailUrl: [`${site}/workshop/switchgear.jpg`],
    uploadDate: "2026-12-10",
    duration: "PT1M15S",
    inLanguage: "ar",
    contentUrl: getIntroVideoWatchUrl(),
    embedUrl: getIntroVideoEmbedUrl(),
    publisher: { "@id": `${site}/#business` },
  };
}

export function buildSiteGraphJsonLd({
  locale,
  site,
  description,
}: {
  locale: Locale;
  site: string;
  description: string;
}) {
  const pageUrl = `${site}/${locale}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${site}/#business`,
        name: "SH Electrical & Control Systems",
        alternateName: "SH للأنظمة الكهربائية والتحكم",
        url: pageUrl,
        telephone: contact.phoneTel,
        email: contact.email,
        logo: `${site}/icons/icon-512.png`,
        image: [`${site}/og-share.jpg`, `${site}/hero-web.jpg`],
        description,
        priceRange: "$$",
        founder: {
          "@type": "Person",
          name: "El-Sayed Hany Mohamed El-Sayed Rashed",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: contact.phoneTel,
          email: contact.email,
          contactType: "sales",
          areaServed: "EG",
          availableLanguage: ["Arabic", "English"],
        },
        knowsAbout: [
          "Electrical distribution boards (MDB, SDB, DB)",
          "Automatic Transfer Switch (ATS) panels",
          "Variable Frequency Drive (VFD) pump and motor panels",
          "DOL, Star/Delta, and Soft Starter motor control panels",
          "PLC and HMI industrial automation panels",
          "Building Management System (BMS) cabinets",
          "Fire alarm and firefighting pump control panels",
          "Power Factor Correction (PFC) capacitor bank panels",
          "Industrial steam irons and 2-36 kW+ boiler control units",
        ],
        areaServed: [
          { "@type": "City", name: "Cairo" },
          { "@type": "AdministrativeArea", name: "Greater Cairo" },
          { "@type": "Place", name: "El Obour Industrial City" },
          { "@type": "Place", name: "10th of Ramadan City" },
          { "@type": "Place", name: "6th of October City" },
          { "@type": "Place", name: "Gesr El Suez" },
          { "@type": "Place", name: "El Salam" },
          { "@type": "Place", name: "Ismailia Desert Road" },
          { "@type": "Country", name: "Egypt" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Gesr El Suez",
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        knowsLanguage: ["ar", "en"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name:
            locale === "ar"
              ? "حلول اللوحات الكهربائية والتحكم"
              : "Electrical and control panel solutions",
          itemListElement: services.map((svc, i) => {
            const copy = svc[locale];
            return {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: copy.title,
                description: copy.support,
                url: `${site}/${locale}/${svc.slug}/`,
              },
              position: i + 1,
            };
          }),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        name: "SH Electrical & Control Systems",
        alternateName: "SH للأنظمة الكهربائية والتحكم",
        url: site,
        inLanguage: ["ar", "en"],
        publisher: { "@id": `${site}/#business` },
      },
    ],
  };
}
