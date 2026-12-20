import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { areaCopy, areaPath, areas } from "@/lib/areas";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  buildBreadcrumbJsonLd,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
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
    path: "areas",
    title: t.pages.areasMetaTitle,
    description: t.pages.areasMetaDescription,
  });
}

export default async function AreasIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/areas/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: t.pages.areasIndexTitle,
        description: t.pages.areasMetaDescription,
        url: pageUrl,
        inLanguage: locale,
      },
      buildItemListJsonLd({
        id: `${pageUrl}#list`,
        name: t.pages.areasIndexTitle,
        items: areas.map((area) => {
          const copy = areaCopy(area, locale);
          return {
            name: copy.name,
            url: `${site}${areaPath(locale, area.slug)}`,
            description: copy.support,
          };
        }),
      }),
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.coverage, url: `${site}/${locale}/coverage/` },
        { name: t.pages.areasIndexTitle, url: pageUrl },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path="areas" />
      <main className="overflow-x-clip bg-white">
        <section className="border-b border-[color:var(--color-line)] bg-navy text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {t.coverage.eyebrow}
            </p>
            <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
              {t.pages.areasIndexTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              {t.pages.areasIndexSupport}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/${locale}/quote/`} className="btn btn-primary">
                {t.hero.cta}
              </Link>
              <Link href={`/${locale}/coverage/`} className="btn btn-ghost">
                {t.nav.coverage}
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => {
                const copy = areaCopy(area, locale);
                return (
                  <Link
                    key={area.slug}
                    href={areaPath(locale, area.slug)}
                    className="group flex flex-col border border-[color:var(--color-line)] bg-white transition hover:border-navy/40"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                      <Image
                        src={assetPath(area.image)}
                        alt={copy.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                      <span className="absolute bottom-3 start-3 bg-navy/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.1em] text-orange uppercase">
                        {copy.shortLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-lg font-bold text-navy group-hover:text-orange">
                        {copy.name}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                        {copy.support}
                      </p>
                      <span className="mt-5 inline-flex items-center text-sm font-semibold text-orange">
                        {t.pages.exploreArea}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <CtaBand locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
