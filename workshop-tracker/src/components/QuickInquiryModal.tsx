import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppData } from "@/context/AppDataContext";
import { addDaysIso, todayIso } from "@/lib/format";
import {
  INQUIRY_SOURCES,
  PANEL_TYPES,
  TIER_PREFERENCES,
  type InquirySource,
  type PanelType,
  type TierPreference,
} from "@/types/domain";

interface QuickInquiryModalProps {
  open: boolean;
  onClose: () => void;
  prefill?: {
    customer_id?: string | null;
    customer_name?: string;
    company_name?: string;
    phone_whatsapp?: string;
    area?: string;
    notes?: string;
  };
}

export function QuickInquiryModal({ open, onClose, prefill }: QuickInquiryModalProps) {
  const { addInquiry } = useAppData();
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState(prefill?.customer_name ?? "");
  const [companyName, setCompanyName] = useState(prefill?.company_name ?? "");
  const [phone, setPhone] = useState(prefill?.phone_whatsapp ?? "");
  const [area, setArea] = useState(prefill?.area ?? "");
  const [source, setSource] = useState<InquirySource>("whatsapp");
  const [panelType, setPanelType] = useState<PanelType>("distribution");
  const [powerRating, setPowerRating] = useState("");
  const [tierPreference, setTierPreference] = useState<TierPreference>("both");
  const [followupDate, setFollowupDate] = useState(addDaysIso(todayIso(), 1));
  const [notes, setNotes] = useState(prefill?.notes ?? "");
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customerName.trim()) return;
    setSaving(true);
    try {
      await addInquiry({
        customer_id: prefill?.customer_id ?? null,
        customer_name: customerName.trim(),
        company_name: companyName.trim(),
        phone_whatsapp: phone.trim(),
        area: area.trim(),
        source,
        panel_type: panelType,
        power_rating: powerRating.trim(),
        tier_preference: tierPreference,
        stage: "new",
        next_followup_at: followupDate || null,
        estimated_value_egp: 0,
        notes: notes.trim(),
        attachments: [],
        assigned_to: "السيد هاني",
      });
      setCustomerName("");
      setCompanyName("");
      setPhone("");
      setArea("");
      setPowerRating("");
      setNotes("");
      onClose();
      navigate("/pipeline");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F233C]/60 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-[#0F233C]">
              تسجيل طلب جديد (واتساب / مكالمة)
            </h2>
            <p className="text-xs text-[#5A6B7D]">
              سجّل البيانات الأساسية في 15 ثانية عشان مفيش عميل يقع
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                اسم العميل / المهندس *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="مثال: م. أحمد سالم"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                الشركة / المصنع
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="اختياري"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                رقم الواتساب
              </label>
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0100 000 0000"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-left text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                المنطقة / الموقع
              </label>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="العبور / العاشر / جسر السويس..."
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                نوع اللوحة
              </label>
              <select
                value={panelType}
                onChange={(e) => setPanelType(e.target.value as PanelType)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F26522]"
              >
                {Object.entries(PANEL_TYPES).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                القدرة / الأمبير
              </label>
              <input
                type="text"
                value={powerRating}
                onChange={(e) => setPowerRating(e.target.value)}
                placeholder="مثال: 250A / 30kW / 50kVAR"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                مصدر الطلب
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as InquirySource)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F26522]"
              >
                {Object.entries(INQUIRY_SOURCES).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
                الفئة المطلوبة
              </label>
              <select
                value={tierPreference}
                onChange={(e) => setTierPreference(e.target.value as TierPreference)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F26522]"
              >
                {Object.entries(TIER_PREFERENCES).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
              تاريخ المتابعة القادمة
            </label>
            <input
              type="date"
              value={followupDate}
              onChange={(e) => setFollowupDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#0F233C]">
              ملاحظات / تفاصيل رسالة الواتساب
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="اكتب أي تفاصيل أو مواصفات ذكرها العميل..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#F26522]"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#F26522] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#D95516] disabled:opacity-60 cursor-pointer"
            >
              {saving ? "جاري الحفظ..." : "حفظ الطلب"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
