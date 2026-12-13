import { Reveal } from "@/components/reveal";
import type { Messages } from "@/lib/messages";

export function Faq({ t }: { t: Messages }) {
  return (
    <section id="faq" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">06 — {t.faq.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mt-3 text-muted">{t.faq.support}</p>
        </div>

        <div className="mt-10 border border-[color:var(--color-line)] bg-white">
          {t.faq.items.map((item, index) => (
            <Reveal
              key={item.q}
              delay={index * 55}
              className="border-b border-[color:var(--color-line)] last:border-b-0"
            >
              <details className="group">
                <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-navy marker:content-none [&::-webkit-details-marker]:hidden sm:px-6">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span
                      aria-hidden
                      className="mt-0.5 text-orange transition duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <div className="faq-panel">
                  <div>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
