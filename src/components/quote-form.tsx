"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { contact, whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

type Props = {
  locale: Locale;
  t: Messages;
  /** Hide section title when the page already has an H1 (e.g. /quote). */
  compact?: boolean;
};

export function QuoteForm({ locale, t, compact = false }: Props) {
  const [panelType, setPanelType] = useState<string>(t.solutions.items[0].id);
  const [power, setPower] = useState("");
  const [unit, setUnit] = useState<"hp" | "kw">("kw");
  const [tier, setTier] = useState<"tier1" | "tier2">("tier2");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("panel");
    if (fromQuery && t.solutions.items.some((i) => i.id === fromQuery)) {
      setPanelType(fromQuery);
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const cell = target?.closest?.("[data-panel]") as HTMLElement | null;
      const id = cell?.dataset.panel;
      if (id && t.solutions.items.some((i) => i.id === id)) {
        setPanelType(id);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [t.solutions.items]);

  const panelLabel = useMemo(
    () => t.solutions.items.find((i) => i.id === panelType)?.title ?? panelType,
    [panelType, t.solutions.items],
  );

  const summary = useMemo(() => {
    const tierLabel = tier === "tier1" ? t.quote.tier1 : t.quote.tier2;
    const powerPart = power ? `${power} ${unit.toUpperCase()}` : "—";
    const loc = location.trim() || "—";
    if (locale === "ar") {
      return `طلب مقايسة — ${panelLabel}، ${powerPart}، ${tierLabel}. من ${name || "—"}، ${phone || "—"}، ${loc}. ${notes}`.trim();
    }
    return `Quote request — ${panelLabel}, ${powerPart}, ${tierLabel}. From ${name || "—"}, ${phone || "—"}, ${loc}. ${notes}`.trim();
  }, [
    locale,
    location,
    name,
    notes,
    panelLabel,
    phone,
    power,
    t.quote.tier1,
    t.quote.tier2,
    tier,
    unit,
  ]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    // No webhook yet — hand off to WhatsApp as primary channel
    window.open(whatsappUrl(summary), "_blank", "noopener,noreferrer");
    setDone(true);
  }

  return (
    <section id="quote" className={compact ? "bg-transparent" : "bg-white"}>
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 ${
          compact ? "pb-16 pt-6 sm:pb-20" : "py-16 sm:py-20"
        }`}
      >
        {!compact && (
          <div className="max-w-2xl">
            <p className="sheet-index">13 — {t.quote.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              {t.quote.title}
            </h2>
            <p className="mt-3 text-muted">{t.quote.support}</p>
          </div>
        )}

        <form
          onSubmit={onSubmit}
          className={`border border-[color:var(--color-line)] bg-slate p-5 sm:p-8 ${
            compact ? "mt-0" : "mt-10"
          }`}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.panelType}</span>
              <select
                className="field"
                value={panelType}
                onChange={(e) => setPanelType(e.target.value)}
                required
              >
                {t.solutions.items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="field-label">{t.quote.power}</span>
              <input
                className="field"
                inputMode="decimal"
                value={power}
                onChange={(e) => setPower(e.target.value)}
                dir="ltr"
              />
            </label>

            <label className="block">
              <span className="field-label">{t.quote.powerUnit}</span>
              <select
                className="field"
                value={unit}
                onChange={(e) => setUnit(e.target.value as "hp" | "kw")}
              >
                <option value="kw">kW</option>
                <option value="hp">HP</option>
              </select>
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="field-label">{t.quote.brandTier}</legend>
              <div className="mt-1 grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["tier1", t.quote.tier1],
                    ["tier2", t.quote.tier2],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-3 border px-3 py-3 text-sm ${
                      tier === value
                        ? "border-navy bg-white"
                        : "border-[color:var(--color-line)] bg-white/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="tier"
                      value={value}
                      checked={tier === value}
                      onChange={() => setTier(value)}
                      className="accent-[var(--color-orange)]"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="field-label">
                {t.quote.name} *
              </span>
              <input
                className="field"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className="block">
              <span className="field-label">
                {t.quote.phone} *
              </span>
              <input
                className="field"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                dir="ltr"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.location}</span>
              <input
                className="field"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={contact.address}
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.notes}</span>
              <textarea
                className="field min-h-28"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="submit" className="btn btn-primary">
              {t.quote.submit}
            </button>
            <a
              href={whatsappUrl(summary)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {t.quote.whatsapp}
            </a>
          </div>

          {done ? (
            <p className="mt-4 text-sm font-medium text-navy" role="status">
              {t.quote.success}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
