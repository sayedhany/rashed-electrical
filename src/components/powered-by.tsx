import Image from "next/image";
import { brandLogos } from "@/lib/brands";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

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
          {brandLogos.map((brand) => (
            <li
              key={brand.name}
              className="brand-logo-tile flex flex-col items-center justify-center gap-3 border-b border-e border-[color:var(--color-line)] p-5 sm:[&:nth-child(3n)]:border-e-0 lg:[&:nth-child(3n)]:border-e lg:[&:nth-child(4n)]:border-e-0"
            >
              <span className="relative flex h-14 w-full max-w-[9.5rem] items-center justify-center">
                <Image
                  src={assetPath(brand.src)}
                  alt={brand.name}
                  width={152}
                  height={56}
                  className="max-h-12 w-auto object-contain"
                />
              </span>
              <span className="text-center text-xs font-semibold text-navy" dir="ltr">
                {brand.name}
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
