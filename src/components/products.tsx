"use client";

import { IconDownload } from "@/components/icons";
import { ImageLightbox, type PreviewImageItem } from "@/components/image-preview";
import { PhotoPending } from "@/components/photo-pending";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  commonProducts,
  formatPriceRange,
  productPath,
} from "@/lib/products";

export function Products({
  locale,
  t,
}: {
  locale: Locale;
  t: Messages;
  /** @deprecated Kept for call-site compatibility — cards always open product detail. */
  linkMode?: "scroll" | "page";
}) {
  const [previewState, setPreviewState] = useState<{
    items: PreviewImageItem[];
    index: number;
  } | null>(null);

  return (
    <section id="products" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="sheet-index">04 — {t.products.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              {t.products.title}
            </h2>
            <p className="mt-3 text-muted">{t.products.support}</p>
          </div>
          <a
            href={assetPath("/catalog/sh-product-catalog.pdf")}
            download="sh-product-catalog.pdf"
            className="btn btn-primary shrink-0 self-start sm:self-end"
          >
            <IconDownload className="size-4 shrink-0" />
            {t.products.downloadCatalog}
          </a>
        </div>

        <div className="mt-10 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
          {commonProducts.map((product, index) => {
            const copy = product[locale];
            const price = formatPriceRange(
              product.priceMin,
              product.priceMax,
              product.currency,
              locale,
            );

            const edge =
              "border-[color:var(--color-line)] border-b lg:border-e " +
              (index % 2 === 0 ? "sm:border-e " : "") +
              ((index + 1) % 3 === 0 ? "lg:border-e-0 " : "");

            const gallerySources =
              product.gallery.length > 0
                ? product.gallery
                : product.image
                  ? [product.image]
                  : [];

            return (
              <Reveal key={product.id} delay={index * 70} className="h-full">
                <div
                  className={`product-card group relative flex h-full flex-col ${edge}`}
                >
                  {gallerySources.length > 0 ? (
                    <button
                      type="button"
                      data-track={`products_preview_${product.id}`}
                      data-track-event="image_preview"
                      onClick={() =>
                        setPreviewState({
                          items: gallerySources.map((src, i) => ({
                            src,
                            alt: `${copy.title} — ${i + 1}`,
                            caption: copy.title,
                          })),
                          index: 0,
                        })
                      }
                      aria-label={`${t.pages.previewPhoto}: ${copy.title}`}
                      className="absolute top-3 end-3 z-10 inline-flex cursor-zoom-in items-center gap-1.5 bg-navy/80 px-2.5 py-1 text-[0.7rem] font-semibold text-white opacity-90 backdrop-blur-xs transition hover:bg-orange hover:opacity-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        className="size-3.5"
                        aria-hidden
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
                      </svg>
                      {t.pages.previewPhoto}
                    </button>
                  ) : null}
                  <Link
                    href={productPath(locale, product.id)}
                    data-panel={product.panelId}
                    className="flex h-full flex-col"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      {product.image ? (
                        <>
                          <Image
                            src={assetPath(product.image)}
                            alt={copy.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 to-transparent" />
                        </>
                      ) : (
                        <PhotoPending
                          panelId={product.panelId}
                          label={t.pages.photoPending}
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-semibold text-navy">
                        {copy.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{copy.spec}</p>
                      <div className="mt-4 border-t border-[color:var(--color-line)] pt-3">
                        <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">
                          {t.products.priceLabel}
                        </p>
                        <p
                          className="mt-1 text-base font-bold tabular-nums text-navy"
                          dir="ltr"
                        >
                          <span className="text-orange">{t.products.from}</span>{" "}
                          {price}
                        </p>
                      </div>
                      <span className="mt-4 text-sm font-semibold text-orange transition group-hover:translate-x-0.5">
                        {t.products.cta}
                      </span>
                    </div>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
          {t.products.disclaimer}
        </p>
      </div>

      <ImageLightbox
        items={previewState?.items ?? []}
        index={previewState ? previewState.index : null}
        locale={locale}
        labels={{
          preview: t.pages.previewPhoto,
          close: t.pages.closePreview,
          prev: t.pages.prevPhoto,
          next: t.pages.nextPhoto,
          reference: t.pages.photoReference,
        }}
        onClose={() => setPreviewState(null)}
        onChangeIndex={(next) =>
          setPreviewState((prev) => (prev ? { ...prev, index: next } : null))
        }
      />
    </section>
  );
}
