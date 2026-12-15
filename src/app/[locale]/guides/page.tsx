import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { guideCopy, guidePath, guides } from "@/lib/guides";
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
    path: "guides",
    title: t.pages.guidesMetaTitle,
    description: t.pages.guidesMetaDescription,
  });
}

export default async function GuidesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/guides/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: t.pages.guidesIndexTitle,
        description: t.pages.guidesMetaDescription,
        url: pageUrl,
        inLanguage: locale,
      },
      buildItemListJsonLd({
        id: `${pageUrl}#list`,
        name: t.pages.guidesIndexTitle,
        items: guides.map((g) => {
          const copy = guideCopy(g, locale);
          return {
            name: copy.title,
            url: `${site}${guidePath(locale, g.slug)}`,
            description: copy.excerpt,
          };
        }),
      }),
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.guides, url: pageUrl },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path="guides" />
      <main className="overflow-x-clip bg-white">
        <section className="border-b border-[color:var(--color-line)] bg-navy text-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {t.pages.guidesEyebrow}
            </p>
            <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
              {t.pages.guidesIndexTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              {t.pages.guidesIndexSupport}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/${locale}/quote/`} className="btn btn-primary">
                {t.hero.cta}
              </Link>
              <Link href={`/${locale}/solutions/`} className="btn btn-ghost">
                {t.pages.solutionsIndexTitle}
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide) => {
                const copy = guideCopy(guide, locale);
                return (
                  <Link
                    key={guide.slug}
                    href={guidePath(locale, guide.slug)}
                    className="group flex flex-col border border-[color:var(--color-line)] bg-white transition hover:border-navy/40"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                      <Image
                        src={assetPath(guide.image)}
                        alt={copy.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                      <span className="absolute bottom-3 start-3 bg-navy/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.1em] text-orange uppercase">
                        {copy.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-muted">
                        {guide.readingMinutes} {t.pages.minutesRead}
                      </p>
                      <h2 className="font-display mt-2 text-lg font-bold leading-snug text-navy group-hover:text-orange">
                        {copy.title}
                      </h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {copy.excerpt}
                      </p>
                      <span className="mt-5 text-sm font-semibold text-orange">
                        {t.pages.readGuide}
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
