import { Coverage } from "@/components/coverage";
import { CtaBand } from "@/components/cta-band";
import { MapSection } from "@/components/map-section";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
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

  return buildPageMetadata({
    locale,
    path: "coverage",
    title: t.pages.coverageMetaTitle,
    description: t.pages.coverageMetaDescription,
  });
}

export default async function CoveragePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.coverage, url: `${site}/${locale}/coverage/` },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path="coverage" />
      <main className="overflow-x-clip">
        <div className="border-b border-[color:var(--color-line)] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              {t.pages.coverageTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-muted">
              {t.pages.coverageSupport}
            </p>
            <Link
              href={`/${locale}/quote/`}
              className="btn btn-primary mt-6 inline-flex"
            >
              {t.hero.cta}
            </Link>
          </div>
        </div>
        <Coverage locale={locale} t={t} />
        <MapSection t={t} />
        <CtaBand locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
