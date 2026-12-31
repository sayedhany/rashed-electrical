import { useMemo, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  CheckCircle2,
  MessageCircle,
  Package,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import {
  buildWhatsAppUrl,
  formatDateAr,
  formatEgp,
  genId,
  purchaseOrderWhatsAppMsg,
  todayIso,
} from "@/lib/format";
import {
  MOVEMENT_TYPE_META,
  PO_STATUS_META,
  type ComponentItem,
  type PurchaseOrderItem,
  type StockMovementType,
} from "@/types/domain";

export function InventoryPage() {
  const {
    components,
    suppliers,
    workOrders,
    purchaseOrders,
    stockMovements,
    addComponent,
    updateComponent,
    adjustComponentStock,
    addPurchaseOrder,
    receivePurchaseOrder,
    markPoPayment,
    deletePurchaseOrder,
  } = useAppData();

  const [tab, setTab] = useState<"stock" | "pos" | "movements">("stock");
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [lowOnly, setLowOnly] = useState(false);

  // Adjust stock modal
  const [adjustTarget, setAdjustTarget] = useState<{
    comp: ComponentItem;
    type: StockMovementType;
  } | null>(null);
  const [adjQty, setAdjQty] = useState("1");
  const [adjCost, setAdjCost] = useState("");
  const [adjNote, setAdjNote] = useState("");

  // Add component modal
  const [addCompOpen, setAddCompOpen] = useState(false);
  const [cNameAr, setCNameAr] = useState("");
  const [cBrand, setCBrand] = useState("");
  const [cSpec, setCSpec] = useState("");
  const [cCat, setCCat] = useState("مكونات عامة");
  const [cTier, setCTier] = useState("Tier 2 (اقتصادية)");
  const [cPrice, setCPrice] = useState("");
  const [cMin, setCMin] = useState("5");

  // New PO modal
  const [poOpen, setPoOpen] = useState(false);
  const [poSupplierId, setPoSupplierId] = useState("");
  const [poWoId, setPoWoId] = useState("");
  const [poExpected, setPoExpected] = useState("");
  const [poNotes, setPoNotes] = useState("");
  const [poItems, setPoItems] = useState<PurchaseOrderItem[]>([]);
  const [poPickCompId, setPoPickCompId] = useState("");
  const [poPickQty, setPoPickQty] = useState("1");

  const categories = useMemo(
    () => Array.from(new Set(components.map((c) => c.category).filter(Boolean))),
    [components],
  );

  const lowStockItems = useMemo(
    () => components.filter((c) => c.min_stock_qty > 0 && c.stock_qty <= c.min_stock_qty),
    [components],
  );

  const inventoryValue = useMemo(
    () =>
      components.reduce(
        (s, c) => s + Number(c.stock_qty || 0) * Number(c.typical_price_egp || 0),
        0,
      ),
    [components],
  );

  const openPos = purchaseOrders.filter(
    (p) => p.status !== "received" && p.status !== "cancelled",
  );

  const filteredComponents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return components.filter((c) => {
      if (lowOnly && !(c.min_stock_qty > 0 && c.stock_qty <= c.min_stock_qty)) {
        return false;
      }
      if (catFilter !== "all" && c.category !== catFilter) return false;
      if (tierFilter !== "all" && !c.tier.includes(tierFilter)) return false;
      if (!q) return true;
      return (
        c.name_ar.toLowerCase().includes(q) ||
        c.name_en.toLowerCase().includes(q) ||
        c.brand_series.toLowerCase().includes(q) ||
        c.rating_spec.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [components, search, catFilter, tierFilter, lowOnly]);

  async function handleAdjustSubmit(e: FormEvent) {
    e.preventDefault();
    if (!adjustTarget || Number(adjQty) <= 0) return;
    await adjustComponentStock(
      adjustTarget.comp.id,
      adjustTarget.type,
      Number(adjQty),
      Number(adjCost || adjustTarget.comp.typical_price_egp),
      adjNote.trim() ||
        (adjustTarget.type === "in" ? "توريد للمخزن" : "صرف من المخزن"),
    );
    setAdjustTarget(null);
    setAdjQty("1");
    setAdjCost("");
    setAdjNote("");
  }

  async function handleAddComponent(e: FormEvent) {
    e.preventDefault();
    if (!cNameAr.trim()) return;
    const price = Number(cPrice || 0);
    await addComponent({
      category: cCat,
      name_ar: cNameAr.trim(),
      name_en: cNameAr.trim(),
      rating_spec: cSpec.trim(),
      tier: cTier,
      brand_series: cBrand.trim(),
      unit: "قطعة",
      price_min_egp: price,
      price_max_egp: price,
      typical_price_egp: price,
      stock_qty: 0,
      min_stock_qty: Number(cMin || 0),
      location_bin: "",
      used_for_panels: "All Products",
      notes: "",
    });
    setCNameAr("");
    setCBrand("");
    setCSpec("");
    setCPrice("");
    setAddCompOpen(false);
  }

  function addPoItem() {
    const comp = components.find((c) => c.id === poPickCompId);
    if (!comp) return;
    setPoItems((prev) => [
      ...prev,
      {
        id: genId(),
        component_id: comp.id,
        name: `${comp.name_ar} (${comp.brand_series})`,
        unit: comp.unit || "قطعة",
        qty: Math.max(1, Number(poPickQty || 1)),
        unit_price_egp: comp.typical_price_egp,
      },
    ]);
    setPoPickCompId("");
    setPoPickQty("1");
  }

  async function handleCreatePo(e: FormEvent) {
    e.preventDefault();
    const supplier = suppliers.find((s) => s.id === poSupplierId);
    if (!supplier || poItems.length === 0) return;
    const total = poItems.reduce((s, i) => s + i.qty * i.unit_price_egp, 0);
    await addPurchaseOrder({
      supplier_id: supplier.id,
      supplier_name: supplier.name,
      supplier_phone: supplier.phone_whatsapp,
      work_order_id: poWoId || null,
      status: "sent",
      items: poItems,
      total_egp: total,
      paid_egp: 0,
      expected_date: poExpected || todayIso(),
      received_at: null,
      notes: poNotes.trim(),
    });
    setPoItems([]);
    setPoSupplierId("");
    setPoWoId("");
    setPoNotes("");
    setPoOpen(false);
    setTab("pos");
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">المخزن والمشتريات</h1>
          <p className="text-sm text-[#5A6B7D]">
            إدارة أرصدة كتالوج SH ({components.length} مكون)، نواقص الورشة، وأوامر الشراء للموردين.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setAddCompOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0F233C] hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            مكون جديد
          </button>
          <button
            type="button"
            onClick={() => setPoOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-4 py-2 text-xs font-bold text-white hover:bg-[#D95516] cursor-pointer"
          >
            <ShoppingCart className="h-4 w-4" />
            أمر شراء جديد (PO)
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>أصناف الكتالوج</span>
            <Package className="h-4 w-4 text-[#0F233C]" />
          </div>
          <div className="mt-1 ltr-num text-2xl font-bold text-[#0F233C]">
            {components.length}
          </div>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
          <div className="flex items-center justify-between text-xs text-rose-800">
            <span>نواقص تحت الحد الأدنى</span>
            <AlertTriangle className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-1 ltr-num text-2xl font-bold text-rose-900">
            {lowStockItems.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-[#5A6B7D]">قيمة المخزون الحالي</div>
          <div className="mt-1 ltr-num text-xl font-bold text-[#0F233C]">
            {formatEgp(inventoryValue)}
          </div>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
          <div className="text-xs text-indigo-800">أوامر شراء مفتوحة</div>
          <div className="mt-1 ltr-num text-2xl font-bold text-indigo-900">
            {openPos.length}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {[
            { id: "stock", label: `المخزن والكتالوج (${components.length})` },
            { id: "pos", label: `أوامر الشراء (${purchaseOrders.length})` },
            { id: "movements", label: `حركة المخزن (${stockMovements.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                tab === t.id ? "bg-[#0F233C] text-white" : "text-[#5A6B7D] hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Components & Stock */}
      {tab === "stock" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث بالاسم، الماركة (Schneider, ABB, CHINT, LS)، المواصفة..."
                className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] py-2 pr-9 pl-3 text-xs outline-none focus:border-[#F26522] focus:bg-white"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="all">كل التصنيفات</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold"
            >
              <option value="all">كل الفئات</option>
              <option value="Tier 1">Tier 1 (ممتازة)</option>
              <option value="Tier 2">Tier 2 (اقتصادية)</option>
              <option value="مشترك">مشترك</option>
            </select>
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-rose-700 cursor-pointer">
              <input
                type="checkbox"
                checked={lowOnly}
                onChange={(e) => setLowOnly(e.target.checked)}
                className="accent-rose-600"
              />
              النواقص فقط
            </label>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[840px] text-right text-xs">
              <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
                <tr>
                  <th className="px-4 py-3 font-bold">الصنف / المواصفة</th>
                  <th className="px-4 py-3 font-bold">الماركة / الفئة</th>
                  <th className="px-4 py-3 font-bold">السعر المرجعي</th>
                  <th className="px-4 py-3 font-bold">الرصيد</th>
                  <th className="px-4 py-3 font-bold">الحد الأدنى</th>
                  <th className="px-4 py-3 font-bold">حركة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredComponents.map((c) => {
                  const isLow = c.min_stock_qty > 0 && c.stock_qty <= c.min_stock_qty;
                  return (
                    <tr key={c.id} className={isLow ? "bg-rose-50/40" : "hover:bg-slate-50"}>
                      <td className="px-4 py-2.5">
                        <div className="font-bold text-[#0F233C]">{c.name_ar}</div>
                        <div className="text-[11px] text-[#5A6B7D]">
                          {c.rating_spec} • {c.category}
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="font-semibold text-slate-800">{c.brand_series}</div>
                        <div className="text-[10px] text-[#5A6B7D]">{c.tier}</div>
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="ltr-num font-bold text-[#0F233C]">
                          {formatEgp(c.typical_price_egp)}
                        </div>
                        <div className="ltr-num text-[10px] text-[#5A6B7D]">
                          {Math.round(c.price_min_egp)}–{Math.round(c.price_max_egp)}
                        </div>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 ltr-num font-bold ${
                            isLow
                              ? "bg-rose-100 text-rose-800"
                              : c.stock_qty > 0
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {c.stock_qty} {c.unit}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 w-24">
                        <input
                          type="number"
                          min="0"
                          dir="ltr"
                          value={c.min_stock_qty}
                          onChange={(e) =>
                            void updateComponent(c.id, {
                              min_stock_qty: Number(e.target.value || 0),
                            })
                          }
                          className="w-16 rounded border border-slate-200 px-2 py-1 text-left text-xs ltr-num"
                        />
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setAdjustTarget({ comp: c, type: "in" });
                              setAdjCost(String(c.typical_price_egp));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[10px] font-bold text-emerald-800 cursor-pointer"
                          >
                            <ArrowDownCircle className="h-3.5 w-3.5" /> توريد
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setAdjustTarget({ comp: c, type: "out" });
                              setAdjCost(String(c.typical_price_egp));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200 px-2 py-1 text-[10px] font-bold text-amber-900 cursor-pointer"
                          >
                            <ArrowUpCircle className="h-3.5 w-3.5" /> صرف
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Purchase Orders */}
      {tab === "pos" && (
        <div className="space-y-3">
          {purchaseOrders.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-[#5A6B7D]">
              لا توجد أوامر شراء مسجلة حالياً. اضغط «أمر شراء جديد (PO)» لإنشاء طلب توريد للمورد.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {purchaseOrders.map((po) => {
                const st = PO_STATUS_META[po.status];
                const wo = workOrders.find((w) => w.id === po.work_order_id);
                const rem = Math.max(0, Number(po.total_egp || 0) - Number(po.paid_egp || 0));
                const waUrl = buildWhatsAppUrl(
                  po.supplier_phone,
                  purchaseOrderWhatsAppMsg(po),
                );
                return (
                  <div
                    key={po.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="ltr-num rounded bg-[#0F233C] px-2 py-0.5 text-[11px] font-bold text-white">
                            {po.po_number}
                          </span>
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${st.className}`}>
                            {st.label}
                          </span>
                        </div>
                        <div className="mt-1 text-sm font-bold text-[#0F233C]">
                          {po.supplier_name}
                        </div>
                        {wo && (
                          <div className="text-[11px] text-[#5A6B7D]">
                            مرتبط بأمر شغل: <strong className="ltr-num">{wo.wo_number}</strong>
                          </div>
                        )}
                      </div>
                      <div className="text-left">
                        <div className="ltr-num text-base font-bold text-[#0F233C]">
                          {formatEgp(po.total_egp)}
                        </div>
                        <div className="ltr-num text-[11px] text-[#F26522]">
                          متبقي: {formatEgp(rem)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 rounded-xl bg-slate-50 p-2.5 text-xs">
                      {(po.items ?? []).map((item) => (
                        <div key={item.id} className="flex justify-between gap-2">
                          <span className="truncate">{item.name}</span>
                          <span className="shrink-0 ltr-num font-semibold">
                            {item.qty} × {formatEgp(item.unit_price_egp)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {po.status !== "received" && (
                          <button
                            type="button"
                            onClick={() => void receivePurchaseOrder(po.id, true)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            تأكيد الاستلام وتحديث المخزن
                          </button>
                        )}
                        {rem > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              const val = prompt("المبلغ المدفوع للمورد (ج.م):", String(rem));
                              if (val && Number(val) > 0) void markPoPayment(po.id, Number(val));
                            }}
                            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-[11px] font-semibold text-[#0F233C] cursor-pointer"
                          >
                            سداد دفعة
                          </button>
                        )}
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> واتس
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm("حذف أمر الشراء؟")) void deletePurchaseOrder(po.id);
                        }}
                        className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Stock Movements */}
      {tab === "movements" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">التاريخ</th>
                <th className="px-4 py-3 font-bold">الصنف</th>
                <th className="px-4 py-3 font-bold">نوع الحركة</th>
                <th className="px-4 py-3 font-bold">الكمية</th>
                <th className="px-4 py-3 font-bold">ملاحظات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stockMovements.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#5A6B7D]">
                    لا توجد حركات مخزن مسجلة بعد.
                  </td>
                </tr>
              ) : (
                stockMovements.map((m) => {
                  const comp = components.find((c) => c.id === m.component_id);
                  const meta = MOVEMENT_TYPE_META[m.movement_type];
                  return (
                    <tr key={m.id}>
                      <td className="px-4 py-2.5 text-slate-600">{formatDateAr(m.created_at)}</td>
                      <td className="px-4 py-2.5 font-bold text-[#0F233C]">
                        {comp?.name_ar ?? "مكون"}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.className}`}>
                          {meta.label}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 ltr-num font-bold">{m.qty}</td>
                      <td className="px-4 py-2.5 text-slate-700">{m.notes}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Adjust Stock Modal */}
      {adjustTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">
                {adjustTarget.type === "in" ? "توريد للمخزن" : "صرف من المخزن"}
              </h2>
              <button
                type="button"
                onClick={() => setAdjustTarget(null)}
                className="rounded-lg p-1 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAdjustSubmit} className="space-y-3 p-5">
              <div className="text-sm font-bold text-[#0F233C]">
                {adjustTarget.comp.name_ar} ({adjustTarget.comp.brand_series})
              </div>
              <div className="text-xs text-[#5A6B7D]">
                الرصيد الحالي: <strong className="ltr-num">{adjustTarget.comp.stock_qty}</strong> {adjustTarget.comp.unit}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  type="number"
                  min="0.1"
                  step="any"
                  dir="ltr"
                  value={adjQty}
                  onChange={(e) => setAdjQty(e.target.value)}
                  placeholder="الكمية"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-left text-sm ltr-num"
                />
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={adjCost}
                  onChange={(e) => setAdjCost(e.target.value)}
                  placeholder="سعر الوحدة ج.م"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-left text-sm ltr-num"
                />
              </div>
              <input
                value={adjNote}
                onChange={(e) => setAdjNote(e.target.value)}
                placeholder="ملاحظة (مثال: فاتورة مورد / صرف يدوي)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAdjustTarget(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className={`rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer ${
                    adjustTarget.type === "in" ? "bg-emerald-600" : "bg-[#F26522]"
                  }`}
                >
                  تأكيد
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Component Modal */}
      {addCompOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">إضافة مكون جديد للكتالوج</h2>
              <button type="button" onClick={() => setAddCompOpen(false)} className="rounded-lg p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddComponent} className="space-y-3 p-5">
              <input required placeholder="اسم المكون بالعربي" value={cNameAr} onChange={(e) => setCNameAr(e.target.value)} className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="الماركة" value={cBrand} onChange={(e) => setCBrand(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-xs" />
                <input placeholder="المواصفة / الأمبير" value={cSpec} onChange={(e) => setCSpec(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-xs" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="التصنيف" value={cCat} onChange={(e) => setCCat(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-xs" />
                <select value={cTier} onChange={(e) => setCTier(e.target.value)} className="rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs">
                  <option>Tier 1 (ممتازة)</option>
                  <option>Tier 2 (اقتصادية)</option>
                  <option>مشترك (Shared)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" min="0" dir="ltr" placeholder="السعر المرجعي ج.م" value={cPrice} onChange={(e) => setCPrice(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-left text-xs ltr-num" />
                <input type="number" min="0" dir="ltr" placeholder="الحد الأدنى للمخزن" value={cMin} onChange={(e) => setCMin(e.target.value)} className="rounded-xl border border-slate-300 px-3 py-2 text-left text-xs ltr-num" />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setAddCompOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer">إلغاء</button>
                <button type="submit" className="rounded-xl bg-[#F26522] px-5 py-2 text-xs font-bold text-white cursor-pointer">حفظ</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Purchase Order Modal */}
      {poOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">إنشاء أمر شراء جديد (PO)</h2>
              <button type="button" onClick={() => setPoOpen(false)} className="rounded-lg p-1 cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreatePo} className="space-y-3 p-5">
              <div>
                <label className="mb-1 block text-xs font-semibold">المورد *</label>
                <select
                  required
                  value={poSupplierId}
                  onChange={(e) => setPoSupplierId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  <option value="">اختر من الـ {suppliers.length} مورد...</option>
                  {suppliers.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.area})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">أمر شغل مرتبط (اختياري)</label>
                  <select
                    value={poWoId}
                    onChange={(e) => setPoWoId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    <option value="">توريد عام للمخزن</option>
                    {workOrders.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.wo_number} — {w.panel_title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">تاريخ التوريد المتوقع</label>
                  <input
                    type="date"
                    value={poExpected}
                    onChange={(e) => setPoExpected(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F6F9] p-3 space-y-2">
                <div className="text-xs font-bold text-[#0F233C]">إضافة أصناف لأمر الشراء</div>
                <div className="flex gap-2">
                  <select
                    value={poPickCompId}
                    onChange={(e) => setPoPickCompId(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    <option value="">اختر مكون...</option>
                    {components.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name_ar} — {c.brand_series} ({formatEgp(c.typical_price_egp)})
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="1"
                    dir="ltr"
                    value={poPickQty}
                    onChange={(e) => setPoPickQty(e.target.value)}
                    className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-left text-xs ltr-num"
                  />
                  <button
                    type="button"
                    onClick={addPoItem}
                    className="rounded-lg bg-[#0F233C] px-3 text-xs font-bold text-white cursor-pointer"
                  >
                    إضافة
                  </button>
                </div>
                {poItems.map((it) => (
                  <div key={it.id} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-xs">
                    <span className="truncate">{it.name}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="ltr-num font-bold">
                        {it.qty} × {formatEgp(it.unit_price_egp)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPoItems((prev) => prev.filter((x) => x.id !== it.id))}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <input
                value={poNotes}
                onChange={(e) => setPoNotes(e.target.value)}
                placeholder="ملاحظات للمورد..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="text-xs font-bold text-[#0F233C]">
                  الإجمالي:{" "}
                  <span className="ltr-num text-[#F26522]">
                    {formatEgp(poItems.reduce((s, i) => s + i.qty * i.unit_price_egp, 0))}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setPoOpen(false)} className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer">
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={poItems.length === 0}
                    className="rounded-xl bg-[#F26522] px-5 py-2 text-xs font-bold text-white disabled:opacity-50 cursor-pointer"
                  >
                    إصدار أمر الشراء
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
