import type { Messages } from "@/lib/messages";

const marks = [
  { name: "Schneider Electric", short: "SE" },
  { name: "ABB", short: "ABB" },
  { name: "Siemens", short: "SIE" },
  { name: "Omron", short: "OMR" },
  { name: "LS Electric", short: "LS" },
  { name: "CHINT", short: "CHT" },
  { name: "Delta", short: "Δ" },
  { name: "Lovato", short: "LOV" },
  { name: "Tense", short: "TNS" },
  { name: "Mean Well", short: "MW" },
  { name: "Elsewedy", short: "ELW" },
] as const;

export function PoweredBy({ t }: { t: Messages }) {
  return (
    <section id="powered-by" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">10 — {t.poweredBy.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.poweredBy.title}
          </h2>
          <p className="mt-3 text-muted">{t.poweredBy.support}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 border border-[color:var(--color-line)] bg-white sm:grid-cols-3 lg:grid-cols-4">
          {marks.map((mark) => (
            <li
              key={mark.name}
              className="flex flex-col items-start gap-3 border-b border-e border-[color:var(--color-line)] p-5 last:border-e-0 sm:[&:nth-child(3n)]:border-e-0 lg:[&:nth-child(3n)]:border-e lg:[&:nth-child(4n)]:border-e-0"
            >
              <span
                className="flex h-11 w-11 items-center justify-center bg-navy font-display text-xs font-bold tracking-wide text-orange"
                aria-hidden
              >
                {mark.short}
              </span>
              <span className="text-sm font-semibold text-navy" dir="ltr">
                {mark.name}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <p className="border border-[color:var(--color-line)] bg-white p-4 text-sm text-muted">
            <span className="font-semibold text-navy">{t.brands.tier1}: </span>
            {t.brands.tier1List.join(" · ")}
          </p>
          <p className="border border-[color:var(--color-line)] bg-white p-4 text-sm text-muted">
            <span className="font-semibold text-navy">{t.brands.tier2}: </span>
            {t.brands.tier2List.join(" · ")}
          </p>
        </div>

        <p className="mt-5 text-xs text-muted">{t.poweredBy.note}</p>
      </div>
    </section>
  );
}
