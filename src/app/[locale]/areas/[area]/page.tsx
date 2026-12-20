import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import {
  areaCopy,
  areaPath,
  areas,
  areaSlugs,
  getArea,
  isAreaSlug,
} from "@/lib/areas";
import { whatsappUrl } from "@/lib/contact";
import { getGuide, guideCopy, guidePath } from "@/lib/guides";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import { getPhotoCredit } from "@/lib/photo-credits";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getService, serviceCopy, servicePath } from "@/lib/services";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    areaSlugs.map((area) => ({ locale, area })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; area: string }>;
}): Promise<Metadata> {
  const { locale: raw, area: slug } = await params;
  if (!isLocale(raw) || !isAreaSlug(slug)) return {};
  const locale = raw as Locale;
  const area = getArea(slug);
  if (!area) return {};
  const copy = areaCopy(area, locale);
  const site = getSiteUrl();

  return buildPageMetadata({
    locale,
    path: `areas/${slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogImage: {
      url: `${site}${area.image}`,
      width: 1200,
      height: 675,
      alt: copy.imageAlt,
    },
  });
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ locale: string; area: string }>;
}) {
  const { locale: raw, area: slug } = await params;
  if (!isLocale(raw) || !isAreaSlug(slug)) notFound();
  const locale = raw as Locale;
  const area = getArea(slug);
  if (!area) notFound();
  const t = getMessages(locale);
  const copy = areaCopy(area, locale);
  const site = getSiteUrl();
  const pageUrl = `${site}${areaPath(locale, area.slug)}`;

  const recommendedServices = area.recommendedServices
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const recommendedGuides = area.recommendedGuides
    .map((g) => getGuide(g))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const otherAreas = areas.filter((a) => a.slug !== area.slug);

  const quoteHref = `/${locale}/quote/?location=${encodeURIComponent(copy.quoteLocation)}`;
  const waHref = whatsappUrl(
    locale === "ar"
      ? `مرحبًا — أحتاج مقايسة لوحة كهربائية في ${copy.name}.`
      : `Hello — I need a panel quote for a project in ${copy.name}.`,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#area-service`,
        name: copy.headline,
        description: copy.metaDescription,
        url: pageUrl,
        image: `${site}${area.image}`,
        provider: { "@id": `${site}/#business` },
        areaServed: {
          "@type": "Place",
          name: copy.name,
        },
      },
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.coverage, url: `${site}/${locale}/coverage/` },
        { name: copy.name, url: pageUrl },
      ]),
      ...(copy.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: copy.faqs.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path={`areas/${slug}`} />
      <main className="overflow-x-clip bg-white">
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-navy text-white">
          <Image
            src={assetPath(area.image)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="animate-hero-zoom object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55 rtl:bg-gradient-to-l" />
          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {t.coverage.eyebrow} · {copy.name}
            </p>
            <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
              {copy.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              {copy.support}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={quoteHref} className="btn btn-primary">
                {t.hero.cta}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {t.hero.whatsapp}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy">
                {copy.name}
              </h2>
              {copy.overviewParagraphs.map((p) => (
                <p key={p} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <ul className="space-y-3 pt-4">
                {copy.logisticsPoints.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm text-navy">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange"
                      aria-hidden
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
              <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[color:var(--color-line)] bg-navy">
                <Image
                  src={assetPath(area.image)}
                  alt={copy.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                {t.pages.applicationsLabel}
              </p>
              <ul className="mt-5 space-y-3">
                {copy.localIndustries.map((ind) => (
                  <li
                    key={ind}
                    className="border-b border-[color:var(--color-line)] pb-3 text-sm text-navy last:border-0 last:pb-0"
                  >
                    {ind}
                  </li>
                ))}
              </ul>
              <Link href={quoteHref} className="btn btn-primary mt-8 w-full">
                {t.hero.cta}
              </Link>
            </aside>
          </div>
        </section>

        <section className="border-t border-[color:var(--color-line)] bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.solutions.title}
            </h2>
            <div className="mt-8 grid border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-4">
              {recommendedServices.map((svc) => {
                const sCopy = serviceCopy(svc, locale);
                const credit = svc.image ? getPhotoCredit(svc.image) : undefined;
                return (
                  <Link
                    key={svc.slug}
                    href={servicePath(locale, svc.slug)}
                    className="group flex flex-col border-b border-[color:var(--color-line)] transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                  >
                    {svc.image ? (
                      <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                        <Image
                          src={assetPath(svc.image)}
                          alt={sCopy.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        {credit ? (
                          <span className="absolute bottom-0 end-0 z-10 bg-navy/80 px-2 py-0.5 text-[10px] leading-tight text-white/85">
                            {t.pages.photoReference} · {credit.author} · {credit.license}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                    <div className="p-5">
                      <h3 className="font-display text-base font-semibold text-navy group-hover:text-orange">
                        {sCopy.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted line-clamp-2">
                        {sCopy.support}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {recommendedGuides.length > 0 ? (
          <section className="border-t border-[color:var(--color-line)] bg-white">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.pages.relatedGuidesTitle}
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {recommendedGuides.map((g) => {
                  const gCopy = guideCopy(g, locale);
                  return (
                    <Link
                      key={g.slug}
                      href={guidePath(locale, g.slug)}
                      className="group flex flex-col border border-[color:var(--color-line)] bg-white transition hover:border-navy/40"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                        <Image
                          src={assetPath(g.image)}
                          alt={gCopy.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                        <span className="absolute bottom-3 start-3 bg-navy/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.1em] text-orange uppercase">
                          {gCopy.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-base font-semibold text-navy group-hover:text-orange">
                          {gCopy.title}
                        </h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ) : null}

        {copy.faqs.length > 0 ? (
          <section className="border-t border-[color:var(--color-line)] bg-slate">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.pages.faqLabel}
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {copy.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="border border-[color:var(--color-line)] bg-white p-6"
                  >
                    <h3 className="font-display text-base font-bold text-navy">
                      {faq.q}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-[color:var(--color-line)] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.areasOtherTitle}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {otherAreas.map((other) => {
                const oCopy = areaCopy(other, locale);
                return (
                  <Link
                    key={other.slug}
                    href={areaPath(locale, other.slug)}
                    className="group flex flex-col border border-[color:var(--color-line)] bg-white transition hover:border-navy/40"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                      <Image
                        src={assetPath(other.image)}
                        alt={oCopy.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <span className="p-3.5 text-sm font-medium text-navy group-hover:text-orange">
                      {oCopy.shortLabel}
                    </span>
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
