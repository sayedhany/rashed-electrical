import {
  PANEL_TYPES,
  type PanelType,
  type PurchaseOrder,
  type QcChecklist,
  type WorkOrder,
} from "@/types/domain";

export function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysIso(baseIso: string | null | undefined, days: number): string {
  const start = baseIso ? new Date(`${baseIso}T12:00:00`) : new Date();
  if (Number.isNaN(start.getTime())) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + days);
    return fallback.toISOString().slice(0, 10);
  }
  start.setDate(start.getDate() + days);
  const y = start.getFullYear();
  const m = String(start.getMonth() + 1).padStart(2, "0");
  const d = String(start.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function daysDiffFromToday(iso: string | null | undefined): number | null {
  if (!iso) return null;
  const target = new Date(`${iso}T12:00:00`);
  const today = new Date(`${todayIso()}T12:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatEgp(amount: number | null | undefined): string {
  const n = Number(amount ?? 0);
  if (!Number.isFinite(n)) return "0 ج.م";
  return `${Math.round(n).toLocaleString("en-US")} ج.م`;
}

export function formatDateAr(iso: string | null | undefined): string {
  if (!iso) return "—";
  const datePart = iso.slice(0, 10);
  const d = new Date(`${datePart}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatRelativeDue(iso: string | null | undefined): {
  text: string;
  tone: "overdue" | "today" | "soon" | "ok" | "none";
} {
  const diff = daysDiffFromToday(iso);
  if (diff === null) return { text: "غير محدد", tone: "none" };
  if (diff < 0) {
    const abs = Math.abs(diff);
    return {
      text: abs === 1 ? "متأخر يوم" : `متأخر ${abs} أيام`,
      tone: "overdue",
    };
  }
  if (diff === 0) return { text: "اليوم", tone: "today" };
  if (diff === 1) return { text: "غداً", tone: "soon" };
  if (diff <= 3) return { text: `خلال ${diff} أيام`, tone: "soon" };
  return { text: `بعد ${diff} يوم`, tone: "ok" };
}

/**
 * Extracts first phone/mobile number from raw CSV strings like:
 * "01001234567 / 0226639950" or "جسر السويس: 0226976663 | 01223262236"
 * and converts Egyptian mobiles (01XXXXXXXXX) to E.164 (201XXXXXXXXX).
 */
export function normalizeEgyptPhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[\u200e\u200f]/g, " ");
  // Prefer Egyptian mobile numbers (010/011/012/015)
  const mobileMatch = cleaned.match(/(?:\+?20|0020|0)?(1[0125]\d{8})/);
  if (mobileMatch) {
    return `20${mobileMatch[1]}`;
  }
  const intlMatch = cleaned.match(/\+?(20\d{9,10})/);
  if (intlMatch) {
    return intlMatch[1];
  }
  return null;
}

export function buildWhatsAppUrl(
  rawPhone: string | null | undefined,
  message: string,
): string | null {
  const e164 = normalizeEgyptPhone(rawPhone);
  if (!e164) return null;
  return `https://wa.me/${e164}?text=${encodeURIComponent(message)}`;
}

export function followUpQuoteMsg(
  name: string,
  panelType: PanelType,
  quoteNumber?: string,
  price?: number,
): string {
  const ref = quoteNumber ? ` (${quoteNumber})` : "";
  const priceText = price && price > 0 ? ` بقيمة ${formatEgp(price)}` : "";
  return `أهلاً بحضرتك يا ${name} 👋\nمعاك السيد هاني من SH للأنظمة الكهربائية والتحكم.\nحبيت أتابع مع حضرتك بخصوص عرض السعر${ref} الخاص بـ ${PANEL_TYPES[panelType]}${priceText}.\nهل في أي استفسار فني أو تعديل في المواصفات أو الفئة (اقتصادي/ممتاز) قبل التعميد؟`;
}

export function sendQuoteMsg(
  name: string,
  quoteNumber: string,
  revision: string,
  title: string,
  tier1?: number | null,
  tier2?: number | null,
  selected?: number,
): string {
  const lines = [
    `أهلاً بحضرتك يا ${name} 👋`,
    `مرفق لحضرتك عرض السعر من *SH للأنظمة الكهربائية والتحكم*`,
    `رقم العرض: ${quoteNumber} (${revision})`,
    `المشروع: ${title}`,
  ];
  if (tier2 && tier2 > 0) lines.push(`• الفئة الاقتصادية (Tier 2): ${formatEgp(tier2)}`);
  if (tier1 && tier1 > 0) lines.push(`• الفئة الممتازة (Tier 1): ${formatEgp(tier1)}`);
  if ((!tier1 && !tier2) && selected && selected > 0) {
    lines.push(`• القيمة: ${formatEgp(selected)}`);
  }
  lines.push("الأسعار غير شاملة ضريبة القيمة المضافة ما لم يُذكر خلاف ذلك، ويشمل مخطط As-Built واختبارات الجودة وضمان سنة.");
  lines.push("للتأكيد أو أي استفسار فني أنا تحت أمرك.");
  return lines.join("\n");
}

export function panelReadyMsg(wo: WorkOrder): string {
  return `أهلاً بحضرتك يا ${wo.customer_name} 👋\nنبلغ حضرتك إن لوحة "${wo.panel_title}" (${wo.wo_number}) وصلت لمرحلة الجاهزية والفحص في ورشة SH للأنظمة الكهربائية والتحكم ✅\nممكن ننسق معاد الاستلام أو التسليم في الموقع.`;
}

export function supplierOrderMsg(
  supplierName: string,
  itemName: string,
  woNumber: string,
): string {
  return `السلام عليكم، تحياتي لشركة ${supplierName}.\nمعاك السيد هاني — ورشة SH للأنظمة الكهربائية والتحكم (جسر السويس).\nممكن تأكيد السعر والتوفر للبند التالي (لأمر شغل ${woNumber}):\n- ${itemName}\nشكراً لحضرتك.`;
}

export function calcMargin(
  sell: number,
  cost: number,
): {
  profit: number;
  pct: number;
  status: "none" | "loss" | "low" | "healthy" | "high";
  label: string;
  className: string;
} {
  if (!sell || sell <= 0) {
    return {
      profit: 0,
      pct: 0,
      status: "none",
      label: "بدون سعر",
      className: "bg-slate-100 text-slate-600",
    };
  }
  const profit = sell - (cost || 0);
  const pct = (profit / sell) * 100;
  if (profit <= 0) {
    return {
      profit,
      pct,
      status: "loss",
      label: "خسارة / بدون هامش",
      className: "bg-rose-100 text-rose-800",
    };
  }
  if (pct < 10) {
    return {
      profit,
      pct,
      status: "low",
      label: "هامش منخفض (<10%)",
      className: "bg-amber-100 text-amber-800",
    };
  }
  if (pct > 30) {
    return {
      profit,
      pct,
      status: "high",
      label: "هامش مرتفع (>30%)",
      className: "bg-sky-100 text-sky-800",
    };
  }
  return {
    profit,
    pct,
    status: "healthy",
    label: "هامش مناسب",
    className: "bg-emerald-100 text-emerald-800",
  };
}

export function nextCode(prefix: string, existingCodes: string[]): string {
  const year = new Date().getFullYear();
  const fullPrefix = `${prefix}-${year}-`;
  let max = 0;
  for (const code of existingCodes) {
    if (code.startsWith(fullPrefix)) {
      const tail = code.slice(fullPrefix.length).match(/^\d+/);
      if (tail) {
        max = Math.max(max, Number(tail[0]));
      }
    }
  }
  return `${fullPrefix}${String(max + 1).padStart(3, "0")}`;
}

export function countQcDone(qc: QcChecklist): { done: number; total: number } {
  const vals = Object.values(qc);
  return {
    done: vals.filter(Boolean).length,
    total: vals.length,
  };
}

export function genId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/** SH standard C110 copper busbar weight formula: W(mm) × T(mm) × L(m) × 0.00896 × qty × (1 + scrap%) */
export function calcCopperWeightKg(
  widthMm: number,
  thicknessMm: number,
  lengthM: number,
  qty: number,
  scrapPct: number,
): number {
  const base =
    Number(widthMm || 0) *
    Number(thicknessMm || 0) *
    Number(lengthM || 0) *
    0.00896 *
    Number(qty || 1);
  return Math.round(base * (1 + Number(scrapPct || 0) / 100) * 100) / 100;
}

export function purchaseOrderWhatsAppMsg(po: PurchaseOrder): string {
  const itemsText = (po.items ?? [])
    .map((item, idx) => `${idx + 1}. ${item.name} — الكمية: ${item.qty} ${item.unit}`)
    .join("\n");
  return [
    `السلام عليكم، تحياتي لشركة ${po.supplier_name}.`,
    `معاك السيد هاني — ورشة SH للأنظمة الكهربائية والتحكم (جسر السويس).`,
    `أمر شراء رقم: ${po.po_number}`,
    itemsText,
    po.expected_date ? `مطلوب التوريد قبل: ${po.expected_date}` : "",
    po.notes ? `ملاحظات: ${po.notes}` : "",
    `يرجى تأكيد التوفر والأسعار النهائية (شامل/غير شامل الضريبة). شكراً لحضرتك.`,
  ]
    .filter(Boolean)
    .join("\n");
}
