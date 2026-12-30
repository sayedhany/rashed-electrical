import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  ClipboardList,
  MessageCircle,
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
  const { inquiries, quotations, workOrders, payments, snoozeInquiryFollowup } =
    useAppData();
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
  const remainingReceivable = Math.max(0, totalContract - totalPaid);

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
          <h1 className="text-2xl font-bold text-[#0F233C]">ملخص اليوم</h1>
          <p className="text-sm text-[#5A6B7D]">
            متابعات العملاء، حالة اللوحات في الورشة، والتحصيل في شاشة واحدة.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/pipeline"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#0F233C] hover:border-[#F26522]"
          >
            الطلبات والعروض
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/workshop"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193456]"
          >
            لوحة الورشة
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>عروض مفتوحة</span>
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
            <span>متابعات مستحقة</span>
            <CalendarClock className="h-4 w-4 text-[#F26522]" />
          </div>
          <div
            className={`mt-2 ltr-num text-2xl font-bold ${
              dueFollowups.length > 0 ? "text-[#F26522]" : "text-emerald-700"
            }`}
          >
            {dueFollowups.length}
          </div>
          <div className="mt-1 text-xs text-[#5A6B7D]">
            {dueFollowups.length > 0 ? "تحتاج تواصل اليوم" : "كله متابع تمام"}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>لوحات بالورشة</span>
            <Wrench className="h-4 w-4 text-[#0F233C]" />
          </div>
          <div className="mt-2 ltr-num text-2xl font-bold text-[#0F233C]">
            {activeWorkOrders.length}
          </div>
          <div className="mt-1 text-xs text-[#5A6B7D]">قيد التصنيع والفحص</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#5A6B7D]">
            <span>متبقي عند العملاء</span>
            <Wallet className="h-4 w-4 text-emerald-700" />
          </div>
          <div className="mt-2 ltr-num text-xl font-bold text-[#0F233C] sm:text-2xl">
            {formatEgp(remainingReceivable)}
          </div>
          <div className="mt-1 ltr-num text-xs text-emerald-700">
            محصّل: {formatEgp(totalPaid)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Follow-ups due */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0F233C]">
              <AlertTriangle className="h-4 w-4 text-[#F26522]" />
              متابعات اليوم والمتأخرة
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
              اللوحات الشغالة في الورشة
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
                          {wo.customer_name}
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
