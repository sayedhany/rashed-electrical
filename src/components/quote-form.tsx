"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import {
  analyticsEnabled,
  isAnalyticsActive,
  onAnalyticsPageChange,
  trackEvent,
  trackPreviousPageEvent,
} from "@/lib/analytics";
import { contact, whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

type Props = {
  locale: Locale;
  t: Messages;
  /** Hide section title when the page already has an H1 (e.g. /quote). */
  compact?: boolean;
};

type PowerUnit = "kw" | "hp" | "a" | "kva" | "kvar";
type BrandTier = "both" | "tier2" | "tier1";
type SupplyVoltage = "380v" | "220v";

const VALID_UNITS = new Set<PowerUnit>(["kw", "hp", "a", "kva", "kvar"]);
const VALID_TIERS = new Set<BrandTier>(["both", "tier2", "tier1"]);
const VALID_VOLTAGES = new Set<SupplyVoltage>(["380v", "220v"]);

function defaultUnitForPanel(panelId: string): PowerUnit {
  if (panelId === "distribution" || panelId === "ats") return "a";
  if (panelId === "pfc") return "kvar";
  return "kw";
}

function formatUnitLabel(unit: PowerUnit): string {
  switch (unit) {
    case "kw":
      return "kW";
    case "hp":
      return "HP";
    case "a":
      return "A";
    case "kva":
      return "kVA";
    case "kvar":
      return "kVAR";
  }
}

const noopSubscribe = () => () => {};
const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
const trackerSupabaseUrl = process.env.NEXT_PUBLIC_TRACKER_SUPABASE_URL?.trim();
const trackerSupabaseKey =
  process.env.NEXT_PUBLIC_TRACKER_SUPABASE_ANON_KEY?.trim();

async function sendLeadToTracker(payload: {
  p_customer_name: string;
  p_phone_whatsapp: string;
  p_area: string;
  p_panel_type: string;
  p_power_rating: string;
  p_tier_preference: string;
  p_notes: string;
  p_locale: string;
}): Promise<void> {
  if (!trackerSupabaseUrl || !trackerSupabaseKey) return;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4000);
  try {
    await fetch(`${trackerSupabaseUrl}/rest/v1/rpc/submit_website_quote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: trackerSupabaseKey,
      },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: controller.signal,
    });
  } catch {
    // Non-blocking: never prevent Formspree or WhatsApp handoff.
  } finally {
    window.clearTimeout(timer);
  }
}

function QuoteWhatsappLink({
  summary,
  track,
  className,
  children,
}: {
  summary: string;
  track: string;
  className: string;
  children: ReactNode;
}) {
  const fullUrl = whatsappUrl(summary);
  // Keep customer details out of the DOM link read by automatic outbound tracking.
  const genericUrl = `https://wa.me/${contact.whatsappE164}`;

  function openProtected(event: ReactMouseEvent<HTMLAnchorElement>) {
    if (!analyticsEnabled) return;
    if (event.type === "auxclick" && event.button !== 1) return;
    event.preventDefault();
    window.open(fullUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <a
      href={analyticsEnabled ? genericUrl : fullUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-track={track}
      className={className}
      onClick={openProtected}
      onAuxClick={openProtected}
    >
      {children}
    </a>
  );
}

export function QuoteForm({ locale, t, compact = false }: Props) {
  const search = useSyncExternalStore(
    noopSubscribe,
    () => window.location.search,
    () => "",
  );

  const urlDefaults = useMemo(() => {
    const params = new URLSearchParams(search);
    const panel = params.get("panel");
    const power = params.get("power");
    const unit = params.get("unit") as PowerUnit | null;
    const tier = params.get("tier") as BrandTier | null;
    const voltage = params.get("voltage") as SupplyVoltage | null;
    const loc = params.get("location");
    return {
      panel:
        panel && t.solutions.items.some((i) => i.id === panel) ? panel : null,
      power: power ?? null,
      unit: unit && VALID_UNITS.has(unit) ? unit : null,
      tier: tier && VALID_TIERS.has(tier) ? tier : null,
      voltage: voltage && VALID_VOLTAGES.has(voltage) ? voltage : null,
      location: loc ?? null,
    };
  }, [search, t.solutions.items]);

  const [pickedPanel, setPickedPanel] = useState<string | null>(null);
  const [pickedPower, setPickedPower] = useState<string | null>(null);
  const [pickedUnit, setPickedUnit] = useState<PowerUnit | null>(null);
  const [pickedTier, setPickedTier] = useState<BrandTier | null>(null);
  const [pickedVoltage, setPickedVoltage] = useState<SupplyVoltage | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickedLocation, setPickedLocation] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "whatsapp" | "error"
  >("idle");

  const panelType =
    pickedPanel ?? urlDefaults.panel ?? t.solutions.items[0].id;
  const power = pickedPower ?? urlDefaults.power ?? "";
  const unit =
    pickedUnit ??
    (pickedPanel ? defaultUnitForPanel(pickedPanel) : urlDefaults.unit) ??
    defaultUnitForPanel(panelType);
  const tier = pickedTier ?? urlDefaults.tier ?? "both";
  const voltage = pickedVoltage ?? urlDefaults.voltage ?? "380v";
  const location = pickedLocation ?? urlDefaults.location ?? "";

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const cell = target?.closest?.("[data-panel]") as HTMLElement | null;
      const id = cell?.dataset.panel;
      if (id && t.solutions.items.some((i) => i.id === id)) {
        setPickedPanel(id);
        setPickedUnit(null);
        setStatus("idle");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [t.solutions.items]);

  const panelLabel = useMemo(
    () => t.solutions.items.find((i) => i.id === panelType)?.title ?? panelType,
    [panelType, t.solutions.items],
  );

  const tierLabel = useMemo(() => {
    if (tier === "tier1") return t.quote.tier1;
    if (tier === "tier2") return t.quote.tier2;
    return t.quote.tierBoth;
  }, [tier, t.quote.tier1, t.quote.tier2, t.quote.tierBoth]);

  const voltageLabel =
    voltage === "220v" ? t.quote.voltage220 : t.quote.voltage380;

  const summary = useMemo(() => {
    const unitLabel = formatUnitLabel(unit);
    const powerPart = power.trim() ? `${power.trim()} ${unitLabel}` : "—";
    const loc = location.trim() || "—";
    if (locale === "ar") {
      return `طلب مقايسة — ${panelLabel}، ${powerPart}، ${voltageLabel}، ${tierLabel}. من ${name.trim() || "—"}، ${phone.trim() || "—"}، ${loc}. ${notes.trim()}`.trim();
    }
    return `Quote request — ${panelLabel}, ${powerPart}, ${voltageLabel}, ${tierLabel}. From ${name.trim() || "—"}, ${phone.trim() || "—"}, ${loc}. ${notes.trim()}`.trim();
  }, [
    locale,
    location,
    name,
    notes,
    panelLabel,
    phone,
    power,
    tierLabel,
    unit,
    voltageLabel,
  ]);

  const formAnalytics = {
    section_name: "quote",
    form_location: compact ? "quote_page" : "embedded",
    panel_type: panelType,
    brand_tier: tier,
    supply_voltage: voltage,
  };
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const latestAnalytics = useRef(formAnalytics);
  const invalidTimer = useRef<number | null>(null);
  const invalidFields = useRef(new Set<string>());

  useEffect(() => {
    latestAnalytics.current = formAnalytics;
  });

  useEffect(() => {
    const abandon = () => {
      if (
        startedRef.current &&
        !completedRef.current &&
        isAnalyticsActive()
      ) {
        trackPreviousPageEvent("quote_form_abandon", {
          ...latestAnalytics.current,
          transport_type: "beacon",
        });
      }
      startedRef.current = false;
    };
    const unsubscribe = onAnalyticsPageChange(abandon);
    window.addEventListener("pagehide", abandon);
    return () => {
      abandon();
      unsubscribe();
      window.removeEventListener("pagehide", abandon);
      if (invalidTimer.current !== null) {
        window.clearTimeout(invalidTimer.current);
      }
    };
  }, []);

  function trackFormStart() {
    if (!isAnalyticsActive() || startedRef.current) return;
    startedRef.current = true;
    completedRef.current = false;
    trackEvent("quote_form_start", formAnalytics);
  }

  function trackSelection(field: string, value: string) {
    trackFormStart();
    trackEvent("quote_form_select", {
      ...formAnalytics,
      form_field: field,
      selection_value: value,
      ...(field === "panel_type" ? { panel_type: value } : {}),
      ...(field === "brand_tier" ? { brand_tier: value } : {}),
      ...(field === "supply_voltage" ? { supply_voltage: value } : {}),
    });
  }

  function trackValidationError(field: string) {
    if (!isAnalyticsActive()) return;
    invalidFields.current.add(field);
    if (invalidTimer.current !== null) return;
    invalidTimer.current = window.setTimeout(() => {
      invalidTimer.current = null;
      const fields = Array.from(invalidFields.current);
      invalidFields.current.clear();
      trackEvent("quote_form_error", {
        ...latestAnalytics.current,
        error_type: "validation",
        form_field: fields.join(","),
      });
    }, 0);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending") return;
    if (!name.trim() || !phone.trim()) {
      if (!name.trim()) trackValidationError("name");
      if (!phone.trim()) trackValidationError("phone");
      return;
    }

    const powerText = power.trim()
      ? `${power.trim()} ${formatUnitLabel(unit)}`
      : "";
    const trackerPayload = {
      p_customer_name: name.trim(),
      p_phone_whatsapp: phone.trim(),
      p_area: location.trim(),
      p_panel_type: panelType,
      p_power_rating: powerText,
      p_tier_preference: tier,
      p_notes: `${voltageLabel}${notes.trim() ? ` — ${notes.trim()}` : ""}`,
      p_locale: locale,
    };

    if (formspreeId) {
      setStatus("sending");
      void sendLeadToTracker(trackerPayload);
      try {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            panelType: panelLabel,
            power: power.trim()
              ? `${power.trim()} ${formatUnitLabel(unit)}`
              : "",
            voltage: voltageLabel,
            tier: tierLabel,
            name: name.trim(),
            phone: phone.trim(),
            location: location.trim(),
            notes: notes.trim(),
            locale,
            page: window.location.href,
            _subject: `Quote request — ${panelLabel} — ${name.trim()}`,
          }),
        });
        setStatus(res.ok ? "sent" : "error");
        if (res.ok) {
          completedRef.current = true;
          trackEvent("generate_lead", {
            ...formAnalytics,
            lead_method: "form",
          });
        } else {
          trackEvent("quote_form_error", {
            ...formAnalytics,
            error_type: "submission",
          });
        }
      } catch {
        setStatus("error");
        trackEvent("quote_form_error", {
          ...formAnalytics,
          error_type: "network",
        });
      }
      return;
    }

    await sendLeadToTracker(trackerPayload);
    completedRef.current = true;
    trackEvent("quote_whatsapp_handoff", {
      ...formAnalytics,
      lead_method: "quote_form",
      transport_type: "beacon",
    });
    const url = whatsappUrl(summary);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setStatus("whatsapp");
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
            <p className="sheet-index">07 — {t.quote.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              {t.quote.title}
            </h2>
            <p className="mt-3 text-muted">{t.quote.support}</p>
          </div>
        )}

        <form
          onSubmit={onSubmit}
          onChange={(event) => {
            trackFormStart();
            const target = event.target as unknown as HTMLInputElement;
            const field = target.getAttribute("data-analytics-field");
            if (
              field === "panel_type" ||
              field === "power_unit" ||
              field === "supply_voltage" ||
              field === "brand_tier"
            ) {
              trackSelection(field, target.value);
            }
          }}
          onInvalid={(event) => {
            const target = event.target as HTMLElement;
            trackValidationError(
              target.getAttribute("data-analytics-field") || "unknown",
            );
          }}
          className={`border border-[color:var(--color-line)] p-5 sm:p-8 ${
            compact ? "mt-0 bg-white" : "mt-10 bg-slate"
          }`}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.panelType}</span>
              <select
                data-analytics-field="panel_type"
                className="field"
                value={panelType}
                onChange={(e) => {
                  setPickedPanel(e.target.value);
                  setPickedUnit(null);
                  setStatus("idle");
                }}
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
                data-analytics-field="power"
                className="field"
                inputMode="decimal"
                placeholder={t.quote.powerPlaceholder}
                value={power}
                onChange={(e) => {
                  setPickedPower(e.target.value);
                  setStatus("idle");
                }}
                dir="ltr"
              />
            </label>

            <label className="block">
              <span className="field-label">{t.quote.powerUnit}</span>
              <select
                data-analytics-field="power_unit"
                className="field"
                value={unit}
                onChange={(e) => {
                  setPickedUnit(e.target.value as PowerUnit);
                  setStatus("idle");
                }}
              >
                <option value="kw">kW</option>
                <option value="hp">HP</option>
                <option value="a">A</option>
                <option value="kva">kVA</option>
                <option value="kvar">kVAR</option>
              </select>
            </label>

            <fieldset className="sm:col-span-2">
              <legend className="field-label">{t.quote.voltage}</legend>
              <div className="mt-1 grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["380v", t.quote.voltage380],
                    ["220v", t.quote.voltage220],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-3 border px-3 py-2.5 text-sm ${
                      voltage === value
                        ? "border-navy bg-white font-medium text-navy"
                        : "border-[color:var(--color-line)] bg-white/60 text-muted"
                    }`}
                  >
                    <input
                      data-analytics-field="supply_voltage"
                      type="radio"
                      name="voltage"
                      value={value}
                      checked={voltage === value}
                      onChange={() => {
                        setPickedVoltage(value);
                        setStatus("idle");
                      }}
                      className="accent-[var(--color-orange)]"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="sm:col-span-2">
              <legend className="field-label">{t.quote.brandTier}</legend>
              <div className="mt-1 grid gap-2 sm:grid-cols-3">
                {(
                  [
                    ["both", t.quote.tierBoth, null],
                    ["tier2", t.quote.tier2, t.quote.tier2Brands],
                    ["tier1", t.quote.tier1, t.quote.tier1Brands],
                  ] as const
                ).map(([value, label, brands]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-start gap-3 border px-3 py-3 text-sm ${
                      tier === value
                        ? "border-navy bg-white"
                        : "border-[color:var(--color-line)] bg-white/60"
                    }`}
                  >
                    <input
                      data-analytics-field="brand_tier"
                      type="radio"
                      name="tier"
                      value={value}
                      checked={tier === value}
                      onChange={() => {
                        setPickedTier(value);
                        setStatus("idle");
                      }}
                      className="mt-0.5 accent-[var(--color-orange)]"
                    />
                    <span className="min-w-0">
                      <span className="block font-medium text-navy">
                        {label}
                      </span>
                      {brands ? (
                        <span className="mt-0.5 block text-xs text-muted">
                          {brands}
                        </span>
                      ) : null}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <span className="field-label">{t.quote.name} *</span>
              <input
                data-analytics-field="name"
                className="field"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setStatus("idle");
                }}
                required
              />
            </label>

            <label className="block">
              <span className="field-label">{t.quote.phone} *</span>
              <input
                data-analytics-field="phone"
                className="field"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setStatus("idle");
                }}
                required
                dir="ltr"
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.location}</span>
              <input
                data-analytics-field="location"
                className="field"
                value={location}
                onChange={(e) => {
                  setPickedLocation(e.target.value);
                  setStatus("idle");
                }}
                placeholder={t.quote.locationPlaceholder}
              />
            </label>

            <label className="block sm:col-span-2">
              <span className="field-label">{t.quote.notes}</span>
              <textarea
                data-analytics-field="notes"
                className="field min-h-28"
                placeholder={t.quote.notesPlaceholder}
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setStatus("idle");
                }}
              />
            </label>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="submit"
              data-track="quote_submit"
              className="btn btn-primary disabled:opacity-60"
              disabled={status === "sending"}
            >
              {status === "sending"
                ? t.quote.sending
                : formspreeId
                  ? t.quote.submit
                  : t.quote.whatsapp}
            </button>

            {formspreeId ? (
              <QuoteWhatsappLink
                summary={summary}
                track="quote_whatsapp"
                className="btn btn-outline"
              >
                {t.quote.whatsapp}
              </QuoteWhatsappLink>
            ) : (
              <a
                href={`tel:${contact.phoneTel}`}
                className="btn btn-outline"
              >
                {t.quote.callDirectly}{" "}
                <span dir="ltr" className="ms-1.5 tabular-nums">
                  {contact.phoneDisplay}
                </span>
              </a>
            )}
          </div>

          {status === "sent" || status === "whatsapp" || status === "error" ? (
            <div
              className={`mt-4 text-sm font-medium ${
                status === "error" ? "text-orange" : "text-navy"
              }`}
              role={status === "error" ? "alert" : "status"}
            >
              <p>
                {status === "sent"
                  ? t.quote.success
                  : status === "whatsapp"
                    ? t.quote.successWhatsapp
                    : t.quote.error}
              </p>
              {status === "sent" ? (
                <p className="mt-1 text-xs font-normal text-muted">
                  {t.quote.whatsappFallbackHint}{" "}
                  <QuoteWhatsappLink
                    summary={summary}
                    track="quote_success_whatsapp"
                    className="font-semibold text-orange hover:underline"
                  >
                    {t.quote.whatsapp}
                  </QuoteWhatsappLink>
                </p>
              ) : null}
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
