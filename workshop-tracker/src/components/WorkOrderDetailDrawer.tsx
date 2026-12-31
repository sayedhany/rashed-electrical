import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  MessageCircle,
  Package,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Wallet,
  X,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { printWorkOrderJobCard } from "@/lib/printDocs";
import {
  buildWhatsAppUrl,
  calcMargin,
  countQcDone,
  formatDateAr,
  formatEgp,
  genId,
  panelReadyMsg,
  supplierOrderMsg,
  todayIso,
} from "@/lib/format";
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  PROCUREMENT_STATUS_META,
  QC_CHECKLIST_ITEMS,
  WORK_ORDER_STAGES,
  type ExpenseCategory,
  type PaymentMethod,
  type QcChecklist,
  type WorkOrder,
  type WorkOrderStage,
} from "@/types/domain";

interface Props {
  workOrder: WorkOrder | null;
  onClose: () => void;
}

export function WorkOrderDetailDrawer({ workOrder, onClose }: Props) {
  const {
    suppliers,
    components,
    teamMembers,
    payments,
    expenses,
    activities,
    updateWorkOrder,
    moveWorkOrderStage,
    deleteWorkOrder,
    issueBomItemFromStock,
    addPurchaseOrder,
    addPayment,
    addExpense,
    logActivity,
    uploadAttachment,
  } = useAppData();

  const [bomFeedback, setBomFeedback] = useState<string | null>(null);

  const [procName, setProcName] = useState("");
  const [procSupplier, setProcSupplier] = useState("");
  const [procNotes, setProcNotes] = useState("");

  const [payLabel, setPayLabel] = useState("دفعة");
  const [payAmount, setPayAmount] = useState("");
  const [payMethod, setPayMethod] = useState<PaymentMethod>("instapay");

  const [expCat, setExpCat] = useState<ExpenseCategory>("components");
  const [expDesc, setExpDesc] = useState("");
  const [expSupplier, setExpSupplier] = useState("");
  const [expAmount, setExpAmount] = useState("");

  if (!workOrder) return null;

  const woPayments = payments.filter((p) => p.work_order_id === workOrder.id);
  const woExpenses = expenses.filter((e) => e.work_order_id === workOrder.id);
  const woActivities = activities.filter(
    (a) => a.entity_type === "work_order" && a.entity_id === workOrder.id,
  );

  const totalPaid = woPayments.reduce((s, p) => s + Number(p.amount_egp || 0), 0);
  const remaining = Math.max(0, Number(workOrder.contract_value_egp || 0) - totalPaid);
  const totalExpenses = woExpenses.reduce((s, e) => s + Number(e.amount_egp || 0), 0);
  const margin = calcMargin(Number(workOrder.contract_value_egp || 0), totalExpenses);
  const qc = countQcDone(workOrder.qc_checklist);
  const pendingProcCount = (workOrder.procurement_items ?? []).filter(
    (p) => p.status !== "received",
  ).length;
  const estCost = Number(workOrder.estimated_cost_egp || 0);
  const readyWaUrl = buildWhatsAppUrl(workOrder.phone_whatsapp, panelReadyMsg(workOrder));
  const stageGateWarning =
    (workOrder.stage === "ready_delivery" || workOrder.stage === "delivered") &&
    (qc.done < qc.total || pendingProcCount > 0);

  async function handleCreateShortagePo() {
    if (!workOrder) return;
    const needed = (workOrder.procurement_items ?? []).filter(
      (p) => p.status === "needed",
    );
    if (needed.length === 0) {
      setBomFeedback("لا توجد نواقص بحالة «مطلوب» لإنشاء أمر شراء.");
      return;
    }
    const items = needed.map((n) => {
      const comp = n.component_id
        ? components.find((c) => c.id === n.component_id)
        : undefined;
      return {
        id: genId(),
        component_id: n.component_id ?? null,
        name: n.name,
        unit: comp?.unit || "قطعة",
        qty: n.qty || 1,
        unit_price_egp: comp?.typical_price_egp || 0,
      };
    });
    const total = items.reduce((s, i) => s + i.qty * i.unit_price_egp, 0);
    await addPurchaseOrder({
      supplier_id: null,
      supplier_name: needed[0].supplier_name || "مورد عام — يرجى التحديد",
      supplier_phone: needed[0].supplier_phone || "",
      work_order_id: workOrder.id,
      status: "draft",
      items,
      total_egp: total,
      paid_egp: 0,
      expected_date: workOrder.due_date || todayIso(),
      received_at: null,
      notes: `أمر شراء تلقائي لنواقص أمر شغل ${workOrder.wo_number}`,
    });
    await updateWorkOrder(workOrder.id, {
      procurement_items: (workOrder.procurement_items ?? []).map((p) =>
        p.status === "needed" ? { ...p, status: "ordered" } : p,
      ),
    });
    setBomFeedback("تم إنشاء أمر شراء مسودة في شاشة المخزن والمشتريات ✓");
  }

  async function toggleQc(key: keyof QcChecklist) {
    if (!workOrder) return;
    const next = !workOrder.qc_checklist[key];
    await updateWorkOrder(workOrder.id, {
      qc_checklist: { ...workOrder.qc_checklist, [key]: next },
    });
  }

  async function handleAddProcurement(e: FormEvent) {
    e.preventDefault();
    if (!workOrder || !procName.trim()) return;
    const matched = suppliers.find((s) => s.name === procSupplier.trim());
    await updateWorkOrder(workOrder.id, {
      procurement_items: [
        ...(workOrder.procurement_items ?? []),
        {
          id: genId(),
          name: procName.trim(),
          supplier_name: procSupplier.trim(),
          supplier_phone: matched?.phone_whatsapp ?? "",
          status: "needed",
          notes: procNotes.trim(),
        },
      ],
    });
    setProcName("");
    setProcSupplier("");
    setProcNotes("");
  }

  async function cycleProcStatus(itemId: string) {
    if (!workOrder) return;
    const updated = (workOrder.procurement_items ?? []).map((item) =>
      item.id === itemId
        ? { ...item, status: PROCUREMENT_STATUS_META[item.status].next }
        : item,
    );
    await updateWorkOrder(workOrder.id, { procurement_items: updated });
  }

  async function removeProcItem(itemId: string) {
    if (!workOrder) return;
    await updateWorkOrder(workOrder.id, {
      procurement_items: (workOrder.procurement_items ?? []).filter((i) => i.id !== itemId),
    });
  }

  async function handleAddPayment(e: FormEvent) {
    e.preventDefault();
    if (!workOrder || !Number(payAmount)) return;
    await addPayment({
      work_order_id: workOrder.id,
      label: payLabel.trim() || "دفعة",
      amount_egp: Number(payAmount),
      paid_at: todayIso(),
      method: payMethod,
      notes: "",
    });
    setPayAmount("");
  }

  async function handleAddExpense(e: FormEvent) {
    e.preventDefault();
    if (!workOrder || !Number(expAmount)) return;
    await addExpense({
      work_order_id: workOrder.id,
      category: expCat,
      supplier_name: expSupplier.trim(),
      description: expDesc.trim() || EXPENSE_CATEGORIES[expCat],
      amount_egp: Number(expAmount),
      spent_at: todayIso(),
    });
    setExpDesc("");
    setExpSupplier("");
    setExpAmount("");
  }

  async function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    if (!workOrder || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const att = await uploadAttachment(file, `work-orders/${workOrder.id}`);
    await updateWorkOrder(workOrder.id, {
      photos: [...(workOrder.photos ?? []), att],
      qc_checklist: { ...workOrder.qc_checklist, photos_taken: true },
    });
    await logActivity("work_order", workOrder.id, "qc", `تم رفع صورة تقفيل: ${file.name}`);
    e.target.value = "";
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0F233C]/55">
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 bg-[#0F233C] px-5 py-4 text-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ltr-num rounded bg-[#F26522] px-2 py-0.5 text-[11px] font-bold">
                {workOrder.wo_number}
              </span>
              <span className="text-xs text-white/75">
                QC: <span className="ltr-num">{qc.done}/{qc.total}</span>
              </span>
              {workOrder.warranty_end_date && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                  <ShieldCheck className="h-3 w-3" />
                  ضمان حتى {formatDateAr(workOrder.warranty_end_date)}
                </span>
              )}
            </div>
            <h2 className="mt-1 truncate text-lg font-bold">{workOrder.panel_title}</h2>
            <p className="truncate text-xs text-white/75">
              {workOrder.customer_name}
              {workOrder.company_name ? ` • ${workOrder.company_name}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stage + Quick WhatsApp Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F4F6F9] px-5 py-3">
          <select
            value={workOrder.stage}
            onChange={(e) =>
              void moveWorkOrderStage(workOrder.id, e.target.value as WorkOrderStage)
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F233C] outline-none focus:border-[#F26522]"
          >
            {WORK_ORDER_STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.step}. {s.label}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => printWorkOrderJobCard(workOrder)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3 py-2 text-xs font-bold text-white hover:bg-[#193456] cursor-pointer"
            >
              <Printer className="h-4 w-4 text-[#F26522]" />
              بطاقة تشغيل
            </button>
            {readyWaUrl && (
              <a
                href={readyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                إبلاغ العميل
              </a>
            )}
          </div>
        </div>

        {stageGateWarning && (
          <div className="flex items-center gap-2 border-b border-amber-300 bg-amber-50 px-5 py-2 text-xs font-semibold text-amber-900">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#F26522]" />
            <span>
              تنبيه إدارة الجودة: اللوحة في مرحلة التسليم ولكن{" "}
              {qc.done < qc.total ? `فحص QC غير مكتمل (${qc.done}/${qc.total})` : ""}
              {qc.done < qc.total && pendingProcCount > 0 ? " و" : ""}
              {pendingProcCount > 0 ? `يوجد ${pendingProcCount} بنود مشتريات لم تستلم بعد` : ""}.
            </span>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Core Dates & Assignee */}
          <section className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                تاريخ التسليم المستهدف
              </label>
              <input
                type="date"
                value={workOrder.due_date ?? ""}
                onChange={(e) =>
                  void updateWorkOrder(workOrder.id, { due_date: e.target.value || null })
                }
                className="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                المسؤول / الفني
              </label>
              <select
                value={workOrder.assigned_to}
                onChange={(e) =>
                  void updateWorkOrder(workOrder.id, { assigned_to: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
              >
                <option value="السيد هاني">السيد هاني</option>
                {teamMembers
                  .filter((m) => m.active && m.name !== "السيد هاني")
                  .map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                قيمة التعاقد (ج.م)
              </label>
              <input
                type="number"
                min="0"
                dir="ltr"
                value={workOrder.contract_value_egp}
                onChange={(e) =>
                  void updateWorkOrder(workOrder.id, {
                    contract_value_egp: Number(e.target.value || 0),
                  })
                }
                className="w-full rounded-xl border border-slate-300 px-2.5 py-1.5 text-left text-xs ltr-num"
              />
            </div>
          </section>

          {/* BOM Stock Issuance */}
          {(workOrder.bom_items?.length ?? 0) > 0 && (
            <section className="space-y-2.5 rounded-2xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
                  <Package className="h-4 w-4 text-[#F26522]" />
                  صرف خامات اللوحة (BOM) من المخزن
                </h3>
                {bomFeedback && (
                  <span className="text-[11px] font-semibold text-emerald-700">
                    {bomFeedback}
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {workOrder.bom_items!.map((b) => {
                  const comp = b.component_id
                    ? components.find((c) => c.id === b.component_id)
                    : undefined;
                  const issued = Number(b.issued_qty ?? 0);
                  const done = issued >= b.qty;
                  return (
                    <div
                      key={b.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[#0F233C]">{b.name}</div>
                        <div className="text-[10px] text-[#5A6B7D]">
                          المطلوب: <strong className="ltr-num">{b.qty}</strong> • المصروف:{" "}
                          <strong className="ltr-num">{issued}</strong>
                          {comp && (
                            <> • متاح بالمخزن: <strong className="ltr-num">{comp.stock_qty}</strong></>
                          )}
                        </div>
                      </div>
                      {done ? (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          تم الصرف ✓
                        </span>
                      ) : comp && comp.stock_qty > 0 ? (
                        <button
                          type="button"
                          onClick={async () => {
                            const res = await issueBomItemFromStock(workOrder.id, b.id);
                            setBomFeedback(res.message);
                          }}
                          className="rounded-lg bg-[#0F233C] px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
                        >
                          صرف من المخزن
                        </button>
                      ) : (
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                          غير متاح بالمخزن
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Procurement Tracking */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
                <Package className="h-4 w-4 text-[#F26522]" />
                المشتريات والنواقص ({workOrder.procurement_items?.length ?? 0})
              </h3>
              {(workOrder.procurement_items ?? []).some((p) => p.status === "needed") && (
                <button
                  type="button"
                  onClick={() => void handleCreateShortagePo()}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F26522] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#D95516] cursor-pointer"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  إنشاء أمر شراء للنواقص
                </button>
              )}
            </div>
            <form onSubmit={handleAddProcurement} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <input
                required
                placeholder="الصنف المطلوب (مثال: قاطع MCCB 250A)"
                value={procName}
                onChange={(e) => setProcName(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:col-span-5"
              />
              <input
                list="sh-suppliers-list"
                placeholder="المورد (اختياري)"
                value={procSupplier}
                onChange={(e) => setProcSupplier(e.target.value)}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs sm:col-span-5"
              />
              <datalist id="sh-suppliers-list">
                {suppliers.map((s) => (
                  <option key={s.id} value={s.name} />
                ))}
              </datalist>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0F233C] px-3 py-2 text-xs font-bold text-white sm:col-span-2 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                إضافة
              </button>
            </form>

            <div className="space-y-2">
              {(workOrder.procurement_items ?? []).length === 0 ? (
                <p className="text-xs text-[#5A6B7D]">
                  لا توجد نواقص مسجلة على أمر الشغل ده.
                </p>
              ) : (
                workOrder.procurement_items.map((item) => {
                  const meta = PROCUREMENT_STATUS_META[item.status];
                  const wa = buildWhatsAppUrl(
                    item.supplier_phone,
                    supplierOrderMsg(item.supplier_name || "المورد", item.name, workOrder.wo_number),
                  );
                  return (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[#0F233C]">{item.name}</div>
                        {item.supplier_name && (
                          <div className="text-[11px] text-[#5A6B7D]">{item.supplier_name}</div>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void cycleProcStatus(item.id)}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold cursor-pointer ${meta.className}`}
                          title="اضغط لتغيير الحالة"
                        >
                          {meta.label}
                        </button>
                        {wa && (
                          <a
                            href={wa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-emerald-600 p-1 text-white hover:bg-emerald-700"
                            title="طلب سعر من المورد على واتساب"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => void removeProcItem(item.id)}
                          className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* QC Checklist */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
                <CheckCircle2 className="h-4 w-4 text-[#F26522]" />
                قائمة فحص الجودة (QC Checklist)
              </h3>
              <span className="ltr-num text-xs font-bold text-[#0F233C]">
                {qc.done} / {qc.total}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-[#F26522] transition-all"
                style={{ width: `${(qc.done / qc.total) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {QC_CHECKLIST_ITEMS.map(({ key, label }) => {
                const checked = Boolean(workOrder.qc_checklist[key]);
                return (
                  <label
                    key={key}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition ${
                      checked
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => void toggleQc(key)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    {label}
                  </label>
                );
              })}
            </div>
          </section>

          {/* Photos */}
          <section className="space-y-2 rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
                <Camera className="h-4 w-4 text-[#F26522]" />
                صور التقفيل قبل الشحن ({workOrder.photos?.length ?? 0})
              </h3>
              <label className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-[#0F233C] hover:bg-slate-50 cursor-pointer">
                <Plus className="h-3.5 w-3.5" />
                إضافة صورة
                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              </label>
            </div>
            {(workOrder.photos ?? []).length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {workOrder.photos.map((p) => (
                  <a
                    key={p.id}
                    href={p.url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-center"
                  >
                    {p.url ? (
                      <img src={p.url} alt={p.name} className="h-24 w-full object-cover" />
                    ) : (
                      <div className="p-3 text-[10px] text-[#5A6B7D]">{p.name}</div>
                    )}
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Financial Summary for this Job */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
              <Wallet className="h-4 w-4 text-[#F26522]" />
              الماليات وصافي ربح اللوحة
            </h3>
            {estCost > 0 && (
              <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200 text-xs">
                <div className="flex justify-between font-semibold">
                  <span>التكلفة الفعلية vs التقديرية</span>
                  <span className={totalExpenses > estCost ? "text-rose-700 ltr-num" : "text-emerald-700 ltr-num"}>
                    {formatEgp(totalExpenses)} / {formatEgp(estCost)}
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full ${totalExpenses > estCost ? "bg-rose-500" : "bg-emerald-500"}`}
                    style={{ width: `${Math.min(100, (totalExpenses / estCost) * 100)}%` }}
                  />
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <div className="text-[10px] text-[#5A6B7D]">التعاقد</div>
                <div className="ltr-num text-sm font-bold text-[#0F233C]">
                  {formatEgp(workOrder.contract_value_egp)}
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5">
                <div className="text-[10px] text-emerald-700">المحصّل</div>
                <div className="ltr-num text-sm font-bold text-emerald-800">
                  {formatEgp(totalPaid)}
                </div>
              </div>
              <div className="rounded-xl bg-amber-50 p-2.5">
                <div className="text-[10px] text-amber-800">المتبقي</div>
                <div className="ltr-num text-sm font-bold text-amber-900">
                  {formatEgp(remaining)}
                </div>
              </div>
              <div className={`rounded-xl p-2.5 ${margin.className}`}>
                <div className="text-[10px]">صافي الربح ({margin.pct.toFixed(0)}%)</div>
                <div className="ltr-num text-sm font-bold">{formatEgp(margin.profit)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <form onSubmit={handleAddPayment} className="space-y-2 rounded-xl bg-emerald-50/50 p-3 border border-emerald-200/70">
                <div className="text-xs font-bold text-emerald-900">+ تسجيل دفعة من العميل</div>
                <input
                  value={payLabel}
                  onChange={(e) => setPayLabel(e.target.value)}
                  placeholder="عربون / عند التسليم"
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <div className="flex gap-2">
                  <input
                    required
                    type="number"
                    min="1"
                    dir="ltr"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    placeholder="المبلغ"
                    className="w-1/2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs ltr-num"
                  />
                  <select
                    value={payMethod}
                    onChange={(e) => setPayMethod(e.target.value as PaymentMethod)}
                    className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    {Object.entries(PAYMENT_METHODS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-emerald-600 py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  حفظ الدفعة
                </button>
              </form>

              <form onSubmit={handleAddExpense} className="space-y-2 rounded-xl bg-slate-50 p-3 border border-slate-200">
                <div className="text-xs font-bold text-[#0F233C]">+ تسجيل مصروف على اللوحة</div>
                <div className="flex gap-2">
                  <select
                    value={expCat}
                    onChange={(e) => setExpCat(e.target.value as ExpenseCategory)}
                    className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs"
                  >
                    {Object.entries(EXPENSE_CATEGORIES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="number"
                    min="1"
                    dir="ltr"
                    value={expAmount}
                    onChange={(e) => setExpAmount(e.target.value)}
                    placeholder="المبلغ"
                    className="w-1/2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs ltr-num"
                  />
                </div>
                <input
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  placeholder="الوصف (مثال: بارات نحاس 30x5)"
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#0F233C] py-1.5 text-xs font-bold text-white cursor-pointer"
                >
                  حفظ المصروف
                </button>
              </form>
            </div>
          </section>

          {/* Notes & Activity */}
          <section className="space-y-2 rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-bold text-[#0F233C]">ملاحظات الورشة</h3>
            <textarea
              rows={2}
              value={workOrder.notes}
              onChange={(e) =>
                void updateWorkOrder(workOrder.id, { notes: e.target.value })
              }
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#F26522]"
            />
            <div className="pt-2 space-y-1.5">
              {woActivities.slice(0, 6).map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-1.5 text-[11px]"
                >
                  <span>{a.summary}</span>
                  <span className="shrink-0 text-[#5A6B7D]">{formatDateAr(a.created_at)}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (confirm("هل أنت متأكد من حذف أمر الشغل ودفعاته ومصاريفه؟")) {
                  void deleteWorkOrder(workOrder.id);
                  onClose();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              حذف أمر الشغل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
