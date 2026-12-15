import Image from "next/image";
import Link from "next/link";
import { PreviewableGalleryGrid } from "@/components/image-preview";
import { RichDetailSections } from "@/components/rich-detail-sections";
import { SteamBoilerEstimator } from "@/components/steam-boiler-estimator";
import { whatsappUrl } from "@/lib/contact";
import { getGuidesForService, guideCopy, guidePath } from "@/lib/guides";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  commonProducts,
  formatPriceRange,
  productCopy,
  productPath,
} from "@/lib/products";
import {
  serviceCopy,
  servicePath,
  services,
  type ServiceDef,
} from "@/lib/services";

export function ServiceDetail({
  locale,
  t,
  service,
}: {
  locale: Locale;
  t: Messages;
  service: ServiceDef;
}) {
  const copy = serviceCopy(service, locale);
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 4);
  const matchingProducts = commonProducts.filter(
    (p) => p.serviceSlug === service.slug,
  );
  const matchingGuides = getGuidesForService(service.slug);
  const quoteHref = `/${locale}/quote/?panel=${service.panelId}`;

  return (
    <article>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        {service.image ? (
          <>
            <Image
              src={assetPath(service.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="animate-hero-zoom object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
          </>
        ) : null}
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.pages.serviceEyebrow}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {copy.support}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quoteHref} className="btn btn-primary">
              {t.hero.cta}
            </Link>
            <a
              href={whatsappUrl(copy.ctaPrefill)}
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
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.body}
            </p>
            {copy.overviewParagraphs?.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 space-y-3">
              {copy.bullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-navy">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {t.pages.applicationsLabel}
            </p>
            <ul className="mt-5 space-y-3">
              {copy.applications.map((item) => (
                <li
                  key={item}
                  className="border-b border-[color:var(--color-line)] pb-3 text-sm text-navy last:border-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
            <Link href={quoteHref} className="btn btn-primary mt-8 w-full">
              {t.pages.quoteThis}
            </Link>
          </aside>
        </div>
      </section>

      <RichDetailSections copy={copy} t={t} />

      {service.slug === "steam-iron" ? (
        <SteamBoilerEstimator locale={locale} />
      ) : null}

      {service.gallery.length > 0 ? (
        <section className="border-t border-[color:var(--color-line)] bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.galleryLabel}
            </h2>
            <p className="mt-2 max-w-2xl text-muted">{t.pages.gallerySupport}</p>
            <PreviewableGalleryGrid
              items={service.gallery.map((src, index) => ({
                src,
                alt: `${copy.title} — ${index + 1}`,
                caption: copy.title,
              }))}
              locale={locale}
              labels={{
                preview: t.pages.previewPhoto,
                close: t.pages.closePreview,
                prev: t.pages.prevPhoto,
                next: t.pages.nextPhoto,
                reference: t.pages.photoReference,
              }}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={quoteHref} className="btn btn-primary">
                {t.pages.quoteThis}
              </Link>
              <a
                href={whatsappUrl(copy.ctaPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.hero.whatsapp}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
          {matchingProducts.length > 0 ? (
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.pages.matchingProductsTitle}
              </h2>
              <div className="mt-6 grid border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
                {matchingProducts.map((prod) => {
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
                      className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0 lg:border-b-0"
                    >
                      <h3 className="font-display text-base font-semibold text-navy">
                        {pCopy.title}
                      </h3>
                      <p
                        className="mt-2 text-sm font-bold tabular-nums text-orange"
                        dir="ltr"
                      >
                        <span className="text-navy">{t.products.from}</span>{" "}
                        {price}
                      </p>
                      <p className="mt-1 text-xs text-muted">{pCopy.spec}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          {matchingGuides.length > 0 ? (
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">
                {t.pages.relatedGuidesTitle}
              </h2>
              <div className="mt-6 grid border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
                {matchingGuides.map((g) => {
                  const gCopy = guideCopy(g, locale);
                  return (
                    <Link
                      key={g.slug}
                      href={guidePath(locale, g.slug)}
                      className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0 lg:border-b-0"
                    >
                      <p className="text-[0.68rem] font-semibold tracking-[0.12em] text-orange uppercase">
                        {gCopy.category}
                      </p>
                      <h3 className="font-display mt-2 text-base font-semibold text-navy">
                        {gCopy.title}
                      </h3>
                      <p className="mt-2 text-xs text-muted line-clamp-2">
                        {gCopy.excerpt}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div>
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.relatedTitle}
            </h2>
            <div className="mt-8 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => {
                const relatedCopy = serviceCopy(item, locale);
                return (
                  <Link
                    key={item.slug}
                    href={servicePath(locale, item.slug)}
                    className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                  >
                    <h3 className="font-display text-base font-semibold text-navy">
                      {relatedCopy.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted line-clamp-2">
                      {relatedCopy.support}
                    </p>
                  </Link>
                );
              })}
            </div>
            <p className="mt-8">
              <Link
                href={`/${locale}/`}
                className="text-sm font-semibold text-orange hover:underline"
              >
                {t.pages.backHome}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
