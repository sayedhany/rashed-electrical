export type UserRole = "owner" | "engineer" | "technician" | "accountant";

export type PanelType =
  | "distribution"
  | "motor"
  | "ats"
  | "vfd"
  | "plc"
  | "bms"
  | "fire"
  | "pfc"
  | "custom";

export type InquirySource =
  | "whatsapp"
  | "website"
  | "phone"
  | "walkin"
  | "referral";

export type TierPreference = "both" | "tier1" | "tier2";

export type InquiryStage =
  | "new"
  | "quoting"
  | "quote_sent"
  | "follow_up"
  | "approved"
  | "lost";

export type QuotationStatus =
  | "draft"
  | "sent"
  | "accepted"
  | "rejected"
  | "superseded";

export type WorkOrderStage =
  | "procurement"
  | "mechanical"
  | "assembly"
  | "wiring"
  | "qc_testing"
  | "ready_delivery"
  | "delivered";

export type ProcurementStatus = "needed" | "ordered" | "received";

export type PaymentMethod =
  | "cash"
  | "instapay"
  | "bank_transfer"
  | "vodafone_cash"
  | "cheque";

export type ExpenseCategory =
  | "components"
  | "enclosure"
  | "copper"
  | "consumables"
  | "labor"
  | "transport"
  | "other";

export type ActivityKind =
  | "whatsapp"
  | "call"
  | "note"
  | "stage_change"
  | "quote"
  | "payment"
  | "expense"
  | "qc";

export interface AttachmentItem {
  id: string;
  name: string;
  url: string;
  type?: string;
  added_at: string;
}

export interface ProcurementItem {
  id: string;
  name: string;
  supplier_name: string;
  supplier_phone: string;
  status: ProcurementStatus;
  notes: string;
}

export interface QcChecklist {
  continuity: boolean;
  megger: boolean;
  interlock: boolean;
  phase_sequence: boolean;
  wire_numbering: boolean;
  as_built_printed: boolean;
  photos_taken: boolean;
}

export interface Customer {
  id: string;
  name: string;
  company_name: string;
  phone_whatsapp: string;
  email: string;
  area: string;
  sector: string;
  priority: string;
  decision_maker: string;
  address_note: string;
  target_products: string;
  outreach_status: string;
  next_followup_at: string | null;
  notes: string;
  created_at?: string;
  updated_at?: string;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  brands_or_items: string;
  area: string;
  phone_whatsapp: string;
  email: string;
  website: string;
  address: string;
  used_for_products: string;
  notes: string;
  created_at?: string;
}

export interface Inquiry {
  id: string;
  code: string;
  customer_id: string | null;
  customer_name: string;
  company_name: string;
  phone_whatsapp: string;
  area: string;
  source: InquirySource;
  panel_type: PanelType;
  power_rating: string;
  tier_preference: TierPreference;
  stage: InquiryStage;
  next_followup_at: string | null;
  estimated_value_egp: number;
  notes: string;
  attachments: AttachmentItem[];
  assigned_to: string;
  created_at: string;
  updated_at: string;
}

export interface Quotation {
  id: string;
  inquiry_id: string;
  quote_number: string;
  revision: string;
  title: string;
  tier1_price_egp: number | null;
  tier2_price_egp: number | null;
  selected_price_egp: number;
  estimated_cost_egp: number;
  vat_included: boolean;
  sent_at: string | null;
  valid_days: number;
  status: QuotationStatus;
  pdf_url: string;
  notes: string;
  created_at: string;
}

export interface WorkOrder {
  id: string;
  wo_number: string;
  inquiry_id: string | null;
  quotation_id: string | null;
  customer_id: string | null;
  customer_name: string;
  company_name: string;
  phone_whatsapp: string;
  panel_title: string;
  panel_type: PanelType;
  quantity: number;
  stage: WorkOrderStage;
  due_date: string | null;
  delivered_at: string | null;
  warranty_end_date: string | null;
  contract_value_egp: number;
  assigned_to: string;
  qc_checklist: QcChecklist;
  procurement_items: ProcurementItem[];
  photos: AttachmentItem[];
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  work_order_id: string;
  label: string;
  amount_egp: number;
  paid_at: string;
  method: PaymentMethod;
  notes: string;
  created_at: string;
}

export interface JobExpense {
  id: string;
  work_order_id: string;
  category: ExpenseCategory;
  supplier_name: string;
  description: string;
  amount_egp: number;
  spent_at: string;
  created_at: string;
}

export interface Activity {
  id: string;
  entity_type: "inquiry" | "work_order" | "customer";
  entity_id: string;
  kind: ActivityKind;
  summary: string;
  created_at: string;
}

export const INQUIRY_STAGES: {
  id: InquiryStage;
  label: string;
  shortLabel: string;
  badgeClass: string;
  headerBorder: string;
}[] = [
  {
    id: "new",
    label: "طلب جديد",
    shortLabel: "جديد",
    badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
    headerBorder: "border-t-sky-500",
  },
  {
    id: "quoting",
    label: "جاري التسعير",
    shortLabel: "تسعير",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    headerBorder: "border-t-amber-500",
  },
  {
    id: "quote_sent",
    label: "تم إرسال العرض",
    shortLabel: "مُرسل",
    badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
    headerBorder: "border-t-indigo-500",
  },
  {
    id: "follow_up",
    label: "متابعة / تفاوض",
    shortLabel: "متابعة",
    badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
    headerBorder: "border-t-[#F26522]",
  },
  {
    id: "approved",
    label: "تم التعميد",
    shortLabel: "مُعمّد",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    headerBorder: "border-t-emerald-600",
  },
  {
    id: "lost",
    label: "مرفوض / مؤجل",
    shortLabel: "مؤجل",
    badgeClass: "bg-slate-200 text-slate-700 border-slate-300",
    headerBorder: "border-t-slate-400",
  },
];

export const WORK_ORDER_STAGES: {
  id: WorkOrderStage;
  label: string;
  step: number;
  badgeClass: string;
  headerBorder: string;
}[] = [
  {
    id: "procurement",
    label: "مشتريات وصاج",
    step: 1,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    headerBorder: "border-t-slate-500",
  },
  {
    id: "mechanical",
    label: "تخريم وميكانيكا",
    step: 2,
    badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
    headerBorder: "border-t-sky-500",
  },
  {
    id: "assembly",
    label: "تجميع وبارات نحاس",
    step: 3,
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    headerBorder: "border-t-blue-600",
  },
  {
    id: "wiring",
    label: "توصيل وترقيم",
    step: 4,
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    headerBorder: "border-t-amber-500",
  },
  {
    id: "qc_testing",
    label: "فحص QC",
    step: 5,
    badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
    headerBorder: "border-t-[#F26522]",
  },
  {
    id: "ready_delivery",
    label: "As-Built وجاهز",
    step: 6,
    badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
    headerBorder: "border-t-teal-600",
  },
  {
    id: "delivered",
    label: "تم التسليم + ضمان",
    step: 7,
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    headerBorder: "border-t-emerald-600",
  },
];

export const PANEL_TYPES: Record<PanelType, string> = {
  distribution: "لوحة توزيع (MDB / SDB / DB)",
  motor: "تحكم محركات وطلمبات (DOL / Star-Delta)",
  ats: "تحويل أوتوماتيك (ATS)",
  vfd: "إنفرتر / سوفت ستارتر (VFD)",
  plc: "أتمتة وتحكم (PLC / HMI)",
  bms: "لوحة BMS وتكييف",
  fire: "إنذار وحريق (Fire)",
  pfc: "تحسين معامل القدرة (PFC)",
  custom: "تصميم خاص",
};

export const INQUIRY_SOURCES: Record<InquirySource, string> = {
  whatsapp: "واتساب",
  website: "فورم الموقع",
  phone: "مكالمة تليفون",
  walkin: "زيارة للورشة",
  referral: "ترشيح / شريك",
};

export const TIER_PREFERENCES: Record<TierPreference, string> = {
  both: "عرض فئتين (اقتصادي + ممتاز)",
  tier1: "فئة 1 ممتازة (Schneider / ABB / Siemens)",
  tier2: "فئة 2 اقتصادية (LS / CHINT / Delta)",
};

export const QUOTATION_STATUS_LABELS: Record<
  QuotationStatus,
  { label: string; className: string }
> = {
  draft: { label: "مسودة", className: "bg-slate-100 text-slate-700" },
  sent: { label: "تم الإرسال", className: "bg-indigo-100 text-indigo-800" },
  accepted: { label: "معتمد", className: "bg-emerald-100 text-emerald-800" },
  rejected: { label: "مرفوض", className: "bg-rose-100 text-rose-800" },
  superseded: { label: "نسخة قديمة", className: "bg-amber-50 text-amber-700" },
};

export const QC_CHECKLIST_ITEMS: { key: keyof QcChecklist; label: string }[] = [
  { key: "continuity", label: "فحص الاستمرارية (Continuity Test)" },
  { key: "megger", label: "فحص العزل (Megger Insulation)" },
  { key: "interlock", label: "اختبار الإنترلوك الكهربائي والميكانيكي" },
  { key: "phase_sequence", label: "فحص تتابع الفازات والحماية" },
  { key: "wire_numbering", label: "ترقيم الأسلاك والترامل والألوان" },
  { key: "as_built_printed", label: "طباعة مخطط As-Built داخل الجيب" },
  { key: "photos_taken", label: "تصوير اللوحة (داخل/خارج) قبل الشحن" },
];

export const DEFAULT_QC_CHECKLIST: QcChecklist = {
  continuity: false,
  megger: false,
  interlock: false,
  phase_sequence: false,
  wire_numbering: false,
  as_built_printed: false,
  photos_taken: false,
};

export const PROCUREMENT_STATUS_META: Record<
  ProcurementStatus,
  { label: string; className: string; next: ProcurementStatus }
> = {
  needed: {
    label: "مطلوب",
    className: "bg-rose-100 text-rose-800 border-rose-200",
    next: "ordered",
  },
  ordered: {
    label: "تم الطلب",
    className: "bg-amber-100 text-amber-800 border-amber-200",
    next: "received",
  },
  received: {
    label: "وصل الورشة",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
    next: "needed",
  },
};

export const PAYMENT_METHODS: Record<PaymentMethod, string> = {
  instapay: "إنستاباي (InstaPay)",
  cash: "نقدي (كاش)",
  bank_transfer: "تحويل بنكي",
  vodafone_cash: "محفظة إلكترونية",
  cheque: "شيك",
};

export const EXPENSE_CATEGORIES: Record<ExpenseCategory, string> = {
  components: "مكونات وقواطع",
  enclosure: "صاج ودهان",
  copper: "بارات نحاس",
  consumables: "مستهلكات وسلك وترامل",
  labor: "مصنعية / يوميات",
  transport: "نقل وشحن",
  other: "أخرى",
};

export const OUTREACH_STATUSES = [
  "لم يبدأ",
  "تم التواصل",
  "مهتم / طلب تسعير",
  "متابعة لاحقاً",
  "عميل فعلي",
  "غير مهتم",
] as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  owner: "مالك / مدير",
  engineer: "مهندس تسعير",
  technician: "فني ورشة",
  accountant: "محاسب",
};
