import { DocumentLang } from "@/components/document-lang";
import { contact } from "@/lib/contact";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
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
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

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
      images: [{ url: `${site}/hero.jpg` }],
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
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Rashed Electrical & Control Systems",
    alternateName: "راشد للأنظمة الكهربائية والتحكم",
    url: `${site}/${locale}/`,
    telephone: contact.phoneTel,
    email: contact.email,
    image: `${site}/hero.jpg`,
    description: t.meta.description,
    areaServed: [
      "Greater Cairo",
      "El Obour",
      "10th of Ramadan",
      "Gesr El Suez",
      "El Salam",
      "Ismailia Desert Road",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gesr El Suez",
      addressLocality: "Cairo",
      addressCountry: "EG",
    },
    knowsLanguage: ["ar", "en"],
  };

  return (
    <>
      <DocumentLang locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
