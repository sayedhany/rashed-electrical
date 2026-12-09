import { Reveal } from "@/components/reveal";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import Link from "next/link";

export function Why({ t, locale }: { t: Messages; locale: Locale }) {
  return (
    <section id="why" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">02 — {t.why.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.why.title}
          </h2>
          <p className="mt-3 text-muted">{t.why.support}</p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.reasons.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              delay={index * 70}
              className="border border-[color:var(--color-line)] bg-white p-5"
            >
              <h3 className="font-display text-base font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 grid gap-0 overflow-hidden border border-[color:var(--color-line)] bg-white lg:grid-cols-2">
          <Reveal delay={60} className="h-full">
            <article className="h-full border-b border-[color:var(--color-line)] p-6 sm:p-8 lg:border-e lg:border-b-0">
              <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                {t.why.economic.label}
              </p>
              <h3 className="font-display mt-3 text-xl font-bold text-navy">
                {t.why.economic.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{t.why.economic.body}</p>
              <ul className="mt-5 space-y-2">
                {t.why.economic.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-navy">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={140} className="h-full">
            <article className="h-full bg-navy p-6 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                {t.why.premium.label}
              </p>
              <h3 className="font-display mt-3 text-xl font-bold">
                {t.why.premium.title}
              </h3>
              <p className="mt-2 text-sm text-white/70">{t.why.premium.body}</p>
              <ul className="mt-5 space-y-2">
                {t.why.premium.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-white/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#quote" className="btn btn-primary">
            {t.why.cta}
          </a>
          <Link href={`/${locale}/products/`} className="btn btn-outline">
            {t.why.secondaryCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
