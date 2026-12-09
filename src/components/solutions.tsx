import { SolutionIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { services } from "@/lib/services";
import Link from "next/link";

const panelToSlug: Record<string, string> = Object.fromEntries(
  services.map((s) => [s.panelId, s.slug]),
);

export function Solutions({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id="solutions" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:max-w-none">
          <div className="max-w-2xl">
            <p className="sheet-index">03 — {t.solutions.eyebrow}</p>
            <h2 className="font-display mt-3 text-2xl font-bold text-navy sm:text-4xl">
              {t.solutions.title}
            </h2>
            <p className="mt-3 text-muted">{t.solutions.support}</p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
            <Link
              href={`/${locale}/solutions/`}
              className="text-orange hover:underline"
            >
              {t.pages.solutionsIndexTitle}
            </Link>
            <Link
              href={`/${locale}/products/`}
              className="text-navy hover:text-orange"
            >
              {t.nav.products}
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-s border-[color:var(--color-line)]">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {t.solutions.items.map((item, index) => {
              const slug = panelToSlug[item.id];
              const href = slug
                ? `/${locale}/${slug}/`
                : `/${locale}/quote/?panel=${item.id}`;
              return (
                <Reveal key={item.id} delay={index * 80}>
                  <Link
                    href={href}
                    data-panel={item.id}
                    className="solution-cell group block h-full"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <SolutionIcon
                        id={item.id}
                        className="icon-react size-6 text-orange"
                      />
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
