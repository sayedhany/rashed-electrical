import Image from "next/image";
import Link from "next/link";
import { PreviewableGalleryGrid } from "@/components/image-preview";
import { PhotoPending } from "@/components/photo-pending";
import { RichDetailSections } from "@/components/rich-detail-sections";
import { whatsappUrl } from "@/lib/contact";
import { getGuidesForProduct, guideCopy, guidePath } from "@/lib/guides";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  commonProducts,
  formatPriceRange,
  productCopy,
  productPath,
  type CommonProduct,
} from "@/lib/products";
import { getService, serviceCopy, servicePath } from "@/lib/services";

export function ProductDetail({
  locale,
  t,
  product,
}: {
  locale: Locale;
  t: Messages;
  product: CommonProduct;
}) {
  const copy = productCopy(product, locale);
  const price = formatPriceRange(
    product.priceMin,
    product.priceMax,
    product.currency,
    locale,
  );
  const quoteHref = `/${locale}/quote/?panel=${product.panelId}`;
  const related = commonProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const parentService = getService(product.serviceSlug);
  const parentServiceCopy = parentService
    ? serviceCopy(parentService, locale)
    : null;
  const matchingGuides = getGuidesForProduct(product.id);
  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : product.image
        ? [product.image]
        : [];

  const waPrefill =
    locale === "ar"
      ? `مرحبًا — أحتاج مقايسة لـ ${copy.title}.`
      : `Hello — I need a quote for ${copy.title}.`;

  return (
    <article>
      <section data-analytics-section="product_header" className="relative isolate overflow-hidden bg-navy text-white">
        {product.image ? (
          <>
            <Image
              src={assetPath(product.image)}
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
            {t.pages.productEyebrow}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {copy.spec}
          </p>
          <p className="mt-4 text-lg font-bold tabular-nums text-white" dir="ltr">
            <span className="text-orange">{t.products.from}</span> {price}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quoteHref} className="btn btn-primary">
              {t.hero.cta}
            </Link>
            <a
              href={whatsappUrl(waPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              {t.hero.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <section data-analytics-section="product_details" className="bg-white">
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
              {t.products.priceLabel}
            </p>
            <p
              className="mt-3 text-xl font-bold tabular-nums text-navy"
              dir="ltr"
            >
              <span className="text-orange">{t.products.from}</span> {price}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {t.products.disclaimer}
            </p>
            <Link href={quoteHref} className="btn btn-primary mt-8 w-full">
              {t.pages.quoteThis}
            </Link>
            <a
              href={whatsappUrl(waPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-3 w-full"
            >
              {t.hero.whatsapp}
            </a>
            {parentService && parentServiceCopy ? (
              <Link
                href={servicePath(locale, parentService.slug)}
                className="mt-4 block border-t border-[color:var(--color-line)] pt-4 text-sm font-semibold text-navy hover:text-orange"
              >
                {t.pages.viewServiceSpecs}: {parentServiceCopy.title} →
              </Link>
            ) : null}
          </aside>
        </div>
      </section>

      <RichDetailSections copy={copy} t={t} />

      <section data-analytics-section="product_gallery" className="border-t border-[color:var(--color-line)] bg-slate">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-navy">
            {t.pages.productGalleryLabel}
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            {gallery.length > 0
              ? t.pages.productGallerySupport
              : t.pages.photoPendingNote}
          </p>
          {gallery.length === 0 ? (
            <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div className="aspect-[16/10] overflow-hidden">
                <PhotoPending
                  panelId={product.panelId}
                  label={t.pages.photoPending}
                />
              </div>
              <a
                href={whatsappUrl(
                  locale === "ar"
                    ? `مرحبًا — ممكن صور أعمال حديثة لـ ${copy.title}؟`
                    : `Hello — can you share photos of recent ${copy.title} builds?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.pages.photoPendingCta}
              </a>
            </div>
          ) : null}
          <PreviewableGalleryGrid
            items={gallery.map((src, index) => ({
              src,
              alt:
                locale === "ar"
                  ? `${copy.title} — صورة رقم ${index + 1} من ورشة SH`
                  : `${copy.title} — SH workshop photo ${index + 1}`,
              caption: copy.title,
            }))}
            locale={locale}
            singleMaxWidth
            labels={{
              preview: t.pages.previewPhoto,
              close: t.pages.closePreview,
              prev: t.pages.prevPhoto,
              next: t.pages.nextPhoto,
              reference: t.pages.photoReference,
            }}
          />
        </div>
      </section>

      <section data-analytics-section="product_related" className="bg-white">
        <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6">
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
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div>
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.relatedProductsTitle}
            </h2>
          <div className="mt-8 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const relatedCopy = productCopy(item, locale);
              return (
                <Link
                  key={item.id}
                  href={productPath(locale, item.id)}
                  className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                >
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden bg-navy">
                    {item.image ? (
                      <Image
                        src={assetPath(item.image)}
                        alt={relatedCopy.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover"
                      />
                    ) : (
                      <PhotoPending panelId={item.panelId} />
                    )}
                  </div>
                  <h3 className="font-display text-base font-semibold text-navy">
                    {relatedCopy.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted line-clamp-2">
                    {relatedCopy.spec}
                  </p>
                </Link>
              );
            })}
          </div>
          <p className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/products/`}
              className="text-sm font-semibold text-orange hover:underline"
            >
              {t.pages.productsTitle}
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
  );
}
