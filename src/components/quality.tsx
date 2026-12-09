import { QualityIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

export function Quality({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id="quality" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="sheet-index">08 — {t.quality.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              {t.quality.title}
            </h2>
            <p className="mt-3 text-muted">{t.quality.support}</p>
          </div>
          <div className="relative hidden aspect-[16/9] overflow-hidden bg-navy lg:block">
            <Image
              src={assetPath("/workshop/switchgear.jpg")}
              alt={
                locale === "ar"
                  ? "تخطيط حماية وقواطع داخل اللوحة"
                  : "Protection and switchgear layout inside the panel"
              }
              fill
              sizes="50vw"
              className="object-cover transition duration-700 hover:scale-[1.04]"
            />
          </div>
        </div>

        <ol className="mt-12 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2">
          {t.quality.pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              as="li"
              delay={i * 80}
              className="group border-[color:var(--color-line)] p-6 sm:odd:border-e sm:[&:nth-child(-n+2)]:border-b"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="sheet-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <QualityIcon
                  index={i}
                  className="icon-react size-6 text-orange"
                />
              </div>
              <h3 className="font-display mt-3 text-lg font-semibold text-navy">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{pillar.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
