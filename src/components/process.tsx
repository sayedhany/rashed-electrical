import { ProcessIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { Messages } from "@/lib/messages";

export function Process({ t }: { t: Messages }) {
  return (
    <section id="process" className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">06 — {t.process.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
            {t.process.title}
          </h2>
          <p className="mt-3 text-white/70">{t.process.support}</p>
        </div>

        <ol className="mt-12 grid gap-0 border border-white/15 sm:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((step, index) => (
            <Reveal
              key={step.title}
              as="li"
              delay={index * 80}
              className="group border-white/15 p-5 sm:odd:border-e lg:border-e lg:[&:last-child]:border-e-0 border-b lg:border-b-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl font-bold text-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ProcessIcon
                  index={index}
                  className="icon-react size-6 text-orange"
                />
              </div>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
