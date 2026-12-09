import { Reveal } from "@/components/reveal";
import Image from "next/image";
import { brandLogos } from "@/lib/brands";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

export function PoweredBy({ t }: { t: Messages }) {
  const loop = [...brandLogos, ...brandLogos];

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

        <div className="marquee-mask mt-10 overflow-hidden border border-[color:var(--color-line)] bg-white py-5">
          <div className="marquee-track gap-10 px-6" aria-hidden>
            {loop.map((brand, i) => (
              <span
                key={`${brand.name}-${i}`}
                className="inline-flex h-12 w-36 shrink-0 items-center justify-center"
              >
                <Image
                  src={assetPath(brand.src)}
                  alt={brand.name}
                  width={140}
                  height={48}
                  className="max-h-10 w-auto object-contain opacity-80"
                />
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 border border-[color:var(--color-line)] bg-white sm:grid-cols-3 lg:grid-cols-4">
          {brandLogos.map((brand, index) => {
            const edge =
              "border-b border-e border-[color:var(--color-line)] " +
              ((index + 1) % 3 === 0 ? "sm:border-e-0 " : "") +
              ((index + 1) % 3 === 0 ? "lg:border-e " : "") +
              ((index + 1) % 4 === 0 ? "lg:border-e-0 " : "");

            return (
              <Reveal
                key={brand.name}
                as="li"
                delay={index * 45}
                className={`brand-logo-tile flex flex-col items-center justify-center gap-3 p-5 ${edge}`}
              >
                <span className="relative flex h-14 w-full max-w-[9.5rem] items-center justify-center">
                  <Image
                    src={assetPath(brand.src)}
                    alt={brand.name}
                    width={152}
                    height={56}
                    className="max-h-12 w-auto object-contain transition duration-300 group-hover:scale-105"
                  />
                </span>
                <span
                  className="text-center text-xs font-semibold text-navy"
                  dir="ltr"
                >
                  {brand.name}
                </span>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Reveal delay={40}>
            <p className="border border-[color:var(--color-line)] bg-white p-4 text-sm text-muted">
              <span className="font-semibold text-navy">{t.brands.tier1}: </span>
              {t.brands.tier1List.join(" · ")}
            </p>
          </Reveal>
          <Reveal delay={100} className="reveal-right">
            <p className="border border-[color:var(--color-line)] bg-white p-4 text-sm text-muted">
              <span className="font-semibold text-navy">{t.brands.tier2}: </span>
              {t.brands.tier2List.join(" · ")}
            </p>
          </Reveal>
        </div>

        <p className="mt-5 text-xs text-muted">{t.poweredBy.note}</p>
      </div>
    </section>
  );
}
