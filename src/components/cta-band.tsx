import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import Link from "next/link";

export function CtaBand({
  locale,
  t,
  quoteHref,
}: {
  locale: Locale;
  t: Messages;
  /** Defaults to the locale quote page — use `#quote` on the homepage. */
  quoteHref?: string;
}) {
  const href = quoteHref ?? `/${locale}/quote/`;

  return (
    <section
      id="get-quote"
      className="cta-shimmer border-y border-orange/30 bg-navy text-white"
      aria-labelledby="cta-band-title"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-14">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.ctaBand.eyebrow}
          </p>
          <h2
            id="cta-band-title"
            className="font-display mt-2 text-2xl font-bold sm:text-3xl"
          >
            {t.ctaBand.title}
          </h2>
          <p className="mt-2 text-sm text-white/70 sm:text-base">
            {t.ctaBand.support}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={href} className="btn btn-primary animate-pulse-soft">
            {t.ctaBand.cta}
          </Link>
          <a
            href={whatsappUrl(t.ctaBand.whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            {t.ctaBand.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
