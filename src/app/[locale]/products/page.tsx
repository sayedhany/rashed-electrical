import { PageHeader } from "@/components/page-header";
import { Products } from "@/components/products";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { getOgImage, getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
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
    title: t.pages.productsMetaTitle,
    description: t.pages.productsMetaDescription,
    alternates: {
      canonical: `${site}/${locale}/products/`,
      languages: {
        ar: `${site}/ar/products/`,
        en: `${site}/en/products/`,
        "x-default": `${site}/ar/products/`,
      },
    },
    openGraph: {
      title: t.pages.productsMetaTitle,
      description: t.pages.productsMetaDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/products/`,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: t.pages.productsMetaTitle,
      description: t.pages.productsMetaDescription,
      images: [og.url],
    },
  };
}

export default async function ProductsPage({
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
      <PageHeader locale={locale} t={t} path="products" />
      <main>
        <div className="border-b border-[color:var(--color-line)] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              {t.pages.productsTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-muted">
              {t.pages.productsSupport}
            </p>
            <Link
              href={`/${locale}/quote/`}
              className="btn btn-primary mt-6 inline-flex"
            >
              {t.hero.cta}
            </Link>
          </div>
        </div>
        <Products locale={locale} t={t} linkMode="page" />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
