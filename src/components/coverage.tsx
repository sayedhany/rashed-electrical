import { Reveal } from "@/components/reveal";
import { areaCopy, areaPath, areas } from "@/lib/areas";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import Link from "next/link";

export function Coverage({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id="coverage" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">07 — {t.coverage.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.coverage.title}
          </h2>
          <p className="mt-3 text-muted">{t.coverage.support}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 border border-[color:var(--color-line)] sm:grid-cols-3 lg:grid-cols-6">
          {areas.map((area, index) => {
            const copy = areaCopy(area, locale);
            return (
              <Reveal
                key={area.slug}
                as="li"
                delay={index * 50}
                className="border-b border-e border-[color:var(--color-line)] lg:border-b-0"
              >
                <Link
                  href={areaPath(locale, area.slug)}
                  className="block h-full p-4 text-sm font-medium text-navy transition hover:bg-slate hover:text-orange"
                >
                  {copy.shortLabel}
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <p className="mt-6 text-sm text-muted">{t.coverage.note}</p>
      </div>
    </section>
  );
}
