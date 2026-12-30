import { useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2, Wallet, X } from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { calcMargin, formatDateAr, formatEgp, todayIso } from "@/lib/format";
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
  type ExpenseCategory,
  type PaymentMethod,
} from "@/types/domain";

export function FinancePage() {
  const {
    workOrders,
    payments,
    expenses,
    addPayment,
    deletePayment,
    addExpense,
    deleteExpense,
  } = useAppData();

  const [tab, setTab] = useState<"jobs" | "payments" | "expenses">("jobs");
  const [filter, setFilter] = useState<"all" | "balance" | "margin_alert">("all");
  const [modalMode, setModalMode] = useState<"payment" | "expense" | null>(null);
  const [woId, setWoId] = useState("");
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("components");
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
      const contract = Number(wo.contract_value_egp || 0);
      const remaining = Math.max(0, contract - paid);
      const margin = calcMargin(contract, spent);
      return { wo, contract, paid, remaining, spent, margin };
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
  const totalProfit = totalContract - totalSpent;
  const avgMargin = totalContract > 0 ? (totalProfit / totalContract) * 100 : 0;

  function openModal(mode: "payment" | "expense", preselectedWo?: string) {
    setModalMode(mode);
    setWoId(preselectedWo || workOrders[0]?.id || "");
    setLabel(mode === "payment" ? "دفعة" : "");
    setAmount("");
    setSupplier("");
    setDate(todayIso());
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!woId || !Number(amount)) return;
    if (modalMode === "payment") {
      await addPayment({
        work_order_id: woId,
        label: label.trim() || "دفعة",
        amount_egp: Number(amount),
        paid_at: date,
        method,
        notes: "",
      });
    } else if (modalMode === "expense") {
      await addExpense({
        work_order_id: woId,
        category,
        supplier_name: supplier.trim(),
        description: label.trim() || EXPENSE_CATEGORIES[category],
        amount_egp: Number(amount),
        spent_at: date,
      });
    }
    setModalMode(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">الدفعات والربحية</h1>
          <p className="text-sm text-[#5A6B7D]">
            تتبع التحصيل من العملاء والمصاريف الفعلية وصافي ربح كل لوحة بدون تعقيد.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={workOrders.length === 0}
            onClick={() => openModal("payment")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            تسجيل دفعة
          </button>
          <button
            type="button"
            disabled={workOrders.length === 0}
            onClick={() => openModal("expense")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193456] disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            تسجيل مصروف
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-[#5A6B7D]">إجمالي التعاقدات</div>
          <div className="mt-1 ltr-num text-xl font-bold text-[#0F233C]">
            {formatEgp(totalContract)}
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <div className="text-xs text-emerald-800">المحصّل</div>
          <div className="mt-1 ltr-num text-xl font-bold text-emerald-900">
            {formatEgp(totalPaid)}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="text-xs text-amber-800">المتبقي عند العملاء</div>
          <div className="mt-1 ltr-num text-xl font-bold text-amber-900">
            {formatEgp(totalRemaining)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <div className="text-xs text-[#5A6B7D]">المصاريف الفعلية</div>
          <div className="mt-1 ltr-num text-xl font-bold text-[#0F233C]">
            {formatEgp(totalSpent)}
          </div>
        </div>
        <div className="col-span-2 rounded-2xl bg-[#0F233C] p-4 text-white lg:col-span-1">
          <div className="flex items-center justify-between text-xs text-white/75">
            <span>صافي الربح</span>
            <Wallet className="h-4 w-4 text-[#F26522]" />
          </div>
          <div className="mt-1 ltr-num text-xl font-bold text-white">
            {formatEgp(totalProfit)}
          </div>
          <div className="mt-0.5 ltr-num text-[11px] font-semibold text-[#F26522]">
            {avgMargin.toFixed(1)}% متوسط الهامش
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1 rounded-xl border border-slate-200 bg-white p-1">
          {[
            { id: "jobs", label: `ربحية اللوحات (${rows.length})` },
            { id: "payments", label: `الدفعات (${payments.length})` },
            { id: "expenses", label: `المصاريف (${expenses.length})` },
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
          <table className="w-full min-w-[780px] text-right text-xs">
            <thead className="border-b border-slate-200 bg-[#F4F6F9] text-[#5A6B7D]">
              <tr>
                <th className="px-4 py-3 font-bold">أمر الشغل</th>
                <th className="px-4 py-3 font-bold">التعاقد</th>
                <th className="px-4 py-3 font-bold">المحصّل</th>
                <th className="px-4 py-3 font-bold">المتبقي</th>
                <th className="px-4 py-3 font-bold">المصاريف</th>
                <th className="px-4 py-3 font-bold">الربح والهامش</th>
                <th className="px-4 py-3 font-bold">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map(({ wo, contract, paid, remaining, spent, margin }) => (
                <tr key={wo.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="ltr-num font-bold text-[#0F233C]">{wo.wo_number}</div>
                    <div className="text-[11px] text-[#5A6B7D]">{wo.panel_title}</div>
                  </td>
                  <td className="px-4 py-3 ltr-num font-bold">{formatEgp(contract)}</td>
                  <td className="px-4 py-3 ltr-num font-semibold text-emerald-700">{formatEgp(paid)}</td>
                  <td className="px-4 py-3 ltr-num font-bold text-[#F26522]">{formatEgp(remaining)}</td>
                  <td className="px-4 py-3 ltr-num text-slate-700">{formatEgp(spent)}</td>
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

      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F233C]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-bold text-[#0F233C]">
                {modalMode === "payment" ? "تسجيل دفعة جديدة" : "تسجيل مصروف على لوحة"}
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
              {modalMode === "expense" ? (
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
                placeholder={modalMode === "payment" ? "البيان (مثال: دفعة مقدمة 50%)" : "الوصف (مثال: صاج ودهان)"}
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
                    modalMode === "payment" ? "bg-emerald-600" : "bg-[#0F233C]"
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
