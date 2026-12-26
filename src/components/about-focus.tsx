import { Reveal } from "@/components/reveal";
import type { Messages } from "@/lib/messages";

export function AboutFocus({ t }: { t: Messages }) {
  return (
    <section data-analytics-section="about_focus" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="sheet-index">02 — {t.about.whoTitle}</p>
        <h2 className="font-display mt-3 max-w-2xl text-2xl font-bold text-navy sm:text-3xl">
          {t.about.focusTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {t.about.whoBody}
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {t.about.focus.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <li className="border border-[color:var(--color-line)] bg-white p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
