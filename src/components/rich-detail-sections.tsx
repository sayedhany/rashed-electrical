import type { Messages } from "@/lib/messages";

export type RichDetailCopy = {
  technicalSpecs?: readonly { label: string; value: string }[];
  configurations?: readonly {
    title: string;
    capacity: string;
    description: string;
  }[];
  safetyStandards?: readonly string[];
  faqs?: readonly { q: string; a: string }[];
};

export function RichDetailSections({
  copy,
  t,
}: {
  copy: RichDetailCopy;
  t: Messages;
}) {
  const hasSpecs = (copy.technicalSpecs?.length ?? 0) > 0;
  const hasConfigs = (copy.configurations?.length ?? 0) > 0;
  const hasSafety = (copy.safetyStandards?.length ?? 0) > 0;
  const hasFaqs = (copy.faqs?.length ?? 0) > 0;

  if (!hasSpecs && !hasConfigs && !hasSafety && !hasFaqs) {
    return null;
  }

  return (
    <>
      {hasConfigs ? (
        <section data-analytics-section="configurations" className="border-t border-[color:var(--color-line)] bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.configurationsLabel}
            </h2>
            <div className="mt-8 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2">
              {copy.configurations!.map((cfg, idx) => (
                <div
                  key={cfg.title}
                  className={`border-[color:var(--color-line)] p-6 sm:p-8 ${
                    idx % 2 === 0 ? "sm:border-e" : ""
                  } ${
                    idx < copy.configurations!.length - 2
                      ? "border-b"
                      : idx < copy.configurations!.length - 1
                        ? "border-b sm:border-b-0"
                        : ""
                  }`}
                >
                  <p className="text-xs font-semibold tracking-[0.12em] text-orange uppercase">
                    {cfg.capacity}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-navy">
                    {cfg.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cfg.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {hasSpecs || hasSafety ? (
        <section data-analytics-section="specifications" className="border-t border-[color:var(--color-line)] bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            {hasSpecs ? (
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">
                  {t.pages.specsLabel}
                </h2>
                <dl className="mt-6 border border-[color:var(--color-line)]">
                  {copy.technicalSpecs!.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`grid gap-2 px-4 py-3.5 sm:grid-cols-[0.42fr_0.58fr] sm:gap-4 ${
                        idx % 2 === 0 ? "bg-slate/60" : "bg-white"
                      } border-b border-[color:var(--color-line)] last:border-b-0`}
                    >
                      <dt className="text-xs font-semibold tracking-[0.06em] text-navy uppercase sm:text-sm sm:normal-case sm:tracking-normal">
                        {row.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-muted">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {hasSafety ? (
              <div className="border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.pages.standardsLabel}
                </p>
                <ul className="mt-5 space-y-4">
                  {copy.safetyStandards!.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-navy"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-orange"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {hasFaqs ? (
        <section data-analytics-section="faq_details" className="border-t border-[color:var(--color-line)] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.faqLabel}
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {copy.faqs!.map((faq) => (
                <div
                  key={faq.q}
                  className="border border-[color:var(--color-line)] bg-slate/50 p-6"
                >
                  <h3 className="font-display text-base font-bold text-navy">
                    {faq.q}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
