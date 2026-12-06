import type { Messages } from "@/lib/messages";

export function About({ t }: { t: Messages }) {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="sheet-index">01 — {t.about.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t.about.body}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t.about.body2}
          </p>
        </div>

        <div className="border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.about.deliverablesLabel}
          </p>
          <ul className="mt-5 space-y-3">
            {t.about.deliverables.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-b border-[color:var(--color-line)] pb-3 text-sm text-navy last:border-0 last:pb-0"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
