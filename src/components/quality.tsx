import type { Messages } from "@/lib/messages";

export function Quality({ t }: { t: Messages }) {
  return (
    <section id="quality" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">06 — {t.quality.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.quality.title}
          </h2>
          <p className="mt-3 text-muted">{t.quality.support}</p>
        </div>

        <ol className="mt-12 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2">
          {t.quality.pillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className="border-[color:var(--color-line)] p-6 sm:odd:border-e sm:[&:nth-child(-n+2)]:border-b"
            >
              <span className="sheet-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-lg font-semibold text-navy">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{pillar.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
