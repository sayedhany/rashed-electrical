import { IndustryIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Messages } from "@/lib/messages";

export function Industries({ t }: { t: Messages }) {
  return (
    <section id="industries" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">05 — {t.industries.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.industries.title}
          </h2>
          <p className="mt-3 text-muted">{t.industries.support}</p>
        </div>

        <div className="mt-10 grid border border-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
          {t.industries.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="article"
              delay={index * 60}
              className="group border-[color:var(--color-line)] p-6 sm:odd:border-e lg:border-e lg:[&:nth-child(3n)]:border-e-0 border-b lg:[&:nth-last-child(-n+3)]:border-b-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <IndustryIcon
                  index={index}
                  className="icon-react size-6 text-orange"
                />
              </div>
              <h3 className="font-display mt-3 text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
