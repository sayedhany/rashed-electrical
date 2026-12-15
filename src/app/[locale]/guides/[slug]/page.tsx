import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { whatsappUrl } from "@/lib/contact";
import {
  getGuide,
  guideCopy,
  guidePath,
  guides,
  guideSlugs,
  isGuideSlug,
} from "@/lib/guides";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  formatPriceRange,
  getProduct,
  productCopy,
  productPath,
} from "@/lib/products";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getService, serviceCopy, servicePath } from "@/lib/services";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    guideSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !isGuideSlug(slug)) return {};
  const locale = raw as Locale;
  const guide = getGuide(slug);
  if (!guide) return {};
  const copy = guideCopy(guide, locale);
  const site = getSiteUrl();

  return buildPageMetadata({
    locale,
    path: `guides/${slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    ogType: "article",
    publishedTime: guide.publishedDate,
    modifiedTime: guide.publishedDate,
    ogImage: {
      url: `${site}${guide.image}`,
      alt: copy.title,
    },
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !isGuideSlug(slug)) notFound();
  const locale = raw as Locale;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const t = getMessages(locale);
  const copy = guideCopy(guide, locale);
  const site = getSiteUrl();
  const pageUrl = `${site}${guidePath(locale, guide.slug)}`;

  const relatedServices = guide.relatedServices
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const relatedProducts = guide.relatedProducts
    .map((id) => getProduct(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherGuides = guides
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 3);

  const primaryPanelId = relatedServices[0]?.panelId ?? "distribution";
  const quoteHref = `/${locale}/quote/?panel=${primaryPanelId}`;
  const waHref = whatsappUrl(
    locale === "ar"
      ? `مرحبًا — قرأت دليل "${copy.title}" وأحتاج مقايسة.`
      : `Hello — I read "${copy.title}" and need a quote.`,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: copy.title,
        description: copy.metaDescription,
        datePublished: guide.publishedDate,
        dateModified: guide.publishedDate,
        inLanguage: locale,
        image: `${site}${guide.image}`,
        mainEntityOfPage: pageUrl,
        author: { "@id": `${site}/#business` },
        publisher: { "@id": `${site}/#business` },
      },
      buildBreadcrumbJsonLd([
        { name: t.nav.home, url: `${site}/${locale}/` },
        { name: t.nav.guides, url: `${site}/${locale}/guides/` },
        { name: copy.title, url: pageUrl },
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
      <PageHeader locale={locale} t={t} path={`guides/${slug}`} />
      <main className="overflow-x-clip bg-white">
        <article>
          <section className="relative isolate overflow-hidden bg-navy text-white">
            <Image
              src={assetPath(guide.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/92 to-navy/75" />
            <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
              <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                {copy.category} · {guide.readingMinutes} {t.pages.minutesRead}
              </p>
              <h1 className="font-display mt-3 max-w-4xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
                {copy.intro}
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

          <section className="border-b border-[color:var(--color-line)] bg-slate">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="border border-[color:var(--color-line)] bg-white p-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.pages.keyTakeawaysLabel}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {copy.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-navy"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <nav
                aria-label={t.pages.tocLabel}
                className="border border-[color:var(--color-line)] bg-white p-6"
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.pages.tocLabel}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {copy.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="font-medium text-navy hover:text-orange"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#guide-faq"
                      className="font-medium text-navy hover:text-orange"
                    >
                      {t.pages.faqLabel}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </section>

          <section className="bg-white">
            <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6">
              {copy.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="font-display text-2xl font-bold text-navy">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-base leading-relaxed text-muted"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-2.5 pt-2">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3 text-sm leading-relaxed text-navy"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange"
                            aria-hidden
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.table ? (
                    <div className="overflow-x-auto border border-[color:var(--color-line)] pt-0">
                      <table className="w-full border-collapse text-start text-sm">
                        <thead className="bg-navy text-white">
                          <tr>
                            {section.table.headers.map((h) => (
                              <th
                                key={h}
                                className="px-4 py-3 text-start font-semibold"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={row.join("|")}
                              className={`border-t border-[color:var(--color-line)] ${
                                rIdx % 2 === 0 ? "bg-white" : "bg-slate/60"
                              }`}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={`${rIdx}-${cIdx}`}
                                  className={`px-4 py-3 ${
                                    cIdx === 0
                                      ? "font-semibold text-navy"
                                      : "text-muted"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}

              <section className="border border-navy/15 bg-navy p-6 text-white sm:p-8">
                <h2 className="font-display text-xl font-bold sm:text-2xl">
                  {copy.ctaTitle}
                </h2>
                <p className="mt-2 text-sm text-white/80">{copy.ctaBody}</p>
                <div className="mt-6 flex flex-wrap gap-3">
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
              </section>
            </div>
          </section>

          {copy.faqs.length > 0 ? (
            <section
              id="guide-faq"
              className="border-t border-[color:var(--color-line)] bg-slate"
            >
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
            <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
              {relatedServices.length > 0 ? (
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy">
                    {t.pages.relatedTitle}
                  </h2>
                  <div className="mt-6 grid border border-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
                    {relatedServices.map((svc) => {
                      const sCopy = serviceCopy(svc, locale);
                      return (
                        <Link
                          key={svc.slug}
                          href={servicePath(locale, svc.slug)}
                          className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                        >
                          <h3 className="font-display text-base font-semibold text-navy">
                            {sCopy.title}
                          </h3>
                          <p className="mt-2 text-sm text-muted line-clamp-2">
                            {sCopy.support}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {relatedProducts.length > 0 ? (
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy">
                    {t.pages.matchingProductsTitle}
                  </h2>
                  <div className="mt-6 grid border border-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
                    {relatedProducts.map((prod) => {
                      const pCopy = productCopy(prod, locale);
                      const price = formatPriceRange(
                        prod.priceMin,
                        prod.priceMax,
                        prod.currency,
                        locale,
                      );
                      return (
                        <Link
                          key={prod.id}
                          href={productPath(locale, prod.id)}
                          className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                        >
                          <h3 className="font-display text-base font-semibold text-navy">
                            {pCopy.title}
                          </h3>
                          <p
                            className="mt-2 text-sm font-bold tabular-nums text-orange"
                            dir="ltr"
                          >
                            {price}
                          </p>
                          <p className="mt-1 text-xs text-muted">{pCopy.spec}</p>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  {t.pages.relatedGuidesTitle}
                </h2>
                <div className="mt-6 grid border border-[color:var(--color-line)] sm:grid-cols-3">
                  {otherGuides.map((g) => {
                    const gCopy = guideCopy(g, locale);
                    return (
                      <Link
                        key={g.slug}
                        href={guidePath(locale, g.slug)}
                        className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:border-b-0 sm:border-e sm:last:border-e-0"
                      >
                        <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-orange uppercase">
                          {gCopy.category}
                        </p>
                        <h3 className="font-display mt-2 text-base font-semibold text-navy">
                          {gCopy.title}
                        </h3>
                      </Link>
                    );
                  })}
                </div>
                <p className="mt-8 flex flex-wrap gap-6">
                  <Link
                    href={`/${locale}/guides/`}
                    className="text-sm font-semibold text-orange hover:underline"
                  >
                    {t.pages.guidesIndexTitle}
                  </Link>
                  <Link
                    href={`/${locale}/`}
                    className="text-sm font-semibold text-navy hover:text-orange"
                  >
                    {t.pages.backHome}
                  </Link>
                </p>
              </div>
            </div>
          </section>
        </article>
        <CtaBand locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
