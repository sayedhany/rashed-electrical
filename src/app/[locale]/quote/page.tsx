import { PageHeader } from "@/components/page-header";
import { QuoteForm } from "@/components/quote-form";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { getOgImage, getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
    title: t.pages.quoteMetaTitle,
    description: t.pages.quoteMetaDescription,
    alternates: {
      canonical: `${site}/${locale}/quote/`,
      languages: {
        ar: `${site}/ar/quote/`,
        en: `${site}/en/quote/`,
        "x-default": `${site}/ar/quote/`,
      },
    },
    openGraph: {
      title: t.pages.quoteMetaTitle,
      description: t.pages.quoteMetaDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/quote/`,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: t.pages.quoteMetaTitle,
      description: t.pages.quoteMetaDescription,
      images: [og.url],
    },
  };
}

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);

  return (
    <>
      <PageHeader locale={locale} t={t} path="quote" />
      <main className="bg-slate">
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">
            {t.pages.quotePageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-muted">{t.pages.quotePageSupport}</p>
        </div>
        <QuoteForm locale={locale} t={t} compact />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
