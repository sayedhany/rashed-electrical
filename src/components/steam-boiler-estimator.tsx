"use client";

import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";

type Tier = "tier2" | "tier1";

type SizingOption = {
  id: string;
  labelEn: string;
  labelAr: string;
  kwEn: string;
  kwAr: string;
  defaultKw: string;
  defaultVoltage: "220v" | "380v";
  voltageEn: string;
  voltageAr: string;
  protectionsEn: string;
  protectionsAr: string;
  tier2Range: [number, number];
  tier1Range: [number, number];
};

const OPTIONS: readonly SizingOption[] = [
  {
    id: "single",
    labelEn: "1 iron (sample room / atelier)",
    labelAr: "مكواة واحدة (غرفة عينات / أتيليه)",
    kwEn: "2 – 3.5 kW",
    kwAr: "2 – 3.5 كيلووات",
    defaultKw: "3.5",
    defaultVoltage: "220v",
    voltageEn: "220V 1-Phase",
    voltageAr: "220 فولت — 1 فاز",
    protectionsEn: "MCB, thermostat, pressure switch, safety valve, brass solenoid",
    protectionsAr: "قاطع MCB، ثيرموستات، مفتاح ضغط، صمام أمان، سولينويد نحاس",
    tier2Range: [6_000, 9_500],
    tier1Range: [8_500, 13_000],
  },
  {
    id: "dual",
    labelEn: "2 irons (garment line)",
    labelAr: "مكواتان (خط إنتاج ملابس)",
    kwEn: "4.5 – 6 kW",
    kwAr: "4.5 – 6 كيلووات",
    defaultKw: "6",
    defaultVoltage: "380v",
    voltageEn: "380V 3-Phase",
    voltageAr: "380 فولت — 3 فاز",
    protectionsEn: "AC-3 contactor, thermal overload, low-water cutoff, pump auto-fill, dual solenoids",
    protectionsAr: "كونتاكتور AC-3، أوفرلود حراري، حساس نقص مياه، طلمبة تغذية أوتوماتيك، صماما سولينويد",
    tier2Range: [10_000, 14_500],
    tier1Range: [13_500, 19_000],
  },
  {
    id: "medium",
    labelEn: "3–4 irons (medium line / laundry)",
    labelAr: "3–4 مكاوٍ (خط متوسط / مغسلة)",
    kwEn: "9 – 12 kW",
    kwAr: "9 – 12 كيلووات",
    defaultKw: "12",
    defaultVoltage: "380v",
    voltageEn: "380V 3-Phase (stepped stages)",
    voltageAr: "380 فولت — 3 فاز (مراحل تسخين)",
    protectionsEn: "2-stage contactors, PID temperature controller, low-water relay, phase-sequence protection",
    protectionsAr: "مرحلتا كونتاكتور، متحكم حرارة PID، ريليه منسوب مياه، جهاز تتابع وحماية فاز",
    tier2Range: [15_000, 20_000],
    tier1Range: [19_500, 27_000],
  },
  {
    id: "central",
    labelEn: "5–12+ irons (central boiler / hotel)",
    labelAr: "5–12+ مكواة (غلاية مركزية / فندق)",
    kwEn: "18 – 36 kW+",
    kwAr: "18 – 36+ كيلووات",
    defaultKw: "24",
    defaultVoltage: "380v",
    voltageEn: "380V 3-Phase (multi-stage bank)",
    voltageAr: "380 فولت — 3 فاز (بنك سخانات متعدد)",
    protectionsEn: "Stepped heater bank, MCCB + E-Stop, IP54 floor cabinet, dual pressure/thermal interlocks",
    protectionsAr: "تقسيم مراحل السخانات، MCCB وإيقاف طوارئ، لوحة IP54 أرضية، حماية مزدوجة ضغط وحرارة",
    tier2Range: [22_000, 38_000],
    tier1Range: [29_000, 50_000],
  },
  {
    id: "retrofit",
    labelEn: "Control panel retrofit only (existing boiler)",
    labelAr: "لوحة تحكم بديلة فقط (لغلاية قائمة)",
    kwEn: "Custom kW (2–36 kW+)",
    kwAr: "حسب قدرة السخانات (2–36+ كيلووات)",
    defaultKw: "",
    defaultVoltage: "380v",
    voltageEn: "220V 1-Phase or 380V 3-Phase",
    voltageAr: "220 فولت 1 فاز أو 380 فولت 3 فاز",
    protectionsEn: "Drop-in IP54 pre-wired cabinet, numbered silicone leads, As-Built schematic for fast reconnection",
    protectionsAr: "لوحة IP54 مجمّعة جاهزة للتركيب، أسلاك سيليكون مرقّمة، مخطط As-Built لسرعة التوصيل",
    tier2Range: [4_500, 12_000],
    tier1Range: [6_500, 17_000],
  },
];

function formatRange(range: [number, number], locale: Locale): string {
  const fmt = new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
    numberingSystem: "latn",
  });
  const suffix = locale === "ar" ? "ج.م" : "EGP";
  return `${fmt.format(range[0])} – ${fmt.format(range[1])} ${suffix}`;
}

export function SteamBoilerEstimator({ locale }: { locale: Locale }) {
  const [selectedId, setSelectedId] = useState<string>("dual");
  const [tier, setTier] = useState<Tier>("tier2");
  const isAr = locale === "ar";

  const selected = OPTIONS.find((o) => o.id === selectedId) ?? OPTIONS[1];
  const range = tier === "tier1" ? selected.tier1Range : selected.tier2Range;
  const priceText = formatRange(range, locale);
  const kw = isAr ? selected.kwAr : selected.kwEn;
  const voltage = isAr ? selected.voltageAr : selected.voltageEn;
  const protections = isAr ? selected.protectionsAr : selected.protectionsEn;
  const label = isAr ? selected.labelAr : selected.labelEn;
  const tierLabel =
    tier === "tier1"
      ? isAr
        ? "الفئة الأولى — ممتاز (Schneider / ABB / Omron)"
        : "Tier 1 — Premium (Schneider / ABB / Omron)"
      : isAr
        ? "الفئة الثانية — اقتصادي (LS / CHINT / Delta)"
        : "Tier 2 — Economic (LS / CHINT / Delta)";

  const waText = isAr
    ? `مرحبًا — أحتاج مقايسة لمكاوي البخار / الغلاية: ${label} (${kw}، ${voltage}) — ${tierLabel}.`
    : `Hello — I need a quote for a steam iron / boiler setup: ${label} (${kw}, ${voltage}) — ${tierLabel}.`;

  return (
    <section className="border-t border-[color:var(--color-line)] bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {isAr ? "حاسبة التجهيز السريع" : "Quick sizing estimator"}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
            {isAr
              ? "حدّد عدد المكاوي واحصل على التوصية الفنية الفورية"
              : "Select your iron count for an instant boiler & panel recommendation"}
          </h2>
          <p className="mt-2 text-sm text-white/75">
            {isAr
              ? "اختر حجم الخط وفئة المكونات لمعرفة القدرة المناسبة وجهد التشغيل والنطاق السعري الاسترشادي قبل إرسال المقايسة."
              : "Pick your pressing station count and component tier to see the recommended heater kW, supply voltage, and indicative EGP band."}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-white/70 uppercase">
                {isAr ? "1. عدد المكاوي / نوع الطلب" : "1. Pressing load / scope"}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {OPTIONS.map((opt) => {
                  const active = opt.id === selected.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedId(opt.id)}
                      className={`cursor-pointer border p-3.5 text-start text-sm font-medium transition ${
                        active
                          ? "border-orange bg-orange/15 text-white"
                          : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {isAr ? opt.labelAr : opt.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-white/70 uppercase">
                {isAr ? "2. فئة المكونات" : "2. Component tier"}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setTier("tier2")}
                  className={`cursor-pointer border p-3.5 text-start text-sm font-medium transition ${
                    tier === "tier2"
                      ? "border-orange bg-orange/15 text-white"
                      : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {isAr
                    ? "الفئة الثانية — اقتصادي (LS / CHINT / Delta)"
                    : "Tier 2 — Economic (LS / CHINT / Delta)"}
                </button>
                <button
                  type="button"
                  onClick={() => setTier("tier1")}
                  className={`cursor-pointer border p-3.5 text-start text-sm font-medium transition ${
                    tier === "tier1"
                      ? "border-orange bg-orange/15 text-white"
                      : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/35 hover:text-white"
                  }`}
                >
                  {isAr
                    ? "الفئة الأولى — ممتاز (Schneider / ABB / Omron)"
                    : "Tier 1 — Premium (Schneider / ABB / Omron)"}
                </button>
              </div>
            </div>
          </div>

          <div className="border border-white/15 bg-white/[0.04] p-6 sm:p-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {isAr ? "التوصية الهندسية" : "Recommended specification"}
            </p>

            <dl className="mt-4 space-y-3.5 border-t border-white/15 pt-4 text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/65">
                  {isAr ? "القدرة الموصى بها" : "Recommended kW"}
                </dt>
                <dd className="font-semibold text-white">{kw}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/65">
                  {isAr ? "مصدر التغذية" : "Supply voltage"}
                </dt>
                <dd className="font-semibold text-white">{voltage}</dd>
              </div>
              <div className="border-b border-white/10 pb-3">
                <dt className="text-white/65">
                  {isAr ? "الحمايات والتحكم المضمنة" : "Included protection & control"}
                </dt>
                <dd className="mt-1 text-white/90 leading-relaxed">
                  {protections}
                </dd>
              </div>
              <div>
                <dt className="text-white/65">
                  {isAr ? "النطاق السعري الاسترشادي" : "Indicative price range"}
                </dt>
                <dd
                  className="mt-1 text-xl font-bold tabular-nums text-orange"
                  dir="ltr"
                >
                  {priceText}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={whatsappUrl(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary flex-1 text-center"
              >
                {isAr ? "أرسل التوصية على واتساب" : "Send spec on WhatsApp"}
              </a>
              <Link
                href={`/${locale}/quote/?panel=steam-iron${selected.defaultKw ? `&power=${selected.defaultKw}` : ""}&unit=kw&tier=${tier}&voltage=${selected.defaultVoltage}`}
                className="btn btn-ghost flex-1 text-center"
              >
                {isAr ? "نموذج المقايسة" : "Quote form"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
