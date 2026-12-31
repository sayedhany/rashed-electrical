import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  MessageCircle,
  Plus,
  Search,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { InquiryDetailDrawer } from "@/components/InquiryDetailDrawer";
import { QuickInquiryModal } from "@/components/QuickInquiryModal";
import {
  buildWhatsAppUrl,
  followUpQuoteMsg,
  formatEgp,
  formatRelativeDue,
} from "@/lib/format";
import {
  INQUIRY_SOURCES,
  INQUIRY_STAGES,
  PANEL_TYPES,
  type Inquiry,
  type InquirySource,
  type InquiryStage,
  type PanelType,
} from "@/types/domain";

export function PipelinePage() {
  const { inquiries, quotations, moveInquiryStage } = useAppData();
  const [view, setView] = useState<"kanban" | "table">("kanban");
  const [search, setSearch] = useState("");
  const [panelFilter, setPanelFilter] = useState<PanelType | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<InquirySource | "all">("all");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [newOpen, setNewOpen] = useState(false);

  function getPrimaryQuote(inquiryId: string) {
    const list = quotations.filter((qt) => qt.inquiry_id === inquiryId);
    return list.find((qt) => qt.status !== "superseded") ?? list[0] ?? null;
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((i) => {
      if (panelFilter !== "all" && i.panel_type !== panelFilter) return false;
      if (sourceFilter !== "all" && i.source !== sourceFilter) return false;
      if (!q) return true;
      const matchesInquiry =
        i.customer_name.toLowerCase().includes(q) ||
        i.company_name.toLowerCase().includes(q) ||
        i.code.toLowerCase().includes(q) ||
        i.area.toLowerCase().includes(q) ||
        i.phone_whatsapp.includes(q) ||
        (i.power_rating ?? "").toLowerCase().includes(q) ||
        (i.notes ?? "").toLowerCase().includes(q);
      if (matchesInquiry) return true;
      return quotations.some(
        (qt) =>
          qt.inquiry_id === i.id &&
          (qt.quote_number.toLowerCase().includes(q) ||
            qt.title.toLowerCase().includes(q)),
      );
    });
  }, [inquiries, quotations, search, panelFilter, sourceFilter]);

  const liveSelected = selectedInquiry
    ? inquiries.find((i) => i.id === selectedInquiry.id) ?? null
    : null;

  function moveStep(inq: Inquiry, delta: number) {
    const idx = INQUIRY_STAGES.findIndex((s) => s.id === inq.stage);
    const next = INQUIRY_STAGES[idx + delta];
    if (next) void moveInquiryStage(inq.id, next.id);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#0F233C]">الطلبات وعروض الأسعار</h1>
          <p className="text-sm text-[#5A6B7D]">
            تتبع كل رسالة واتس وعرض سعر وإصداراته (R0/R1/R2) لحد التعميد.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setNewOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#D95516] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          طلب جديد
        </button>
      </div>

      {/* Filters & View Switch */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم، الشركة، الكود، المنطقة..."
            className="w-full rounded-xl border border-slate-200 bg-[#F4F6F9] py-2 pr-9 pl-3 text-xs outline-none focus:border-[#F26522] focus:bg-white"
          />
        </div>
        <select
          value={panelFilter}
          onChange={(e) => setPanelFilter(e.target.value as PanelType | "all")}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
        >
          <option value="all">كل اللوحات</option>
          {Object.entries(PANEL_TYPES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value as InquirySource | "all")}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
        >
          <option value="all">كل المصادر</option>
          {Object.entries(INQUIRY_SOURCES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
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
            onClick={() => setView("table")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
              view === "table" ? "bg-white text-[#0F233C] shadow-xs" : "text-[#5A6B7D]"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            جدول
          </button>
        </div>
      </div>

      {/* Kanban View */}
      {view === "kanban" ? (
        <div className="kanban-scroll flex gap-3 overflow-x-auto pb-3">
          {INQUIRY_STAGES.map((stage, stageIdx) => {
            const items = filtered.filter((i) => i.stage === stage.id);
            const sumValue = items.reduce((s, i) => {
              const q = getPrimaryQuote(i.id);
              return s + Number(q?.selected_price_egp || i.estimated_value_egp || 0);
            }, 0);
            return (
              <div
                key={stage.id}
                className={`flex w-[275px] shrink-0 flex-col rounded-2xl border border-slate-200 border-t-4 ${stage.headerBorder} bg-slate-100/70 p-2.5`}
              >
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <div>
                    <div className="text-xs font-bold text-[#0F233C]">{stage.label}</div>
                    {sumValue > 0 && (
                      <div className="ltr-num text-[10px] font-semibold text-[#5A6B7D]">
                        {formatEgp(sumValue)}
                      </div>
                    )}
                  </div>
                  <span className="ltr-num rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#0F233C] shadow-xs">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 px-3 py-6 text-center text-[11px] text-slate-400">
                      لا توجد طلبات
                    </div>
                  ) : (
                    items.map((inq) => {
                      const q = getPrimaryQuote(inq.id);
                      const due = formatRelativeDue(inq.next_followup_at);
                      const waUrl = buildWhatsAppUrl(
                        inq.phone_whatsapp,
                        followUpQuoteMsg(
                          inq.customer_name,
                          inq.panel_type,
                          q ? `${q.quote_number} ${q.revision}` : undefined,
                          q?.selected_price_egp || inq.estimated_value_egp,
                        ),
                      );
                      return (
                        <div
                          key={inq.id}
                          className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs transition hover:border-[#F26522]/60"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedInquiry(inq)}
                            className="block w-full text-right cursor-pointer"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="ltr-num text-[10px] font-bold text-[#5A6B7D]">
                                {inq.code}
                              </span>
                              {inq.next_followup_at && (
                                <span
                                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                    due.tone === "overdue"
                                      ? "bg-rose-100 text-rose-800"
                                      : due.tone === "today"
                                        ? "bg-amber-100 text-amber-800"
                                        : "bg-slate-100 text-slate-600"
                                  }`}
                                >
                                  {due.text}
                                </span>
                              )}
                            </div>
                            <div className="mt-1 text-xs font-bold text-[#0F233C]">
                              {inq.customer_name}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#5A6B7D]">
                              {PANEL_TYPES[inq.panel_type]}
                              {inq.power_rating ? ` • ${inq.power_rating}` : ""}
                            </div>
                            {(q?.selected_price_egp || inq.estimated_value_egp) > 0 && (
                              <div className="mt-2 flex items-center justify-between text-xs">
                                <span className="ltr-num font-bold text-[#0F233C]">
                                  {formatEgp(q?.selected_price_egp || inq.estimated_value_egp)}
                                </span>
                                {q && (
                                  <span className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                                    {q.revision}
                                  </span>
                                )}
                              </div>
                            )}
                          </button>

                          <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-2">
                            <div className="flex items-center gap-1">
                              {stageIdx > 0 && (
                                <button
                                  type="button"
                                  onClick={() => moveStep(inq, -1)}
                                  className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                                  title="المرحلة السابقة"
                                >
                                  <ChevronRight className="h-3.5 w-3.5" />
                                </button>
                              )}
                              {stageIdx < INQUIRY_STAGES.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => moveStep(inq, 1)}
                                  className="rounded-lg border border-slate-200 p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                                  title="المرحلة التالية"
                                >
                                  <ChevronLeft className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                            {waUrl && (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-emerald-700"
                              >
                                <MessageCircle className="h-3 w-3" />
                                واتس
                              </a>
                            )}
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
                <th className="px-4 py-3 font-bold">الكود</th>
                <th className="px-4 py-3 font-bold">العميل / الشركة</th>
                <th className="px-4 py-3 font-bold">نوع اللوحة</th>
                <th className="px-4 py-3 font-bold">المرحلة</th>
                <th className="px-4 py-3 font-bold">القيمة</th>
                <th className="px-4 py-3 font-bold">المتابعة</th>
                <th className="px-4 py-3 font-bold">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((inq) => {
                const q = getPrimaryQuote(inq.id);
                const due = formatRelativeDue(inq.next_followup_at);
                const waUrl = buildWhatsAppUrl(
                  inq.phone_whatsapp,
                  followUpQuoteMsg(
                    inq.customer_name,
                    inq.panel_type,
                    q?.quote_number,
                    q?.selected_price_egp || inq.estimated_value_egp,
                  ),
                );
                return (
                  <tr key={inq.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">{inq.code}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(inq)}
                        className="text-right font-bold text-[#0F233C] hover:text-[#F26522] cursor-pointer"
                      >
                        {inq.customer_name}
                      </button>
                      <div className="text-[11px] text-[#5A6B7D]">{inq.company_name}</div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {PANEL_TYPES[inq.panel_type]}
                      {inq.power_rating ? ` (${inq.power_rating})` : ""}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={inq.stage}
                        onChange={(e) =>
                          void moveInquiryStage(inq.id, e.target.value as InquiryStage)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold"
                      >
                        {INQUIRY_STAGES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 ltr-num font-bold text-[#0F233C]">
                      {formatEgp(q?.selected_price_egp || inq.estimated_value_egp)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          due.tone === "overdue"
                            ? "bg-rose-100 text-rose-800"
                            : due.tone === "today"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {due.text}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedInquiry(inq)}
                          className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                        >
                          تفاصيل
                        </button>
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <InquiryDetailDrawer
        inquiry={liveSelected}
        onClose={() => setSelectedInquiry(null)}
      />
      <QuickInquiryModal open={newOpen} onClose={() => setNewOpen(false)} />
    </div>
  );
}
