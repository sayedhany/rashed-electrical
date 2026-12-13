import { Reveal } from "@/components/reveal";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

export function About({
  locale,
  t,
  showMoreLink = true,
}: {
  locale: Locale;
  t: Messages;
  showMoreLink?: boolean;
}) {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="sheet-index">01 — {t.about.eyebrow}</p>
          <h2 className="font-display mt-3 text-2xl font-bold text-navy sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t.about.body}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t.about.body2}
          </p>

          {showMoreLink ? (
            <Link
              href={`/${locale}/about/`}
              className="mt-5 inline-flex text-sm font-semibold text-orange hover:underline"
            >
              {t.about.moreCta}
            </Link>
          ) : null}

          <Reveal delay={80} className="reveal-scale">
            <div className="mt-8 border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                {t.about.deliverablesLabel}
              </p>
              <ul className="mt-5 space-y-3">
                {t.about.deliverables.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-[color:var(--color-line)] pb-3 text-sm text-navy last:border-0 last:pb-0"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 overflow-hidden">
          <Reveal delay={40} className="col-span-2 reveal-scale">
            <div className="group relative aspect-[16/10] overflow-hidden bg-navy">
              <Image
                src={assetPath("/workshop/wiring-detail.jpg")}
                alt={
                  locale === "ar"
                    ? "أسلاك مرتبة داخل لوحة كهربائية"
                    : "Neat wiring inside an electrical panel"
                }
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="group relative aspect-square overflow-hidden bg-navy">
              <Image
                src={assetPath("/workshop/assembly.jpg")}
                alt={
                  locale === "ar" ? "تجميع لوحة محرك" : "Motor panel assembly"
                }
                fill
                sizes="25vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="group relative aspect-square overflow-hidden bg-navy">
              <Image
                src={assetPath("/products/steam-iron.jpg")}
                alt={
                  locale === "ar"
                    ? "تجميع مكواة بخار صناعية وغلاية كهربائية"
                    : "Industrial steam iron & electric boiler assembly"
                }
                fill
                sizes="25vw"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
