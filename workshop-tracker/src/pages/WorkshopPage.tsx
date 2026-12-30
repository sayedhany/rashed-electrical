import { useMemo, useState, type FormEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Package,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { WorkOrderDetailDrawer } from "@/components/WorkOrderDetailDrawer";
import {
  addDaysIso,
  countQcDone,
  formatDateAr,
  formatEgp,
  formatRelativeDue,
  todayIso,
} from "@/lib/format";
import {
  DEFAULT_QC_CHECKLIST,
  PANEL_TYPES,
  WORK_ORDER_STAGES,
  type PanelType,
  type WorkOrder,
} from "@/types/domain";

export function WorkshopPage() {
  const { workOrders, payments, moveWorkOrderStage, addManualWorkOrder } =
    useAppData();
  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [search, setSearch] = useState("");
  const [selectedWo, setSelectedWo] = useState<WorkOrder | null>(null);
  const [manualOpen, setManualOpen] = useState(false);

  const [mTitle, setMTitle] = useState("");
  const [mCustomer, setMCustomer] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mType, setMType] = useState<PanelType>("distribution");
  const [mValue, setMValue] = useState("");
  const [mDue, setMDue] = useState(addDaysIso(todayIso(), 10));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return workOrders.filter((w) => {
      if (!q) return true;
      return (
        w.wo_number.toLowerCase().includes(q) ||
        w.panel_title.toLowerCase().includes(q) ||
        w.customer_name.toLowerCase().includes(q) ||
        w.company_name.toLowerCase().includes(q)
      );
    });
  }, [workOrders, search]);

  const liveSelected = selectedWo
    ? workOrders.find((w) => w.id === selectedWo.id) ?? null
    : null;

  function moveStep(wo: WorkOrder, delta: number) {
    const idx = WORK_ORDER_STAGES.findIndex((s) => s.id === wo.stage);
    const next = WORK_ORDER_STAGES[idx + delta];
    if (next) void moveWorkOrderStage(wo.id, next.id);
  }

  async function handleAddManual(e: FormEvent) {
    e.preventDefault();
    if (!mTitle.trim() || !mCustomer.trim()) return;
    const created = await addManualWorkOrder({
      inquiry_id: null,
      quotation_id: null,
      customer_id: null,
      customer_name: mCustomer.trim(),
      company_name: "",
      phone_whatsapp: mPhone.trim(),
      panel_title: mTitle.trim(),
      panel_type: mType,
      quantity: 1,
      stage: "procurement",
      due_date: mDue || null,
      delivered_at: null,
      warranty_end_date: null,
      contract_value_egp: Number(mValue || 0),
      assigned_to: "السيد هاني",
      qc_checklist: { ...DEFAULT_QC_CHECKLIST },
      procurement_items: [],
      photos: [],
      notes: "",
    });
    setMTitle("");
    setMCustomer("");
    setMPhone("");
    setMValue("");
    setManualOpen(false);
    setSelectedWo(created);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">تتبع تصنيع الورشة</h1>
          <p className="text-sm text-[#5A6B7D]">
            7 مراحل من المشتريات والصاج لحد فحص QC والـ As-Built والتسليم والضمان.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setManualOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#D95516] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          أمر شغل يدوي
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث برقم أمر الشغل أو اللوحة أو العميل..."
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] py-2 pr-9 pl-3 text-xs outline-none focus:border-[#F26522] focus:bg-white"
          />
        </div>
        <div className="flex rounded-xl border border-slate-200 p-0.5 bg-[#F4F6F9]">
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
              view === "kanban" ? "bg-white text-[#0F233C] shadow-xs" : "text-[#5A6B7D]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            مراحل
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
              view === "list" ? "bg-white text-[#0F233C] shadow-xs" : "text-[#5A6B7D]"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            قائمة
          </button>
        </div>
      </div>

      {view === "kanban" ? (
        <div className="kanban-scroll flex gap-3 overflow-x-auto pb-3">
          {WORK_ORDER_STAGES.map((stage, stageIdx) => {
            const items = filtered.filter((w) => w.stage === stage.id);
            return (
              <div
                key={stage.id}
                className={`flex w-[265px] shrink-0 flex-col rounded-2xl border border-slate-200 border-t-4 ${stage.headerBorder} bg-slate-100/70 p-2.5`}
              >
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <div className="text-xs font-bold text-[#0F233C]">
                    <span className="ltr-num ml-1 text-[#5A6B7D]">{stage.step}.</span>
                    {stage.label}
                  </div>
                  <span className="ltr-num rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#0F233C] shadow-xs">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-[11px] text-slate-400">
                      لا توجد لوحات
                    </div>
                  ) : (
                    items.map((wo) => {
                      const qc = countQcDone(wo.qc_checklist);
                      const pendingProc = (wo.procurement_items ?? []).filter(
                        (p) => p.status !== "received",
                      ).length;
                      const due = formatRelativeDue(wo.due_date);
                      return (
                        <div
                          key={wo.id}
                          className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs transition hover:border-[#0F233C]/50"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedWo(wo)}
                            className="block w-full text-right cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="ltr-num rounded bg-[#0F233C] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                {wo.wo_number}
                              </span>
                              {wo.stage === "delivered" && wo.warranty_end_date ? (
                                <span className="inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                                  <ShieldCheck className="h-3 w-3" />
                                  ضمان
                                </span>
                              ) : (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                    due.tone === "overdue"
                                      ? "bg-rose-100 text-rose-800"
                                      : due.tone === "today" || due.tone === "soon"
                                        ? "bg-amber-100 text-amber-800"
                                        : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  {due.text}
                                </span>
                              )}
                            </div>
                            <div className="mt-1.5 text-xs font-bold text-[#0F233C]">
                              {wo.panel_title}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#5A6B7D]">
                              {wo.customer_name}
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700">
                                QC <span className="ltr-num">{qc.done}/{qc.total}</span>
                              </span>
                              {pendingProc > 0 && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-amber-800">
                                  <Package className="h-3 w-3" />
                                  نواقص: <span className="ltr-num">{pendingProc}</span>
                                </span>
                              )}
                            </div>
                          </button>

                          <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2">
                            <div className="flex items-center gap-1">
                              {stageIdx > 0 && (
                                <button
                                  type="button"
                                  onClick={() => moveStep(wo, -1)}
                                  className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                                  title="المرحلة السابقة"
                                >
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </button>
                              )}
                              {stageIdx < WORK_ORDER_STAGES.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => moveStep(wo, 1)}
                                  className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                                  title="المرحلة التالية"
                                >
                                  <ChevronLeft className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                            <span className="ltr-num text-[11px] font-bold text-[#0F233C]">
                              {formatEgp(wo.contract_value_egp)}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[760px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">رقم الأمر</th>
                <th className="px-4 py-3 font-bold">اللوحة / العميل</th>
                <th className="px-4 py-3 font-bold">المرحلة</th>
                <th className="px-4 py-3 font-bold">فحص QC</th>
                <th className="px-4 py-3 font-bold">التسليم</th>
                <th className="px-4 py-3 font-bold">التعاقد / المتبقي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((wo) => {
                const st = WORK_ORDER_STAGES.find((s) => s.id === wo.stage)!;
                const qc = countQcDone(wo.qc_checklist);
                const paid = payments
                  .filter((p) => p.work_order_id === wo.id)
                  .reduce((s, p) => s + Number(p.amount_egp || 0), 0);
                const rem = Math.max(0, Number(wo.contract_value_egp || 0) - paid);
                return (
                  <tr
                    key={wo.id}
                    onClick={() => setSelectedWo(wo)}
                    className="hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">{wo.wo_number}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#0F233C]">{wo.panel_title}</div>
                      <div className="text-[11px] text-[#5A6B7D]">{wo.customer_name}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${st.badgeClass}`}>
                        {st.step}. {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 ltr-num font-bold">
                      {qc.done}/{qc.total}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{formatDateAr(wo.due_date)}</td>
                    <td className="px-4 py-3">
                      <div className="ltr-num font-bold text-[#0F233C]">{formatEgp(wo.contract_value_egp)}</div>
                      <div className="ltr-num text-[11px] text-[#F26522]">متبقي: {formatEgp(rem)}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Manual Work Order Modal */}
      {manualOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">أمر شغل يدوي</h2>
              <button
                type="button"
                onClick={() => setManualOpen(false)}
                className="rounded-lg p-1 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleAddManual} className="space-y-3 p-5">
              <input
                required
                placeholder="اسم اللوحة (مثال: لوحة ستار دلتا 30HP)"
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="اسم العميل"
                value={mCustomer}
                onChange={(e) => setMCustomer(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                dir="ltr"
                placeholder="رقم الواتساب"
                value={mPhone}
                onChange={(e) => setMPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-left text-sm"
              />
              <select
                value={mType}
                onChange={(e) => setMType(e.target.value as PanelType)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {Object.entries(PANEL_TYPES).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  placeholder="قيمة التعاقد ج.م"
                  value={mValue}
                  onChange={(e) => setMValue(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-left text-sm ltr-num"
                />
                <input
                  type="date"
                  value={mDue}
                  onChange={(e) => setMDue(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setManualOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#F26522] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  إنشاء أمر الشغل
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <WorkOrderDetailDrawer
        workOrder={liveSelected}
        onClose={() => setSelectedWo(null)}
      />
    </div>
  );
}
