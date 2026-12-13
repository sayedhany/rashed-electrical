"use client";

import { ImageLightbox, type PreviewImageItem } from "@/components/image-preview";
import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const spotlightPhotos = [
  {
    src: "/products/steam-iron.jpg",
    en: "Industrial steam iron & electric boiler unit",
    ar: "مكواة بخار صناعية ووحدة غلاية كهربائية",
  },
  {
    src: "/products/steam-iron-pressing.jpg",
    en: "Garment factory vacuum pressing station",
    ar: "محطة كي بالبخار لمصانع الملابس",
  },
  {
    src: "/products/steam-iron-panel.jpg",
    en: "IP54 boiler control panel with PID & numbered wiring",
    ar: "لوحة تحكم غلاية IP54 بـ PID وأسلاك مرقّمة",
  },
] as const;

export function SteamIronSpotlight({
  locale,
  t,
}: {
  locale: Locale;
  t: Messages;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const s = t.steamSpotlight;

  const previewItems: PreviewImageItem[] = spotlightPhotos.map((p) => {
    const label = locale === "ar" ? p.ar : p.en;
    return { src: p.src, alt: label, caption: label };
  });

  return (
    <section
      id="steam-iron"
      className="border-y border-white/10 bg-navy text-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              04 — {s.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-2xl font-bold text-balance sm:text-4xl">
              {s.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              {s.support}
            </p>

            <dl className="mt-7 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              {s.specs.map((item) => (
                <div
                  key={item.label}
                  className="border border-white/15 bg-white/[0.04] p-4"
                >
                  <dt className="text-xs font-semibold tracking-[0.1em] text-orange uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-white/85">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-sm font-semibold text-white/90">
              {s.priceNote}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/steam-iron/`}
                className="btn btn-primary"
              >
                {s.primaryCta}
              </Link>
              <Link
                href={`/${locale}/quote/?panel=steam-iron`}
                className="btn btn-ghost"
              >
                {s.quoteCta}
              </Link>
              <a
                href={whatsappUrl(s.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {s.whatsappCta}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {previewItems.map((item, index) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${t.pages.previewPhoto}: ${item.alt}`}
                className={`group relative cursor-zoom-in overflow-hidden border border-white/15 bg-navy text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange ${
                  index === 0
                    ? "col-span-2 aspect-[16/10]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={assetPath(item.src)}
                  alt={item.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 48vw"
                      : "(max-width: 1024px) 50vw, 24vw"
                  }
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="pointer-events-none absolute top-2.5 end-2.5 inline-flex items-center gap-1 bg-navy/85 px-2 py-1 text-[0.68rem] font-semibold text-white opacity-90 transition group-hover:bg-orange group-hover:opacity-100">
                  {t.pages.previewPhoto}
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent p-3 text-xs text-white/95">
                  {item.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={previewItems}
        index={activeIndex}
        locale={locale}
        labels={{
          preview: t.pages.previewPhoto,
          close: t.pages.closePreview,
          prev: t.pages.prevPhoto,
          next: t.pages.nextPhoto,
          reference: t.pages.photoReference,
        }}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </section>
  );
}
