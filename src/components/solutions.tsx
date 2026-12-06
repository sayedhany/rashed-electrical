import type { Messages } from "@/lib/messages";

export function Solutions({ t }: { t: Messages }) {
  return (
    <section id="solutions" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">02 — {t.solutions.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.solutions.title}
          </h2>
          <p className="mt-3 text-muted">{t.solutions.support}</p>
        </div>

        <div className="mt-10 border-t border-s border-[color:var(--color-line)]">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {t.solutions.items.map((item, index) => (
              <a
                key={item.id}
                href={`#quote`}
                data-panel={item.id}
                className="solution-cell group block"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden
                    className="text-orange opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    ⌁
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
