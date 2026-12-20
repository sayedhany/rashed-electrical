import { Reveal } from "@/components/reveal";
import { areaCopy, areaPath, areas } from "@/lib/areas";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import Image from "next/image";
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

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => {
            const copy = areaCopy(area, locale);
            return (
              <Reveal key={area.slug} as="li" delay={index * 50}>
                <Link
                  href={areaPath(locale, area.slug)}
                  className="group flex h-full flex-col border border-[color:var(--color-line)] bg-white transition hover:border-navy/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={assetPath(area.image)}
                      alt={copy.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-navy group-hover:text-orange">
                      {copy.shortLabel}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted line-clamp-2">
                      {copy.support}
                    </p>
                  </div>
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
