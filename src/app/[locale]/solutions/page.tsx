import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { serviceCopy, servicePath, services } from "@/lib/services";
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
    path: "solutions",
    title: t.pages.solutionsMetaTitle,
    description: t.pages.solutionsMetaDescription,
  });
}

export default async function SolutionsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/solutions/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: t.pages.solutionsIndexTitle,
        description: t.pages.solutionsMetaDescription,
        url: pageUrl,
        inLanguage: locale,
      },
      buildItemListJsonLd({
        id: `${pageUrl}#list`,
        name: t.pages.solutionsIndexTitle,
        items: services.map((svc) => {
          const copy = serviceCopy(svc, locale);
          return {
            name: copy.title,
            url: `${site}${servicePath(locale, svc.slug)}`,
            description: copy.support,
          };
        }),
      }),
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.solutions, url: pageUrl },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path="solutions" />
      <main className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <h1 className="font-display text-3xl font-bold text-navy sm:text-4xl">
            {t.pages.solutionsIndexTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            {t.pages.solutionsIndexSupport}
          </p>

          <div className="mt-10 grid border border-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const copy = serviceCopy(service, locale);
              return (
                <Link
                  key={service.slug}
                  href={servicePath(locale, service.slug)}
                  className="border-b border-[color:var(--color-line)] p-6 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0"
                >
                  <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display mt-3 text-xl font-semibold text-navy">
                    {copy.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {copy.support}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
