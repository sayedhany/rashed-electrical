import { useMemo, useState, type FormEvent } from "react";
import { Calculator, Plus, Search, Trash2, X } from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import {
  calcCopperWeightKg,
  calcMargin,
  formatEgp,
  genId,
  nextCode,
  todayIso,
} from "@/lib/format";
import { amountToArabicTafqeet } from "@/lib/tafqeet";
import {
  PANEL_TYPES,
  type BomLineItem,
  type ComponentItem,
  type CopperSpec,
  type Inquiry,
  type Quotation,
} from "@/types/domain";

interface Props {
  open: boolean;
  inquiry: Inquiry;
  baseQuotation?: Quotation | null;
  onClose: () => void;
  onSaved?: (q: Quotation) => void;
}

export function BomBuilderModal({
  open,
  inquiry,
  baseQuotation,
  onClose,
  onSaved,
}: Props) {
  const { components, quotations, addQuotation, updateQuotation, moveInquiryStage } =
    useAppData();

  const existingSameInquiry = quotations.filter((q) => q.inquiry_id === inquiry.id);

  const [quoteNumber, setQuoteNumber] = useState(() =>
    baseQuotation
      ? baseQuotation.quote_number
      : nextCode("SH-QT", quotations.map((q) => q.quote_number)),
  );
  const [revision, setRevision] = useState(() => {
    if (!baseQuotation) return "R0";
    const m = baseQuotation.revision.match(/\d+/);
    return `R${m ? Number(m[0]) + 1 : 1}`;
  });
  const [title, setTitle] = useState(
    baseQuotation?.title ||
      `${PANEL_TYPES[inquiry.panel_type]} ${inquiry.power_rating}`.trim(),
  );
  const [bom, setBom] = useState<BomLineItem[]>(baseQuotation?.bom_items ?? []);

  // Copper calculator
  const [useCopper, setUseCopper] = useState(Boolean(baseQuotation?.copper_spec));
  const [cuW, setCuW] = useState(String(baseQuotation?.copper_spec?.width_mm ?? 20));
  const [cuT, setCuT] = useState(String(baseQuotation?.copper_spec?.thickness_mm ?? 5));
  const [cuL, setCuL] = useState(String(baseQuotation?.copper_spec?.length_m ?? 1));
  const [cuQty, setCuQty] = useState(String(baseQuotation?.copper_spec?.qty ?? 4));
  const [cuScrap, setCuScrap] = useState(
    String(baseQuotation?.copper_spec?.scrap_pct ?? 8),
  );
  const [cuRate, setCuRate] = useState(
    String(baseQuotation?.copper_spec?.rate_per_kg ?? 700),
  );

  // Overheads & pricing
  const [enclosureCost, setEnclosureCost] = useState(
    String(baseQuotation?.enclosure_cost_egp ?? 0),
  );
  const [consumablesPct, setConsumablesPct] = useState(
    String(baseQuotation?.consumables_pct ?? 6),
  );
  const [laborCost, setLaborCost] = useState(
    String(baseQuotation?.labor_cost_egp ?? 3500),
  );
  const [targetMarginPct, setTargetMarginPct] = useState("20");
  const [manualSellPrice, setManualSellPrice] = useState("");
  const [tierAltPrice, setTierAltPrice] = useState("");
  const [vatIncluded, setVatIncluded] = useState(Boolean(baseQuotation?.vat_included));
  const [validDays, setValidDays] = useState(String(baseQuotation?.valid_days ?? 7));
  const [notes, setNotes] = useState(baseQuotation?.notes ?? "");

  // Component search picker
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");

  // Custom line
  const [customName, setCustomName] = useState("");
  const [customQty, setCustomQty] = useState("1");
  const [customCost, setCustomCost] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(components.map((c) => c.category).filter(Boolean))),
    [components],
  );

  const filteredComponents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return components
      .filter((c) => {
        if (catFilter !== "all" && c.category !== catFilter) return false;
        if (tierFilter !== "all" && !c.tier.includes(tierFilter)) return false;
        if (!q) return true;
        return (
          c.name_ar.toLowerCase().includes(q) ||
          c.name_en.toLowerCase().includes(q) ||
          c.brand_series.toLowerCase().includes(q) ||
          c.rating_spec.toLowerCase().includes(q)
        );
      })
      .slice(0, 60);
  }, [components, search, catFilter, tierFilter]);

  if (!open) return null;

  const materialsCost = bom.reduce(
    (s, line) => s + Number(line.qty || 0) * Number(line.unit_cost_egp || 0),
    0,
  );
  const copperWeightKg = useCopper
    ? calcCopperWeightKg(
        Number(cuW),
        Number(cuT),
        Number(cuL),
        Number(cuQty),
        Number(cuScrap),
      )
    : 0;
  const copperCost = useCopper ? Math.round(copperWeightKg * Number(cuRate || 0)) : 0;
  const encCost = Number(enclosureCost || 0);
  const consumablesBase = materialsCost + copperCost + encCost;
  const consumablesCost =
    consumablesBase > 0
      ? Math.max(
          bom.length > 0 ? 300 : 0,
          Math.round(consumablesBase * (Number(consumablesPct || 0) / 100)),
        )
      : 0;
  const labCost = Number(laborCost || 0);
  const totalInternalCost = materialsCost + copperCost + encCost + consumablesCost + labCost;

  const marginRatio = Math.min(0.65, Math.max(0, Number(targetMarginPct || 0) / 100));
  const suggestedExVat =
    totalInternalCost > 0
      ? Math.round(totalInternalCost / (1 - marginRatio) / 50) * 50
      : 0;

  const sellExVat = manualSellPrice ? Number(manualSellPrice) : suggestedExVat;
  const sellFinal = vatIncluded ? Math.round(sellExVat * 1.14) : sellExVat;
  const margin = calcMargin(sellExVat, totalInternalCost);

  function addCatalogItem(comp: ComponentItem) {
    setBom((prev) => {
      const existing = prev.find((i) => i.component_id === comp.id);
      if (existing) {
        return prev.map((i) =>
          i.component_id === comp.id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [
        ...prev,
        {
          id: genId(),
          component_id: comp.id,
          name: comp.name_ar || comp.name_en,
          brand_series: comp.brand_series,
          spec: comp.rating_spec,
          unit: comp.unit || "قطعة",
          qty: 1,
          unit_cost_egp: comp.typical_price_egp,
        },
      ];
    });
  }

  function addCustomItem() {
    if (!customName.trim()) return;
    setBom((prev) => [
      ...prev,
      {
        id: genId(),
        component_id: null,
        name: customName.trim(),
        brand_series: "مخصص",
        spec: "",
        unit: "قطعة",
        qty: Math.max(1, Number(customQty || 1)),
        unit_cost_egp: Number(customCost || 0),
      },
    ]);
    setCustomName("");
    setCustomQty("1");
    setCustomCost("");
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    for (const prev of existingSameInquiry) {
      if (
        prev.quote_number === quoteNumber.trim() &&
        prev.status !== "superseded" &&
        prev.status !== "accepted"
      ) {
        await updateQuotation(prev.id, { status: "superseded" });
      }
    }

    const copperSpec: CopperSpec | null = useCopper
      ? {
          width_mm: Number(cuW),
          thickness_mm: Number(cuT),
          length_m: Number(cuL),
          qty: Number(cuQty),
          scrap_pct: Number(cuScrap),
          rate_per_kg: Number(cuRate),
          weight_kg: copperWeightKg,
          total_cost_egp: copperCost,
        }
      : null;

    const alt = tierAltPrice ? Number(tierAltPrice) : null;
    const isTier1Pref = inquiry.tier_preference === "tier1";

    const saved = await addQuotation({
      inquiry_id: inquiry.id,
      quote_number: quoteNumber.trim(),
      revision: revision.trim() || "R0",
      title: title.trim() || inquiry.customer_name,
      tier1_price_egp: isTier1Pref ? sellExVat : alt,
      tier2_price_egp: isTier1Pref ? alt : sellExVat,
      selected_price_egp: sellFinal,
      estimated_cost_egp: totalInternalCost,
      vat_included: vatIncluded,
      sent_at: todayIso(),
      valid_days: Number(validDays) || 7,
      status: "draft",
      pdf_url: `${quoteNumber.trim()}-${revision.trim() || "R0"}.pdf`,
      notes: notes.trim(),
      bom_items: bom,
      copper_spec: copperSpec,
      enclosure_cost_egp: encCost,
      consumables_pct: Number(consumablesPct || 6),
      labor_cost_egp: labCost,
    });

    if (inquiry.stage === "new") {
      await moveInquiryStage(inquiry.id, "quoting");
    }
    onSaved?.(saved);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F233C]/70 p-2 sm:p-4">
      <form
        onSubmit={handleSave}
        className="flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0F233C] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-[#F26522]" />
            <div>
              <h2 className="text-base font-bold">
                بناء مقايسة BOM وتسعير — {inquiry.customer_name}
              </h2>
              <p className="text-[11px] text-white/70">
                اختر المكونات من كتالوج SH ({components.length} صنف) + حاسبة النحاس + هامش الربح والتفقيط
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 lg:grid-cols-12">
          {/* Right Column: Catalog Picker */}
          <div className="flex flex-col space-y-2.5 rounded-2xl border border-slate-200 bg-[#F4F6F9] p-3 lg:col-span-5">
            <div className="text-xs font-bold text-[#0F233C]">
              اختيار من كتالوج المكونات ({components.length})
            </div>
            <div className="relative">
              <Search className="absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث: MCB, MCCB, Schneider, CHINT, VFD..."
                className="w-full rounded-xl border border-slate-300 bg-white py-1.5 pr-8 pl-3 text-xs outline-none focus:border-[#F26522]"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px]"
              >
                <option value="all">كل الفئات</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px]"
              >
                <option value="all">كل الفئات السعرية</option>
                <option value="Tier 1">Tier 1 (ممتازة)</option>
                <option value="Tier 2">Tier 2 (اقتصادية)</option>
                <option value="مشترك">مشترك</option>
              </select>
            </div>

            <div className="max-h-[360px] space-y-1.5 overflow-y-auto pl-1">
              {filteredComponents.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => addCatalogItem(c)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 text-right transition hover:border-[#F26522] cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[#0F233C]">
                      {c.name_ar}
                    </div>
                    <div className="truncate text-[10px] text-[#5A6B7D]">
                      {c.brand_series} • {c.rating_spec}
                    </div>
                    <div className="text-[10px] text-emerald-700">
                      متاح بالمخزن: <strong className="ltr-num">{c.stock_qty}</strong> {c.unit}
                    </div>
                  </div>
                  <div className="shrink-0 text-left">
                    <div className="ltr-num text-xs font-bold text-[#F26522]">
                      {formatEgp(c.typical_price_egp)}
                    </div>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#0F233C]">
                      <Plus className="h-3 w-3" /> إضافة
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Custom item */}
            <div className="border-t border-slate-300 pt-2.5 space-y-1.5">
              <div className="text-[11px] font-bold text-[#0F233C]">+ بند يدوي مخصص</div>
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="اسم الصنف (مثال: ريموت تشغيل / PLC خاص)"
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <div className="flex gap-1.5">
                <input
                  type="number"
                  min="1"
                  dir="ltr"
                  value={customQty}
                  onChange={(e) => setCustomQty(e.target.value)}
                  placeholder="الكمية"
                  className="w-1/3 rounded-lg border border-slate-300 bg-white px-2 py-1 text-left text-xs ltr-num"
                />
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={customCost}
                  onChange={(e) => setCustomCost(e.target.value)}
                  placeholder="سعر الوحدة"
                  className="w-1/3 rounded-lg border border-slate-300 bg-white px-2 py-1 text-left text-xs ltr-num"
                />
                <button
                  type="button"
                  onClick={addCustomItem}
                  className="w-1/3 rounded-lg bg-[#0F233C] text-xs font-bold text-white cursor-pointer"
                >
                  إضافة
                </button>
              </div>
            </div>
          </div>

          {/* Left Column: Quote Details, Selected BOM, Copper & Totals */}
          <div className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-semibold">عنوان العرض</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">رقم العرض</label>
                <input
                  required
                  dir="ltr"
                  value={quoteNumber}
                  onChange={(e) => setQuoteNumber(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">الإصدار</label>
                <input
                  required
                  dir="ltr"
                  value={revision}
                  onChange={(e) => setRevision(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
            </div>

            {/* Selected BOM table */}
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between bg-[#0F233C] px-3 py-2 text-xs font-bold text-white">
                <span>بنود المقايسة المختارة ({bom.length})</span>
                <span className="ltr-num">{formatEgp(materialsCost)}</span>
              </div>
              {bom.length === 0 ? (
                <p className="p-4 text-center text-xs text-[#5A6B7D]">
                  اضغط على أي مكون من الكتالوج على اليمين لإضافته هنا.
                </p>
              ) : (
                <div className="max-h-[200px] overflow-y-auto">
                  <table className="w-full text-right text-xs">
                    <tbody className="divide-y divide-slate-100">
                      {bom.map((line) => (
                        <tr key={line.id}>
                          <td className="px-2.5 py-2">
                            <div className="font-bold text-[#0F233C]">{line.name}</div>
                            <div className="text-[10px] text-[#5A6B7D]">{line.brand_series}</div>
                          </td>
                          <td className="w-20 px-1 py-2">
                            <input
                              type="number"
                              min="0.1"
                              step="any"
                              dir="ltr"
                              value={line.qty}
                              onChange={(e) =>
                                setBom((prev) =>
                                  prev.map((i) =>
                                    i.id === line.id
                                      ? { ...i, qty: Number(e.target.value || 0) }
                                      : i,
                                  ),
                                )
                              }
                              className="w-full rounded border border-slate-300 px-1.5 py-1 text-left text-xs ltr-num"
                            />
                          </td>
                          <td className="w-24 px-1 py-2">
                            <input
                              type="number"
                              min="0"
                              dir="ltr"
                              value={line.unit_cost_egp}
                              onChange={(e) =>
                                setBom((prev) =>
                                  prev.map((i) =>
                                    i.id === line.id
                                      ? { ...i, unit_cost_egp: Number(e.target.value || 0) }
                                      : i,
                                  ),
                                )
                              }
                              className="w-full rounded border border-slate-300 px-1.5 py-1 text-left text-xs ltr-num"
                            />
                          </td>
                          <td className="w-24 px-2 py-2 ltr-num font-bold text-[#0F233C]">
                            {formatEgp(line.qty * line.unit_cost_egp)}
                          </td>
                          <td className="w-8 px-1 py-2">
                            <button
                              type="button"
                              onClick={() => setBom((prev) => prev.filter((i) => i.id !== line.id))}
                              className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Copper Busbar Calculator */}
            <div className="rounded-xl border border-slate-200 p-3 space-y-2">
              <label className="flex items-center justify-between text-xs font-bold text-[#0F233C] cursor-pointer">
                <span className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={useCopper}
                    onChange={(e) => setUseCopper(e.target.checked)}
                    className="accent-[#F26522]"
                  />
                  حاسبة بارات النحاس C110 (W × T × L × 0.00896)
                </span>
                {useCopper && (
                  <span className="ltr-num text-[#F26522]">
                    {copperWeightKg.toFixed(2)} كجم = {formatEgp(copperCost)}
                  </span>
                )}
              </label>
              {useCopper && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {[
                    { label: "العرض مم", val: cuW, set: setCuW },
                    { label: "السمك مم", val: cuT, set: setCuT },
                    { label: "الطول م", val: cuL, set: setCuL },
                    { label: "العدد", val: cuQty, set: setCuQty },
                    { label: "هالك %", val: cuScrap, set: setCuScrap },
                    { label: "ج/كجم", val: cuRate, set: setCuRate },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block text-[10px] text-[#5A6B7D]">{f.label}</label>
                      <input
                        type="number"
                        step="any"
                        min="0"
                        dir="ltr"
                        value={f.val}
                        onChange={(e) => f.set(e.target.value)}
                        className="w-full rounded border border-slate-300 px-2 py-1 text-left text-xs ltr-num"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Costs & Margin */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-[11px] font-semibold">الصاج والدهان</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={enclosureCost}
                  onChange={(e) => setEnclosureCost(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">مستهلكات %</label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  dir="ltr"
                  value={consumablesPct}
                  onChange={(e) => setConsumablesPct(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">مصنعية وتقفيل</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={laborCost}
                  onChange={(e) => setLaborCost(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">هامش مستهدف %</label>
                <input
                  type="number"
                  min="0"
                  max="60"
                  dir="ltr"
                  value={targetMarginPct}
                  onChange={(e) => setTargetMarginPct(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold">
                  سعر بيع يدوي قبل الضريبة (اختياري)
                </label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={manualSellPrice}
                  onChange={(e) => setManualSellPrice(e.target.value)}
                  placeholder={`مقترح: ${suggestedExVat}`}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">
                  سعر الفئة البديلة للمقارنة
                </label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={tierAltPrice}
                  onChange={(e) => setTierAltPrice(e.target.value)}
                  placeholder="اختياري"
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold">صلاحية العرض (يوم)</label>
                <input
                  type="number"
                  min="1"
                  dir="ltr"
                  value={validDays}
                  onChange={(e) => setValidDays(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
                />
              </div>
            </div>

            {/* Summary Card */}
            <div className="rounded-2xl bg-[#0F233C] p-4 text-white space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs text-white/80 sm:grid-cols-4">
                <div>مكونات: <strong className="ltr-num text-white">{formatEgp(materialsCost)}</strong></div>
                <div>نحاس: <strong className="ltr-num text-white">{formatEgp(copperCost)}</strong></div>
                <div>مستهلكات: <strong className="ltr-num text-white">{formatEgp(consumablesCost)}</strong></div>
                <div>إجمالي التكلفة: <strong className="ltr-num text-[#F26522]">{formatEgp(totalInternalCost)}</strong></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-2">
                <div>
                  <div className="text-[11px] text-white/70">
                    سعر البيع {vatIncluded ? "(شامل 14% ضريبة)" : "(قبل الضريبة)"}
                  </div>
                  <div className="ltr-num text-2xl font-bold text-white">
                    {formatEgp(sellFinal)}
                  </div>
                </div>
                <div className="text-left">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${margin.className}`}>
                    {margin.label} • <span className="ltr-num">{margin.pct.toFixed(1)}%</span>
                  </span>
                  <div className="mt-1 text-xs text-white/80">
                    صافي الربح: <strong className="ltr-num text-emerald-300">{formatEgp(margin.profit)}</strong>
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-1.5 text-[11px] text-amber-200">
                {amountToArabicTafqeet(sellFinal)}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F233C]">
                <input
                  type="checkbox"
                  checked={vatIncluded}
                  onChange={(e) => setVatIncluded(e.target.checked)}
                  className="accent-[#F26522]"
                />
                تطبيق ضريبة القيمة المضافة 14% على السعر المعتمد
              </label>
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ملاحظات العرض (اختياري)..."
                className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="rounded-xl bg-[#F26522] px-5 py-2 text-xs font-bold text-white hover:bg-[#D95516] cursor-pointer"
          >
            حفظ المقايسة وعرض السعر
          </button>
        </div>
      </form>
    </div>
  );
}
