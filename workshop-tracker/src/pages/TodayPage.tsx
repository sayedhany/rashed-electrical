import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  ClipboardList,
  MessageCircle,
  Package,
  ShoppingCart,
  TrendingUp,
  Wallet,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAppData } from "@/context/AppDataContext";
import { InquiryDetailDrawer } from "@/components/InquiryDetailDrawer";
import { WorkOrderDetailDrawer } from "@/components/WorkOrderDetailDrawer";
import {
  buildWhatsAppUrl,
  countQcDone,
  daysDiffFromToday,
  followUpQuoteMsg,
  formatEgp,
  formatRelativeDue,
} from "@/lib/format";
import {
  INQUIRY_STAGES,
  PANEL_TYPES,
  WORK_ORDER_STAGES,
  type Inquiry,
  type WorkOrder,
} from "@/types/domain";

export function TodayPage() {
  const {
    inquiries,
    quotations,
    workOrders,
    payments,
    expenses,
    overheadExpenses,
    components,
    purchaseOrders,
    snoozeInquiryFollowup,
  } = useAppData();
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [selectedWo, setSelectedWo] = useState<WorkOrder | null>(null);

  const openInquiries = inquiries.filter(
    (i) => i.stage !== "approved" && i.stage !== "lost",
  );
  const openValue = openInquiries.reduce((sum, i) => {
    const q = quotations.find((qt) => qt.inquiry_id === i.id);
    return sum + Number(q?.selected_price_egp || i.estimated_value_egp || 0);
  }, 0);

  const activeWorkOrders = workOrders.filter((w) => w.stage !== "delivered");
  const totalContract = workOrders.reduce(
    (s, w) => s + Number(w.contract_value_egp || 0),
    0,
  );
  const totalPaid = payments.reduce((s, p) => s + Number(p.amount_egp || 0), 0);
  const totalJobExpenses = expenses.reduce((s, e) => s + Number(e.amount_egp || 0), 0);
  const totalOverhead = overheadExpenses.reduce(
    (s, o) => s + Number(o.amount_egp || 0),
    0,
  );
  const netCashflow = totalPaid - totalJobExpenses - totalOverhead;
  const remainingReceivable = Math.max(0, totalContract - totalPaid);

  const lowStockItems = components.filter(
    (c) => c.min_stock_qty > 0 && c.stock_qty <= c.min_stock_qty,
  );
  const openPos = purchaseOrders.filter(
    (p) => p.status !== "received" && p.status !== "cancelled",
  );

  const dueFollowups = openInquiries
    .filter((i) => {
      const diff = daysDiffFromToday(i.next_followup_at);
      return diff !== null && diff <= 0;
    })
    .sort((a, b) => (a.next_followup_at ?? "").localeCompare(b.next_followup_at ?? ""));

  const liveSelectedInquiry = selectedInquiry
    ? inquiries.find((i) => i.id === selectedInquiry.id) ?? null
    : null;
  const liveSelectedWo = selectedWo
    ? workOrders.find((w) => w.id === selectedWo.id) ?? null
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">لوحة إدارة الورشة</h1>
          <p className="text-sm text-[#5A6B7D]">
            صافي الخزينة، المبيعات، التشغيل، نواقص المخزن، والإجراءات العاجلة في مكان واحد.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/pipeline"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#0F233C] hover:border-[#F26522]"
          >
            المبيعات والتسعير
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/inventory"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#0F233C] hover:border-[#F26522]"
          >
            المخزن والمشتريات
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/workshop"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193456]"
          >
            تشغيل الورشة
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Management KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <div className="col-span-2 rounded-2xl bg-[#0F233C] p-4 text-white lg:col-span-1">
          <div className="flex items-center justify-between text-xs text-white/75">
            <span>صافي الخزينة</span>
            <TrendingUp className="h-4 w-4 text-[#F26522]" />
          </div>
          <div className="mt-2 ltr-num text-xl font-bold text-white">
            {formatEgp(netCashflow)}
          </div>
          <div className="mt-1 text-[10px] text-white/65">
            المحصّل − اللوحات − الثابتة
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>خط المبيعات المفتوح</span>
            <ClipboardList className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 ltr-num text-2xl font-bold text-[#0F233C]">
            {openInquiries.length}
          </div>
          <div className="mt-1 ltr-num text-xs font-semibold text-[#5A6B7D]">
            {formatEgp(openValue)}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>لوحات بالتشغيل</span>
            <Wrench className="h-4 w-4 text-[#0F233C]" />
          </div>
          <div className="mt-2 ltr-num text-2xl font-bold text-[#0F233C]">
            {activeWorkOrders.length}
          </div>
          <div className="mt-1 text-xs text-[#5A6B7D]">
            متابعات اليوم: <strong className="ltr-num text-[#F26522]">{dueFollowups.length}</strong>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>نواقص المخزن</span>
            <Package className="h-4 w-4 text-rose-600" />
          </div>
          <div
            className={`mt-2 ltr-num text-2xl font-bold ${
              lowStockItems.length > 0 ? "text-rose-700" : "text-emerald-700"
            }`}
          >
            {lowStockItems.length}
          </div>
          <div className="mt-1 text-xs text-[#5A6B7D]">
            أوامر شراء مفتوحة: <strong className="ltr-num">{openPos.length}</strong>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>متبقي عند العملاء</span>
            <Wallet className="h-4 w-4 text-emerald-700" />
          </div>
          <div className="mt-2 ltr-num text-xl font-bold text-[#0F233C]">
            {formatEgp(remainingReceivable)}
          </div>
          <div className="mt-1 ltr-num text-xs text-emerald-700">
            محصّل: {formatEgp(totalPaid)}
          </div>
        </div>
      </div>

      {/* Action Alerts: Low Stock & Open POs */}
      {(lowStockItems.length > 0 || openPos.length > 0) && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {lowStockItems.length > 0 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <div className="text-sm font-bold text-rose-900">
                    تنبيه نواقص المخزن ({lowStockItems.length} صنف تحت الحد الأدنى)
                  </div>
                  <div className="text-xs text-rose-800">
                    {lowStockItems
                      .slice(0, 3)
                      .map((c) => c.name_ar)
                      .join(" • ")}
                    {lowStockItems.length > 3 ? "..." : ""}
                  </div>
                </div>
              </div>
              <Link
                to="/inventory"
                className="shrink-0 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                فتح المخزن
              </Link>
            </div>
          )}

          {openPos.length > 0 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
              <div className="flex items-start gap-2.5">
                <ShoppingCart className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" />
                <div>
                  <div className="text-sm font-bold text-indigo-950">
                    {openPos.length} أوامر شراء قيد التوريد
                  </div>
                  <div className="text-xs text-indigo-800">
                    إجمالي قيمة التوريدات المفتوحة:{" "}
                    <strong className="ltr-num">
                      {formatEgp(openPos.reduce((s, p) => s + Number(p.total_egp || 0), 0))}
                    </strong>
                  </div>
                </div>
              </div>
              <Link
                to="/inventory"
                className="shrink-0 rounded-xl bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800"
              >
                متابعة التوريد
              </Link>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Follow-ups due */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0F233C]">
              <CalendarClock className="h-4 w-4 text-[#F26522]" />
              متابعات العملاء المستحقة
            </h2>
            <span className="ltr-num rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-[#F26522]">
              {dueFollowups.length}
            </span>
          </div>

          {dueFollowups.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-[#5A6B7D]">
              مفيش متابعات متأخرة اليوم. شغل نظيف!
            </div>
          ) : (
            <div className="space-y-3">
              {dueFollowups.map((inq) => {
                const quote = quotations.find((q) => q.inquiry_id === inq.id);
                const stageMeta = INQUIRY_STAGES.find((s) => s.id === inq.stage);
                const due = formatRelativeDue(inq.next_followup_at);
                const waUrl = buildWhatsAppUrl(
                  inq.phone_whatsapp,
                  followUpQuoteMsg(
                    inq.customer_name,
                    inq.panel_type,
                    quote ? `${quote.quote_number} ${quote.revision}` : undefined,
                    quote?.selected_price_egp || inq.estimated_value_egp,
                  ),
                );
                return (
                  <div
                    key={inq.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition hover:border-[#F26522]/50"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(inq)}
                        className="text-right cursor-pointer"
                      >
                        <div className="text-sm font-bold text-[#0F233C] hover:text-[#F26522]">
                          {inq.customer_name}
                        </div>
                        <div className="text-xs text-[#5A6B7D]">
                          {PANEL_TYPES[inq.panel_type]}
                          {inq.power_rating ? ` • ${inq.power_rating}` : ""}
                        </div>
                      </button>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          due.tone === "overdue"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {due.text}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {stageMeta && (
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${stageMeta.badgeClass}`}>
                            {stageMeta.label}
                          </span>
                        )}
                        {(quote?.selected_price_egp || inq.estimated_value_egp) > 0 && (
                          <span className="ltr-num text-xs font-bold text-[#0F233C]">
                            {formatEgp(quote?.selected_price_egp || inq.estimated_value_egp)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            واتساب
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => void snoozeInquiryFollowup(inq.id, 3)}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          تأجيل +3 أيام
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Active Workshop Orders */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0F233C]">
              <Wrench className="h-4 w-4 text-[#0F233C]" />
              تشغيل الورشة الآن
            </h2>
            <span className="ltr-num rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#0F233C]">
              {activeWorkOrders.length}
            </span>
          </div>

          {activeWorkOrders.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-[#5A6B7D]">
              لا توجد لوحات قيد التصنيع حالياً.
            </div>
          ) : (
            <div className="space-y-3">
              {activeWorkOrders.map((wo) => {
                const stageMeta = WORK_ORDER_STAGES.find((s) => s.id === wo.stage)!;
                const qc = countQcDone(wo.qc_checklist);
                const due = formatRelativeDue(wo.due_date);
                const paid = payments
                  .filter((p) => p.work_order_id === wo.id)
                  .reduce((s, p) => s + Number(p.amount_egp || 0), 0);
                const rem = Math.max(0, Number(wo.contract_value_egp || 0) - paid);
                return (
                  <button
                    key={wo.id}
                    type="button"
                    onClick={() => setSelectedWo(wo)}
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-right transition hover:border-[#0F233C]/40 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="ltr-num rounded bg-[#0F233C] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {wo.wo_number}
                          </span>
                          <span className="text-sm font-bold text-[#0F233C]">
                            {wo.panel_title}
                          </span>
                        </div>
                        <div className="mt-0.5 text-xs text-[#5A6B7D]">
                          {wo.customer_name} • المسؤول: {wo.assigned_to || "—"}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          due.tone === "overdue"
                            ? "bg-rose-100 text-rose-800"
                            : due.tone === "today" || due.tone === "soon"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {due.text}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-[#0F233C]">
                          {stageMeta.step}/7 • {stageMeta.label}
                        </span>
                        <span className="text-[#5A6B7D]">
                          QC <span className="ltr-num">{qc.done}/{qc.total}</span>
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full bg-[#F26522]"
                          style={{ width: `${(stageMeta.step / 7) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#5A6B7D]">
                      <span>
                        التعاقد: <strong className="ltr-num text-[#0F233C]">{formatEgp(wo.contract_value_egp)}</strong>
                      </span>
                      <span>
                        متبقي: <strong className="ltr-num text-[#F26522]">{formatEgp(rem)}</strong>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <InquiryDetailDrawer
        inquiry={liveSelectedInquiry}
        onClose={() => setSelectedInquiry(null)}
      />
      <WorkOrderDetailDrawer
        workOrder={liveSelectedWo}
        onClose={() => setSelectedWo(null)}
      />
    </div>
  );
}
