import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Calculator,
  CheckCircle2,
  FileText,
  MessageCircle,
  Paperclip,
  Plus,
  Printer,
  Trash2,
  Upload,
  Wrench,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "@/context/AppDataContext";
import { BomBuilderModal } from "@/components/BomBuilderModal";
import { printQuotationPdf } from "@/lib/printDocs";
import {
  buildWhatsAppUrl,
  calcMargin,
  followUpQuoteMsg,
  formatDateAr,
  formatEgp,
  nextCode,
  sendQuoteMsg,
  todayIso,
} from "@/lib/format";
import {
  INQUIRY_SOURCES,
  INQUIRY_STAGES,
  PANEL_TYPES,
  QUOTATION_STATUS_LABELS,
  TIER_PREFERENCES,
  type ActivityKind,
  type Inquiry,
  type InquiryStage,
  type PanelType,
  type QuotationStatus,
} from "@/types/domain";

interface Props {
  inquiry: Inquiry | null;
  onClose: () => void;
}

export function InquiryDetailDrawer({ inquiry, onClose }: Props) {
  const navigate = useNavigate();
  const {
    quotations,
    activities,
    workOrders,
    updateInquiry,
    moveInquiryStage,
    deleteInquiry,
    addQuotation,
    updateQuotation,
    deleteQuotation,
    convertInquiryToWorkOrder,
    logActivity,
    uploadAttachment,
  } = useAppData();

  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [qNumber, setQNumber] = useState("");
  const [qRevision, setQRevision] = useState("R0");
  const [qTitle, setQTitle] = useState("");
  const [qTier1, setQTier1] = useState("");
  const [qTier2, setQTier2] = useState("");
  const [qSelected, setQSelected] = useState("");
  const [qCost, setQCost] = useState("");
  const [qVat, setQVat] = useState(false);
  const [qValidDays, setQValidDays] = useState("7");
  const [qPdfUrl, setQPdfUrl] = useState("");
  const [qNotes, setQNotes] = useState("");
  const [converting, setConverting] = useState(false);
  const [bomOpen, setBomOpen] = useState(false);
  const [bomBaseQuote, setBomBaseQuote] = useState<typeof quotations[number] | null>(null);

  const [actKind, setActKind] = useState<ActivityKind>("whatsapp");
  const [actText, setActText] = useState("");

  if (!inquiry) return null;

  const inquiryQuotes = quotations.filter((q) => q.inquiry_id === inquiry.id);
  const inquiryActivities = activities.filter(
    (a) => a.entity_type === "inquiry" && a.entity_id === inquiry.id,
  );
  const linkedWo = workOrders.find((w) => w.inquiry_id === inquiry.id);
  const latestQuote = inquiryQuotes[0];

  const followWaUrl = buildWhatsAppUrl(
    inquiry.phone_whatsapp,
    followUpQuoteMsg(
      inquiry.customer_name,
      inquiry.panel_type,
      latestQuote ? `${latestQuote.quote_number} ${latestQuote.revision}` : undefined,
      latestQuote?.selected_price_egp || inquiry.estimated_value_egp,
    ),
  );

  function openNewQuoteForm(fromBase?: { quote_number: string; revision: string; title: string; tier1: number | null; tier2: number | null; selected: number; cost: number }) {
    if (fromBase) {
      const revMatch = fromBase.revision.match(/\d+/);
      const nextRev = `R${revMatch ? Number(revMatch[0]) + 1 : 1}`;
      setQNumber(fromBase.quote_number);
      setQRevision(nextRev);
      setQTitle(fromBase.title);
      setQTier1(fromBase.tier1 ? String(fromBase.tier1) : "");
      setQTier2(fromBase.tier2 ? String(fromBase.tier2) : "");
      setQSelected(fromBase.selected ? String(fromBase.selected) : "");
      setQCost(fromBase.cost ? String(fromBase.cost) : "");
    } else {
      setQNumber(nextCode("SH-QT", quotations.map((q) => q.quote_number)));
      setQRevision("R0");
      setQTitle(`${PANEL_TYPES[inquiry!.panel_type]} ${inquiry!.power_rating}`.trim());
      setQTier1("");
      setQTier2("");
      setQSelected("");
      setQCost("");
    }
    setQVat(false);
    setQValidDays("7");
    setQPdfUrl("");
    setQNotes("");
    setShowQuoteForm(true);
  }

  async function handleSaveQuote(e: FormEvent) {
    e.preventDefault();
    if (!inquiry) return;
    const t1 = qTier1 ? Number(qTier1) : null;
    const t2 = qTier2 ? Number(qTier2) : null;
    const selected = Number(qSelected || t2 || t1 || 0);
    const cost = Number(qCost || 0);

    // Mark previous revisions of same quote number as superseded
    const sameNumber = inquiryQuotes.filter((q) => q.quote_number === qNumber.trim());
    for (const prev of sameNumber) {
      if (prev.status !== "superseded" && prev.status !== "accepted") {
        await updateQuotation(prev.id, { status: "superseded" });
      }
    }

    await addQuotation({
      inquiry_id: inquiry.id,
      quote_number: qNumber.trim() || nextCode("SH-QT", quotations.map((q) => q.quote_number)),
      revision: qRevision.trim() || "R0",
      title: qTitle.trim() || inquiry.customer_name,
      tier1_price_egp: t1,
      tier2_price_egp: t2,
      selected_price_egp: selected,
      estimated_cost_egp: cost,
      vat_included: qVat,
      sent_at: todayIso(),
      valid_days: Number(qValidDays) || 7,
      status: "sent",
      pdf_url: qPdfUrl.trim(),
      notes: qNotes.trim(),
    });

    if (inquiry.stage === "new" || inquiry.stage === "quoting") {
      await moveInquiryStage(inquiry.id, "quote_sent");
    }
    setShowQuoteForm(false);
  }

  async function handleConvert(quoteId?: string) {
    if (!inquiry) return;
    setConverting(true);
    try {
      await convertInquiryToWorkOrder(inquiry.id, quoteId);
      onClose();
      navigate("/workshop");
    } finally {
      setConverting(false);
    }
  }

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    if (!inquiry || !e.target.files?.[0]) return;
    const file = e.target.files[0];
    const att = await uploadAttachment(file, `inquiries/${inquiry.id}`);
    await updateInquiry(inquiry.id, {
      attachments: [...(inquiry.attachments ?? []), att],
    });
    await logActivity("inquiry", inquiry.id, "note", `تم إرفاق ملف: ${file.name}`);
    e.target.value = "";
  }

  async function handleAddActivity(e: FormEvent) {
    e.preventDefault();
    if (!inquiry || !actText.trim()) return;
    await logActivity("inquiry", inquiry.id, actKind, actText.trim());
    setActText("");
  }

  const formPreviewMargin = calcMargin(
    Number(qSelected || qTier2 || qTier1 || 0),
    Number(qCost || 0),
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0F233C]/55">
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-[#0F233C] px-5 py-4 text-white">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ltr-num rounded bg-[#F26522] px-2 py-0.5 text-[11px] font-bold">
                {inquiry.code}
              </span>
              <span className="text-xs text-white/75">
                {INQUIRY_SOURCES[inquiry.source]}
              </span>
            </div>
            <h2 className="mt-1 truncate text-lg font-bold">
              {inquiry.customer_name}
            </h2>
            {inquiry.company_name && (
              <p className="truncate text-xs text-white/75">
                {inquiry.company_name}
                {inquiry.area ? ` • ${inquiry.area}` : ""}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Strip */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-[#F4F6F9] px-5 py-3">
          {followWaUrl && (
            <a
              href={followWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              واتساب متابعة
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setBomBaseQuote(latestQuote ?? null);
              setBomOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#193456] cursor-pointer"
          >
            <Calculator className="h-4 w-4 text-[#F26522]" />
            بناء مقايسة BOM وتسعير
          </button>
          <button
            type="button"
            onClick={() => openNewQuoteForm()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0F233C] hover:bg-slate-50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            عرض سريع
          </button>
          {linkedWo ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate("/workshop");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 px-3.5 py-2 text-xs font-bold text-emerald-900 cursor-pointer"
            >
              <Wrench className="h-4 w-4" />
              في الورشة: <span className="ltr-num">{linkedWo.wo_number}</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={converting}
              onClick={() => void handleConvert(latestQuote?.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F26522] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#D95516] disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {converting ? "جاري التحويل..." : "تعميد وتحويل لأمر شغل ✓"}
            </button>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Core Details */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-bold text-[#0F233C]">بيانات الطلب والمتابعة</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  المرحلة الحالية
                </label>
                <select
                  value={inquiry.stage}
                  onChange={(e) => void moveInquiryStage(inquiry.id, e.target.value as InquiryStage)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold outline-none focus:border-[#F26522]"
                >
                  {INQUIRY_STAGES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  معاد المتابعة القادمة
                </label>
                <input
                  type="date"
                  value={inquiry.next_followup_at ?? ""}
                  onChange={(e) =>
                    void updateInquiry(inquiry.id, {
                      next_followup_at: e.target.value || null,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#F26522]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  نوع اللوحة
                </label>
                <select
                  value={inquiry.panel_type}
                  onChange={(e) =>
                    void updateInquiry(inquiry.id, {
                      panel_type: e.target.value as PanelType,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#F26522]"
                >
                  {Object.entries(PANEL_TYPES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  القدرة / الأمبير
                </label>
                <input
                  type="text"
                  value={inquiry.power_rating}
                  onChange={(e) =>
                    void updateInquiry(inquiry.id, { power_rating: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#F26522]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  رقم الواتساب
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={inquiry.phone_whatsapp}
                  onChange={(e) =>
                    void updateInquiry(inquiry.id, { phone_whatsapp: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-left text-xs outline-none focus:border-[#F26522]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                  الفئة المفضلة
                </label>
                <select
                  value={inquiry.tier_preference}
                  onChange={(e) =>
                    void updateInquiry(inquiry.id, {
                      tier_preference: e.target.value as Inquiry["tier_preference"],
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs outline-none focus:border-[#F26522]"
                >
                  {Object.entries(TIER_PREFERENCES).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#5A6B7D]">
                ملاحظات فنية
              </label>
              <textarea
                rows={2}
                value={inquiry.notes}
                onChange={(e) =>
                  void updateInquiry(inquiry.id, { notes: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#F26522]"
              />
            </div>
          </section>

          {/* Quotations Section */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F233C]">
                <FileText className="h-4 w-4 text-[#F26522]" />
                عروض الأسعار والإصدارات ({inquiryQuotes.length})
              </h3>
              <button
                type="button"
                onClick={() => openNewQuoteForm()}
                className="text-xs font-bold text-[#F26522] hover:underline cursor-pointer"
              >
                + إضافة عرض
              </button>
            </div>

            {showQuoteForm && (
              <form
                onSubmit={handleSaveQuote}
                className="space-y-3 rounded-xl border border-[#F26522]/30 bg-orange-50/40 p-3.5"
              >
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="mb-1 block text-[11px] font-semibold">رقم العرض</label>
                    <input
                      required
                      dir="ltr"
                      value={qNumber}
                      onChange={(e) => setQNumber(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">الإصدار</label>
                    <input
                      required
                      dir="ltr"
                      value={qRevision}
                      onChange={(e) => setQRevision(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold">عنوان العرض</label>
                  <input
                    required
                    value={qTitle}
                    onChange={(e) => setQTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">فئة 1 (ممتاز)</label>
                    <input
                      type="number"
                      min="0"
                      dir="ltr"
                      value={qTier1}
                      onChange={(e) => setQTier1(e.target.value)}
                      placeholder="ج.م"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">فئة 2 (اقتصادي)</label>
                    <input
                      type="number"
                      min="0"
                      dir="ltr"
                      value={qTier2}
                      onChange={(e) => setQTier2(e.target.value)}
                      placeholder="ج.م"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">السعر المعتمد</label>
                    <input
                      type="number"
                      min="0"
                      dir="ltr"
                      value={qSelected}
                      onChange={(e) => setQSelected(e.target.value)}
                      placeholder="ج.م"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">التكلفة التقديرية</label>
                    <input
                      type="number"
                      min="0"
                      dir="ltr"
                      value={qCost}
                      onChange={(e) => setQCost(e.target.value)}
                      placeholder="ج.م"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                </div>

                {formPreviewMargin.status !== "none" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs border border-slate-200">
                    <span>
                      صافي الربح المتوقع:{" "}
                      <strong className="ltr-num">{formatEgp(formPreviewMargin.profit)}</strong>{" "}
                      (<span className="ltr-num">{formPreviewMargin.pct.toFixed(1)}%</span>)
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${formPreviewMargin.className}`}>
                      {formPreviewMargin.label}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[11px] font-semibold">
                      اسم ملف PDF أو رابط العرض
                    </label>
                    <input
                      dir="ltr"
                      value={qPdfUrl}
                      onChange={(e) => setQPdfUrl(e.target.value)}
                      placeholder="SH-QT-2026-XXX.pdf"
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold">الصلاحية (يوم)</label>
                    <input
                      type="number"
                      min="1"
                      dir="ltr"
                      value={qValidDays}
                      onChange={(e) => setQValidDays(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-left text-xs ltr-num"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F233C]">
                  <input
                    type="checkbox"
                    checked={qVat}
                    onChange={(e) => setQVat(e.target.checked)}
                    className="rounded border-slate-300 accent-[#F26522]"
                  />
                  السعر شامل ضريبة القيمة المضافة 14%
                </label>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowQuoteForm(false)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#F26522] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
                  >
                    حفظ عرض السعر
                  </button>
                </div>
              </form>
            )}

            {inquiryQuotes.length === 0 && !showQuoteForm ? (
              <p className="py-4 text-center text-xs text-[#5A6B7D]">
                مفيش عروض أسعار متسجلة للطلب ده لسه.
              </p>
            ) : (
              <div className="space-y-2.5">
                {inquiryQuotes.map((q) => {
                  const margin = calcMargin(q.selected_price_egp, q.estimated_cost_egp);
                  const sendWa = buildWhatsAppUrl(
                    inquiry.phone_whatsapp,
                    sendQuoteMsg(
                      inquiry.customer_name,
                      q.quote_number,
                      q.revision,
                      q.title,
                      q.tier1_price_egp,
                      q.tier2_price_egp,
                      q.selected_price_egp,
                    ),
                  );
                  const statusMeta = QUOTATION_STATUS_LABELS[q.status];
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="ltr-num text-xs font-bold text-[#0F233C]">
                              {q.quote_number}
                            </span>
                            <span className="ltr-num rounded bg-[#0F233C] px-1.5 py-0.5 text-[10px] font-bold text-white">
                              {q.revision}
                            </span>
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${statusMeta.className}`}>
                              {statusMeta.label}
                            </span>
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-slate-700">
                            {q.title}
                          </div>
                        </div>
                        <div className="text-left">
                          <div className="ltr-num text-sm font-bold text-[#0F233C]">
                            {formatEgp(q.selected_price_egp)}
                          </div>
                          <div className="text-[10px] text-[#5A6B7D]">
                            {q.vat_included ? "شامل الضريبة" : "غير شامل 14%"} • {formatDateAr(q.sent_at)}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#5A6B7D]">
                        {q.tier2_price_egp ? (
                          <span>
                            اقتصادي: <strong className="ltr-num text-slate-800">{formatEgp(q.tier2_price_egp)}</strong>
                          </span>
                        ) : null}
                        {q.tier1_price_egp ? (
                          <span>
                            ممتاز: <strong className="ltr-num text-slate-800">{formatEgp(q.tier1_price_egp)}</strong>
                          </span>
                        ) : null}
                        {q.estimated_cost_egp > 0 && (
                          <span className={`rounded px-1.5 py-0.5 font-semibold ${margin.className}`}>
                            هامش: <span className="ltr-num">{margin.pct.toFixed(1)}%</span>
                          </span>
                        )}
                        {q.pdf_url &&
                          (/^(\/|https?:\/\/)/.test(q.pdf_url) ? (
                            <a
                              href={q.pdf_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-latin text-[#0F233C] hover:text-[#F26522] hover:underline"
                            >
                              <Paperclip className="h-3 w-3" />
                              {q.pdf_url.split("/").pop() || q.pdf_url}
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-latin text-slate-700">
                              <Paperclip className="h-3 w-3" />
                              {q.pdf_url}
                            </span>
                          ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <select
                            value={q.status}
                            onChange={(e) =>
                              void updateQuotation(q.id, {
                                status: e.target.value as QuotationStatus,
                              })
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold"
                          >
                            {Object.entries(QUOTATION_STATUS_LABELS).map(([k, v]) => (
                              <option key={k} value={k}>
                                {v.label}
                              </option>
                            ))}
                          </select>
                          {q.pdf_url && /^(\/|https?:\/\/)/.test(q.pdf_url) && (
                            <a
                              href={q.pdf_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-[#F26522] px-2 py-1 text-[11px] font-bold text-white hover:bg-[#D95516]"
                            >
                              <FileText className="h-3 w-3" />
                              PDF الأصلي
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => printQuotationPdf(inquiry, q)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0F233C] px-2 py-1 text-[11px] font-bold text-white hover:bg-[#193456] cursor-pointer"
                          >
                            <Printer className="h-3 w-3" />
                            PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setBomBaseQuote(q);
                              setBomOpen(true);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-[#0F233C] hover:bg-slate-100 cursor-pointer"
                          >
                            <Calculator className="h-3 w-3" />
                            BOM R+1
                          </button>
                          {sendWa && (
                            <a
                              href={sendWa}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3 w-3" />
                              إرسال واتس
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => void deleteQuotation(q.id)}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                          title="حذف العرض"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Attachments */}
          <section className="space-y-2 rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0F233C]">
                مرفقات العميل (صور المقايسة / SLD / Excel)
              </h3>
              <label className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-[#0F233C] hover:bg-slate-50 cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                رفع ملف
                <input type="file" className="hidden" onChange={handleFileUpload} />
              </label>
            </div>
            {(inquiry.attachments ?? []).length === 0 ? (
              <p className="text-xs text-[#5A6B7D]">لا توجد مرفقات حتى الآن.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {inquiry.attachments.map((att) => (
                  <a
                    key={att.id}
                    href={att.url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-[#0F233C] hover:bg-slate-100"
                  >
                    <Paperclip className="h-3.5 w-3.5 text-[#F26522]" />
                    {att.name}
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Activity Timeline */}
          <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-bold text-[#0F233C]">سجل المتابعة والنشاط</h3>
            <form onSubmit={handleAddActivity} className="flex flex-col gap-2 sm:flex-row">
              <select
                value={actKind}
                onChange={(e) => setActKind(e.target.value as ActivityKind)}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold"
              >
                <option value="whatsapp">رسالة واتس</option>
                <option value="call">مكالمة</option>
                <option value="note">ملاحظة</option>
              </select>
              <input
                type="text"
                value={actText}
                onChange={(e) => setActText(e.target.value)}
                placeholder="مثال: كلمت المهندس وقال هيرد الخميس..."
                className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-[#F26522]"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#0F233C] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                إضافة
              </button>
            </form>
            <div className="space-y-2">
              {inquiryActivities.length === 0 ? (
                <p className="text-xs text-[#5A6B7D]">لا يوجد سجل نشاط بعد.</p>
              ) : (
                inquiryActivities.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2 text-xs"
                  >
                    <span className="text-slate-800">{a.summary}</span>
                    <span className="shrink-0 text-[10px] text-[#5A6B7D]">
                      {formatDateAr(a.created_at)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                if (confirm("هل أنت متأكد من حذف هذا الطلب وجميع عروضه؟")) {
                  void deleteInquiry(inquiry.id);
                  onClose();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              حذف الطلب
            </button>
          </div>
        </div>
      </div>

      {bomOpen && (
        <BomBuilderModal
          open={bomOpen}
          inquiry={inquiry}
          baseQuotation={bomBaseQuote}
          onClose={() => setBomOpen(false)}
        />
      )}
    </div>
  );
}
