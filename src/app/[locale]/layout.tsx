import { AdPixels } from "@/components/ad-pixels";
import { DocumentLang } from "@/components/document-lang";
import { contact } from "@/lib/contact";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { services } from "@/lib/services";
import { getOgImage, getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const og = getOgImage();

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `${site}/${locale}/`,
      languages: {
        ar: `${site}/ar/`,
        en: `${site}/en/`,
        "x-default": `${site}/ar/`,
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/`,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [og.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/`;

  const jsonLd = {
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
        image: `${site}/hero.jpg`,
        description: t.meta.description,
        priceRange: "$$",
        areaServed: [
          { "@type": "City", name: "Cairo" },
          "Greater Cairo",
          "El Obour",
          "10th of Ramadan",
          "6th of October",
          "Gesr El Suez",
          "El Salam",
          "Ismailia Desert Road",
          "Egypt",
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
        url: site,
        inLanguage: ["ar", "en"],
        publisher: { "@id": `${site}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <DocumentLang locale={locale} />
      <AdPixels />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
