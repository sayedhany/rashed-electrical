import { useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2, Wallet, X } from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { calcMargin, formatDateAr, formatEgp, todayIso } from "@/lib/format";
import {
  EXPENSE_CATEGORIES,
  OVERHEAD_CATEGORIES,
  PAYMENT_METHODS,
  PO_STATUS_META,
  type ExpenseCategory,
  type OverheadCategory,
  type PaymentMethod,
} from "@/types/domain";

export function FinancePage() {
  const {
    workOrders,
    payments,
    expenses,
    overheadExpenses,
    purchaseOrders,
    addPayment,
    deletePayment,
    addExpense,
    deleteExpense,
    addOverheadExpense,
    deleteOverheadExpense,
    markPoPayment,
  } = useAppData();

  const [tab, setTab] = useState<
    "jobs" | "payments" | "expenses" | "overhead" | "payables"
  >("jobs");
  const [filter, setFilter] = useState<"all" | "balance" | "margin_alert">("all");
  const [modalMode, setModalMode] = useState<"payment" | "expense" | "overhead" | null>(
    null,
  );
  const [woId, setWoId] = useState("");
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("components");
  const [overheadCat, setOverheadCat] = useState<OverheadCategory>("rent");
  const [method, setMethod] = useState<PaymentMethod>("instapay");
  const [supplier, setSupplier] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayIso());

  const rows = useMemo(() => {
    return workOrders.map((wo) => {
      const paid = payments
        .filter((p) => p.work_order_id === wo.id)
        .reduce((s, p) => s + Number(p.amount_egp || 0), 0);
      const spent = expenses
        .filter((e) => e.work_order_id === wo.id)
        .reduce((s, e) => s + Number(e.amount_egp || 0), 0);
      const estCost = Number(wo.estimated_cost_egp || 0);
      const contract = Number(wo.contract_value_egp || 0);
      const remaining = Math.max(0, contract - paid);
      const margin = calcMargin(contract, spent);
      return { wo, contract, paid, remaining, spent, estCost, margin };
    });
  }, [workOrders, payments, expenses]);

  const filteredRows = rows.filter((r) => {
    if (filter === "balance") return r.remaining > 0;
    if (filter === "margin_alert")
      return r.spent > 0 && (r.margin.status === "loss" || r.margin.status === "low");
    return true;
  });

  const totalContract = rows.reduce((s, r) => s + r.contract, 0);
  const totalPaid = rows.reduce((s, r) => s + r.paid, 0);
  const totalRemaining = rows.reduce((s, r) => s + r.remaining, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  const totalOverhead = overheadExpenses.reduce(
    (s, o) => s + Number(o.amount_egp || 0),
    0,
  );
  const poPayables = purchaseOrders.reduce(
    (s, p) => s + Math.max(0, Number(p.total_egp || 0) - Number(p.paid_egp || 0)),
    0,
  );
  const netCashflow = totalPaid - totalSpent - totalOverhead;

  function openModal(mode: "payment" | "expense" | "overhead", preselectedWo?: string) {
    setModalMode(mode);
    setWoId(preselectedWo || workOrders[0]?.id || "");
    setLabel(mode === "payment" ? "دفعة" : "");
    setAmount("");
    setSupplier("");
    setDate(todayIso());
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!Number(amount)) return;
    if (modalMode === "payment") {
      if (!woId) return;
      await addPayment({
        work_order_id: woId,
        label: label.trim() || "دفعة",
        amount_egp: Number(amount),
        paid_at: date,
        method,
        notes: "",
      });
    } else if (modalMode === "expense") {
      if (!woId) return;
      await addExpense({
        work_order_id: woId,
        category,
        supplier_name: supplier.trim(),
        description: label.trim() || EXPENSE_CATEGORIES[category],
        amount_egp: Number(amount),
        spent_at: date,
      });
    } else if (modalMode === "overhead") {
      await addOverheadExpense({
        category: overheadCat,
        description: label.trim() || OVERHEAD_CATEGORIES[overheadCat],
        amount_egp: Number(amount),
        spent_at: date,
        notes: "",
      });
    }
    setModalMode(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">المالية والخزينة</h1>
          <p className="text-sm text-[#5A6B7D]">
            متابعة التحصيل، التكلفة الفعلية مقابل التقديرية، المصاريف الثابتة، ومستحقات الموردين.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={workOrders.length === 0}
            onClick={() => openModal("payment")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            دفعة عميل
          </button>
          <button
            type="button"
            disabled={workOrders.length === 0}
            onClick={() => openModal("expense")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193456] disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            مصروف لوحة
          </button>
          <button
            type="button"
            onClick={() => openModal("overhead")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#D95516] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            مصروف ثابت
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] text-[#5A6B7D]">التعاقدات</div>
          <div className="mt-1 ltr-num text-lg font-bold text-[#0F233C]">
            {formatEgp(totalContract)}
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5">
          <div className="text-[11px] text-emerald-800">المحصّل</div>
          <div className="mt-1 ltr-num text-lg font-bold text-emerald-900">
            {formatEgp(totalPaid)}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5">
          <div className="text-[11px] text-amber-800">لنا عند العملاء</div>
          <div className="mt-1 ltr-num text-lg font-bold text-amber-900">
            {formatEgp(totalRemaining)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
          <div className="text-[11px] text-[#5A6B7D]">مصاريف اللوحات + ثابتة</div>
          <div className="mt-1 ltr-num text-lg font-bold text-[#0F233C]">
            {formatEgp(totalSpent + totalOverhead)}
          </div>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5">
          <div className="text-[11px] text-rose-800">علينا للموردين</div>
          <div className="mt-1 ltr-num text-lg font-bold text-rose-900">
            {formatEgp(poPayables)}
          </div>
        </div>
        <div className="rounded-2xl bg-[#0F233C] p-3.5 text-white">
          <div className="flex items-center justify-between text-[11px] text-white/75">
            <span>صافي الخزينة</span>
            <Wallet className="h-3.5 w-3.5 text-[#F26522]" />
          </div>
          <div className="mt-1 ltr-num text-lg font-bold text-white">
            {formatEgp(netCashflow)}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {[
            { id: "jobs", label: `ربحية اللوحات (${rows.length})` },
            { id: "payments", label: `الدفعات (${payments.length})` },
            { id: "expenses", label: `مصاريف اللوحات (${expenses.length})` },
            { id: "overhead", label: `الثابتة (${overheadExpenses.length})` },
            { id: "payables", label: `الموردين (${purchaseOrders.length})` },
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

        {tab === "jobs" && (
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
          >
            <option value="all">كل أوامر الشغل</option>
            <option value="balance">عليها متبقي للتحصيل</option>
            <option value="margin_alert">تنبيه هامش منخفض (&lt;10%)</option>
          </select>
        )}
      </div>

      {tab === "jobs" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[820px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">أمر الشغل</th>
                <th className="px-4 py-3 font-bold">التعاقد</th>
                <th className="px-4 py-3 font-bold">المحصّل / المتبقي</th>
                <th className="px-4 py-3 font-bold">فعلي vs تقديري</th>
                <th className="px-4 py-3 font-bold">الربح والهامش</th>
                <th className="px-4 py-3 font-bold">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map(({ wo, contract, paid, remaining, spent, estCost, margin }) => (
                <tr key={wo.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="ltr-num font-bold text-[#0F233C]">{wo.wo_number}</div>
                    <div className="text-[11px] text-[#5A6B7D]">{wo.panel_title}</div>
                  </td>
                  <td className="px-4 py-3 ltr-num font-bold">{formatEgp(contract)}</td>
                  <td className="px-4 py-3">
                    <div className="ltr-num font-semibold text-emerald-700">{formatEgp(paid)}</div>
                    <div className="ltr-num text-[11px] text-[#F26522]">متبقي: {formatEgp(remaining)}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`ltr-num font-bold ${estCost > 0 && spent > estCost ? "text-rose-700" : "text-slate-800"}`}>
                      {formatEgp(spent)}
                    </div>
                    {estCost > 0 && (
                      <div className="ltr-num text-[10px] text-[#5A6B7D]">
                        تقديري: {formatEgp(estCost)}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="ltr-num font-bold text-[#0F233C]">{formatEgp(margin.profit)}</div>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${margin.className}`}>
                      <span className="ltr-num">{margin.pct.toFixed(1)}%</span>
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openModal("payment", wo.id)}
                        className="rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[10px] font-bold text-emerald-800 cursor-pointer"
                      >
                        + دفعة
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal("expense", wo.id)}
                        className="rounded-lg bg-slate-100 border border-slate-200 px-2 py-1 text-[10px] font-bold text-[#0F233C] cursor-pointer"
                      >
                        + مصروف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "payments" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[650px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">التاريخ</th>
                <th className="px-4 py-3 font-bold">أمر الشغل</th>
                <th className="px-4 py-3 font-bold">البيان</th>
                <th className="px-4 py-3 font-bold">الطريقة</th>
                <th className="px-4 py-3 font-bold">المبلغ</th>
                <th className="px-4 py-3 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((p) => {
                const wo = workOrders.find((w) => w.id === p.work_order_id);
                return (
                  <tr key={p.id}>
                    <td className="px-4 py-3 text-slate-600">{formatDateAr(p.paid_at)}</td>
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">
                      {wo?.wo_number ?? "—"}
                    </td>
                    <td className="px-4 py-3 font-semibold">{p.label}</td>
                    <td className="px-4 py-3 text-slate-600">{PAYMENT_METHODS[p.method]}</td>
                    <td className="px-4 py-3 ltr-num font-bold text-emerald-700">
                      {formatEgp(p.amount_egp)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => void deletePayment(p.id)}
                        className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "expenses" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">التاريخ</th>
                <th className="px-4 py-3 font-bold">أمر الشغل</th>
                <th className="px-4 py-3 font-bold">البند</th>
                <th className="px-4 py-3 font-bold">الوصف / المورد</th>
                <th className="px-4 py-3 font-bold">المبلغ</th>
                <th className="px-4 py-3 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((ex) => {
                const wo = workOrders.find((w) => w.id === ex.work_order_id);
                return (
                  <tr key={ex.id}>
                    <td className="px-4 py-3 text-slate-600">{formatDateAr(ex.spent_at)}</td>
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">
                      {wo?.wo_number ?? "—"}
                    </td>
                    <td className="px-4 py-3">{EXPENSE_CATEGORIES[ex.category]}</td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#0F233C]">{ex.description}</div>
                      {ex.supplier_name && (
                        <div className="text-[11px] text-[#5A6B7D]">{ex.supplier_name}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">
                      {formatEgp(ex.amount_egp)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => void deleteExpense(ex.id)}
                        className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "overhead" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">التاريخ</th>
                <th className="px-4 py-3 font-bold">الفئة</th>
                <th className="px-4 py-3 font-bold">البيان</th>
                <th className="px-4 py-3 font-bold">المبلغ</th>
                <th className="px-4 py-3 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {overheadExpenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#5A6B7D]">
                    لا توجد مصاريف ثابتة مسجلة بعد (إيجار، كهرباء، رواتب، عدد...).
                  </td>
                </tr>
              ) : (
                overheadExpenses.map((oh) => (
                  <tr key={oh.id}>
                    <td className="px-4 py-3 text-slate-600">{formatDateAr(oh.spent_at)}</td>
                    <td className="px-4 py-3 font-semibold">{OVERHEAD_CATEGORIES[oh.category]}</td>
                    <td className="px-4 py-3">{oh.description}</td>
                    <td className="px-4 py-3 ltr-num font-bold text-[#F26522]">
                      {formatEgp(oh.amount_egp)}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => void deleteOverheadExpense(oh.id)}
                        className="rounded p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {tab === "payables" && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">أمر الشراء</th>
                <th className="px-4 py-3 font-bold">المورد</th>
                <th className="px-4 py-3 font-bold">الحالة</th>
                <th className="px-4 py-3 font-bold">الإجمالي</th>
                <th className="px-4 py-3 font-bold">المتبقي</th>
                <th className="px-4 py-3 font-bold">سداد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {purchaseOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#5A6B7D]">
                    لا توجد أوامر شراء مسجلة حالياً.
                  </td>
                </tr>
              ) : (
                purchaseOrders.map((po) => {
                  const st = PO_STATUS_META[po.status];
                  const rem = Math.max(0, Number(po.total_egp || 0) - Number(po.paid_egp || 0));
                  return (
                    <tr key={po.id}>
                      <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">
                        {po.po_number}
                      </td>
                      <td className="px-4 py-3 font-semibold">{po.supplier_name}</td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${st.className}`}>
                          {st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 ltr-num font-bold">{formatEgp(po.total_egp)}</td>
                      <td className="px-4 py-3 ltr-num font-bold text-rose-700">{formatEgp(rem)}</td>
                      <td className="px-4 py-3">
                        {rem > 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              const val = prompt("المبلغ المدفوع للمورد (ج.م):", String(rem));
                              if (val && Number(val) > 0) void markPoPayment(po.id, Number(val));
                            }}
                            className="rounded-lg bg-[#0F233C] px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
                          >
                            سداد
                          </button>
                        ) : (
                          <span className="text-emerald-700 font-bold">خالص ✓</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">
                {modalMode === "payment"
                  ? "تسجيل دفعة جديدة"
                  : modalMode === "expense"
                    ? "تسجيل مصروف على لوحة"
                    : "تسجيل مصروف ثابت للورشة"}
              </h2>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="rounded-lg p-1 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 p-5">
              {modalMode !== "overhead" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold">أمر الشغل</label>
                  <select
                    required
                    value={woId}
                    onChange={(e) => setWoId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                  >
                    {workOrders.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.wo_number} — {w.panel_title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {modalMode === "overhead" ? (
                <select
                  value={overheadCat}
                  onChange={(e) => setOverheadCat(e.target.value as OverheadCategory)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {Object.entries(OVERHEAD_CATEGORIES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              ) : modalMode === "expense" ? (
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {Object.entries(EXPENSE_CATEGORIES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {Object.entries(PAYMENT_METHODS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              )}

              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={
                  modalMode === "payment"
                    ? "البيان (مثال: دفعة مقدمة 50%)"
                    : modalMode === "overhead"
                      ? "البيان (مثال: إيجار شهر يناير)"
                      : "الوصف (مثال: صاج ودهان)"
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              {modalMode === "expense" && (
                <input
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  placeholder="اسم المورد (اختياري)"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              )}
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  type="number"
                  min="1"
                  dir="ltr"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="المبلغ ج.م"
                  className="rounded-xl border border-slate-300 px-3 py-2 text-left text-xs ltr-num"
                />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className={`rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer ${
                    modalMode === "payment"
                      ? "bg-emerald-600"
                      : modalMode === "overhead"
                        ? "bg-[#F26522]"
                        : "bg-[#0F233C]"
                  }`}
                >
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
