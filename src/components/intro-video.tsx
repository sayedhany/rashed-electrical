"use client";

import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import { getIntroVideoEmbedUrl, getIntroVideoWatchUrl } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function IntroVideo({
  locale,
  t,
  quoteHref,
}: {
  locale: Locale;
  t: Messages;
  quoteHref?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const resolvedQuoteHref = quoteHref ?? `/${locale}/quote/`;

  return (
    <section
      id="overview-video"
      className="border-y border-[color:var(--color-line)] bg-slate"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <p className="sheet-index">{t.introVideo.eyebrow}</p>
          <h2 className="font-display mt-3 text-2xl font-bold text-navy sm:text-3xl">
            {t.introVideo.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t.introVideo.body}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href={resolvedQuoteHref} className="btn btn-primary">
              {t.introVideo.quoteCta}
            </Link>
            <a
              href={getIntroVideoWatchUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-navy underline decoration-orange underline-offset-4 transition hover:text-orange"
            >
              {t.introVideo.openExternal}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative aspect-video w-full overflow-hidden border border-[color:var(--color-line)] bg-navy">
            {playing ? (
              <iframe
                src={getIntroVideoEmbedUrl()}
                title={t.introVideo.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                data-track="overview_video_play"
                data-track-event="video_start"
                onClick={() => setPlaying(true)}
                aria-label={t.introVideo.playLabel}
                className="group relative block h-full w-full cursor-pointer text-start"
              >
                <Image
                  src={assetPath("/workshop/switchgear.jpg")}
                  alt={t.introVideo.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-navy/55 transition group-hover:bg-navy/40"
                  aria-hidden
                />
                <span
                  className="absolute inset-0 flex items-center justify-center"
                  aria-hidden
                >
                  <span className="flex h-16 w-16 items-center justify-center bg-orange text-white shadow-lg transition group-hover:scale-105 sm:h-20 sm:w-20">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-7 w-7 fill-current sm:h-8 sm:w-8"
                      aria-hidden
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
                <span className="absolute bottom-3 start-3 bg-navy/90 px-3 py-1.5 text-xs font-semibold text-white">
                  {t.introVideo.duration}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
