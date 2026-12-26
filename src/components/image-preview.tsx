"use client";

import { PhotoCreditBadge } from "@/components/photo-credit";
import type { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/paths";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type PreviewImageItem = {
  src: string;
  alt: string;
  caption?: string;
};

export type PreviewLabels = {
  preview: string;
  close: string;
  prev: string;
  next: string;
  reference: string;
};

export function ImageLightbox({
  items,
  index,
  locale,
  labels,
  onClose,
  onChangeIndex,
}: {
  items: readonly PreviewImageItem[];
  index: number | null;
  locale: Locale;
  labels: PreviewLabels;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  const isOpen = index !== null && index >= 0 && index < items.length;
  const total = items.length;
  const isRtl = locale === "ar";

  const goPrev = useCallback(() => {
    if (index === null || total <= 1) return;
    onChangeIndex((index - 1 + total) % total);
  }, [index, total, onChangeIndex]);

  const goNext = useCallback(() => {
    if (index === null || total <= 1) return;
    onChangeIndex((index + 1) % total);
  }, [index, total, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") (isRtl ? goNext : goPrev)();
      else if (e.key === "ArrowRight") (isRtl ? goPrev : goNext)();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, isRtl, goPrev, goNext, onClose]);

  if (!isOpen || index === null) return null;

  const current = items[index];

  return (
    <div
      data-analytics-section="image_lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-50 flex flex-col bg-navy/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            {current.caption ?? current.alt}
          </p>
          {total > 1 ? (
            <p className="text-xs text-white/65 tabular-nums" dir="ltr">
              {index + 1} / {total}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          data-track="image_lightbox_close"
          onClick={onClose}
          aria-label={labels.close}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-white/25 text-white transition hover:border-orange hover:bg-orange"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="size-4"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-8">
        <div
          className="relative h-full max-h-[78vh] w-full max-w-5xl"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={assetPath(current.src)}
            alt={current.alt}
            fill
            sizes="100vw"
            priority
            className="object-contain"
          />
          <PhotoCreditBadge src={current.src} label={labels.reference} />
        </div>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              data-track="image_lightbox_previous"
              aria-label={labels.prev}
              className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-navy/80 text-white transition hover:border-orange hover:bg-orange sm:start-6"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className={`size-5 ${isRtl ? "rotate-180" : ""}`}
                aria-hidden
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              data-track="image_lightbox_next"
              aria-label={labels.next}
              className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-navy/80 text-white transition hover:border-orange hover:bg-orange sm:end-6"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className={`size-5 ${isRtl ? "rotate-180" : ""}`}
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        ) : null}
      </div>

      {total > 1 ? (
        <div
          className="flex justify-center gap-2 overflow-x-auto border-t border-white/10 px-4 py-3"
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item, i) => (
            <button
              key={`${item.src}-${i}`}
              type="button"
              onClick={() => onChangeIndex(i)}
              data-track={`image_lightbox_thumbnail_${i + 1}`}
                aria-label={`${labels.preview} ${i + 1}`}
              className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden border-2 transition ${
                i === index
                  ? "border-orange opacity-100"
                  : "border-transparent opacity-55 hover:opacity-90"
              }`}
            >
              <Image
                src={assetPath(item.src)}
                alt={item.alt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function PreviewableGalleryGrid({
  items,
  locale,
  labels,
  singleMaxWidth = false,
}: {
  items: readonly PreviewImageItem[];
  locale: Locale;
  labels: PreviewLabels;
  singleMaxWidth?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (items.length === 0) return null;

  return (
    <>
      <div
        className={`mt-8 grid gap-3 ${
          singleMaxWidth && items.length === 1
            ? "max-w-3xl"
            : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {items.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className={`group relative overflow-hidden bg-navy ${
              items.length === 1
                ? "aspect-[16/10]"
                : index === 0
                  ? "aspect-[16/10] sm:col-span-2 lg:col-span-2"
                  : "aspect-[4/3]"
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              data-track={`image_preview_${index + 1}`}
              data-track-event="image_preview"
              aria-label={`${labels.preview}: ${item.alt}`}
              className="relative block h-full w-full cursor-zoom-in text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange"
            >
              <Image
                src={assetPath(item.src)}
                alt={item.alt}
                fill
                sizes={
                  items.length === 1 || index === 0
                    ? "(max-width: 640px) 100vw, 66vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span className="pointer-events-none absolute top-3 end-3 inline-flex items-center gap-1.5 bg-navy/80 px-2.5 py-1 text-[0.7rem] font-semibold text-white opacity-85 backdrop-blur-xs transition group-hover:bg-orange group-hover:opacity-100">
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
                {labels.preview}
              </span>
            </button>
            <PhotoCreditBadge src={item.src} label={labels.reference} />
          </div>
        ))}
      </div>

      <ImageLightbox
        items={items}
        index={activeIndex}
        locale={locale}
        labels={labels}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
