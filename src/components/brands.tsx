import type { Messages } from "@/lib/messages";

export function Brands({ t }: { t: Messages }) {
  return (
    <section id="brands" className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="sheet-index">07 — {t.brands.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
              {t.brands.title}
            </h2>
            <p className="mt-3 text-white/70">{t.brands.support}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <BrandTier label={t.brands.tier1} names={t.brands.tier1List} />
          <BrandTier label={t.brands.tier2} names={t.brands.tier2List} />
        </div>
      </div>
    </section>
  );
}

function BrandTier({ label, names }: { label: string; names: readonly string[] }) {
  return (
    <div className="border border-white/15 p-5">
      <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
        {label}
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {names.map((name) => (
          <li
            key={name}
            className="text-sm font-medium tracking-wide text-white/90"
            dir="ltr"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
