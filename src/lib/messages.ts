import type { Locale } from "./i18n";

const en = {
  brand: "Rashed Electrical & Control Systems",
  brandShort: "Rashed",
  tagline: "Control Panels · ATS · VFD · PLC",
  nav: {
    solutions: "Solutions",
    products: "Products",
    quality: "Standards",
    quote: "Quote",
    whatsapp: "WhatsApp",
  },
  hero: {
    headline:
      "Control panels built for contractors who need clean work and clear drawings.",
    support:
      "ATS, VFD, motor, and PLC panels — genuine components, dual-tier quotes, Greater Cairo coverage.",
    cta: "Request a Quote",
    whatsapp: "WhatsApp",
  },
  solutions: {
    eyebrow: "What we build",
    title: "Core solutions",
    support: "Select a panel type to start a dual-tier quote.",
    items: [
      {
        id: "motor-pump",
        title: "Motor & pump control",
        body: "DOL, Star/Delta, soft starter, and VFD for factories, water stations, and deep wells.",
      },
      {
        id: "ats",
        title: "ATS panels",
        body: "Grid-to-generator transfer with mechanical and electrical interlocks and phase protection.",
      },
      {
        id: "vfd",
        title: "VFD panels",
        body: "Inverter panels for speed control, soft starting, and energy-minded pump duty.",
      },
      {
        id: "plc",
        title: "PLC & HMI",
        body: "Custom automation for production lines, packaging, and irrigation / fertigation.",
      },
      {
        id: "pfc",
        title: "Power factor correction",
        body: "Capacitor bank panels to cut utility penalties and stabilize industrial loads.",
      },
    ],
  },
  products: {
    eyebrow: "Catalog",
    title: "Common products",
    support:
      "Indicative EGP ranges for typical builds — final quote after your motor size and brand tier.",
    priceLabel: "Price range",
    from: "Approx.",
    cta: "Request this panel",
    disclaimer:
      "Ranges are indicative starting bands (often Tier 2 / common ratings). Enclosure size, amperage, brand tier, and site options change the final price. Dual-tier quotes on request.",
  },
  quality: {
    eyebrow: "Shop discipline",
    title: "Engineering standards",
    support: "Concrete practices — not slogans.",
    pillars: [
      {
        title: "Zero-clutter wiring",
        body: "Cable ducts, full wire numbering, insulated ferrules/lugs, strict color-coding.",
      },
      {
        title: "Genuine components",
        body: "Tier 1 (Schneider, ABB, Siemens, Omron) or Tier 2 industrial brands by budget.",
      },
      {
        title: "As-built drawings",
        body: "Printed schematic in the door pocket with every panel.",
      },
      {
        title: "Tested & warranted",
        body: "Pre-delivery testing and 1-year assembly warranty.",
      },
    ],
  },
  brands: {
    eyebrow: "Components",
    title: "Partner brands",
    support: "Specified to site duty and client budget.",
    tier1: "Tier 1 — Premium",
    tier2: "Tier 2 — Economic",
    tier1List: ["Schneider Electric", "ABB", "Siemens", "Omron"],
    tier2List: [
      "LS Electric",
      "CHINT",
      "Delta",
      "Lovato",
      "Tense",
      "Mean Well",
      "Elsewedy",
    ],
  },
  quote: {
    eyebrow: "Quick quote",
    title: "Request a dual-tier quote",
    support:
      "Share the panel type and motor size — we’ll return Economic and Premium options.",
    panelType: "Panel type",
    power: "Motor power",
    powerUnit: "Unit",
    brandTier: "Brand tier",
    tier1: "Tier 1 — Premium",
    tier2: "Tier 2 — Economic",
    name: "Name / company",
    phone: "Phone",
    location: "Project location",
    notes: "Notes",
    submit: "Request a Quote",
    whatsapp: "Send via WhatsApp",
    success:
      "Received. We’ll follow up with Economic and Premium options.",
    required: "Required",
  },
  footer: {
    area: "Serving Greater Cairo & industrial zones",
    rights: "All rights reserved.",
  },
  meta: {
    title:
      "Rashed Electrical & Control Systems | ATS, VFD, PLC Panels — Cairo",
    description:
      "Industrial control panels — ATS, VFD, motor, PLC, and power factor correction. Genuine components, dual-tier quotes. Gesr El Suez, Greater Cairo.",
  },
} as const;

const ar = {
  brand: "راشد للأنظمة الكهربائية والتحكم",
  brandShort: "راشد",
  tagline: "لوحات التحكم · التحويل التلقائي · محولات التردد · PLC",
  nav: {
    solutions: "الحلول",
    products: "المنتجات",
    quality: "المعايير",
    quote: "مقايسة",
    whatsapp: "واتساب",
  },
  hero: {
    headline: "لوحات تحكم لمقاولين يحتاجون تنفيذًا مرتبًا ومخططات واضحة.",
    support:
      "لوحات ATS وVFD ومحركات وPLC — مكونات أصلية، مقايسة بفئتين، وتغطية القاهرة الكبرى.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "واتساب",
  },
  solutions: {
    eyebrow: "ما نقدمه",
    title: "الحلول الأساسية",
    support: "اختر نوع اللوحة لبدء مقايسة بالفئتين.",
    items: [
      {
        id: "motor-pump",
        title: "لوحات محركات ومضخات",
        body: "DOL وستار/دلتا وسوفت ستارتر وVFD للمصانع ومحطات المياه والآبار.",
      },
      {
        id: "ats",
        title: "لوحات تحويل تلقائي (ATS)",
        body: "انتقال آمن بين الشبكة والمولد مع إنترلوك وحماية تتابع الأطوار.",
      },
      {
        id: "vfd",
        title: "لوحات محول التردد (VFD)",
        body: "إنفرتر للتحكم في السرعة والتشغيل الناعم وتوفير الطاقة للمضخات.",
      },
      {
        id: "plc",
        title: "PLC وHMI",
        body: "أتمتة مخصصة لخطوط الإنتاج والتعبئة والري والتسميد.",
      },
      {
        id: "pfc",
        title: "تحسين معامل القدرة",
        body: "بنوك مكثفات لتقليل غرامات الشبكة واستقرار الأحمال الصناعية.",
      },
    ],
  },
  products: {
    eyebrow: "الكتالوج",
    title: "منتجات شائعة",
    support:
      "نطاقات سعر استرشادية بالجنيه المصري للتركيبات الشائعة — المقايسة النهائية بعد قدرة المحرك وفئة الماركات.",
    priceLabel: "نطاق السعر",
    from: "تقريبًا",
    cta: "اطلب هذه اللوحة",
    disclaimer:
      "الأسعار استرشادية لبدايات شائعة (غالبًا الفئة الثانية / قدرات معتادة). حجم الحاوية والأمبير وفئة الماركات وخيارات الموقع تغيّر السعر النهائي. نوفر مقايسة بالفئتين عند الطلب.",
  },
  quality: {
    eyebrow: "انضباط الورشة",
    title: "معايير هندسية",
    support: "ممارسات واضحة — بلا شعارات.",
    pillars: [
      {
        title: "توصيل بلا فوضى",
        body: "مجاري كابلات وترقيم أسلاك وفيرولات معزولة وتلوين صارم.",
      },
      {
        title: "مكونات أصلية",
        body: "الفئة الأولى (Schneider وABB وSiemens وOmron) أو الثانية حسب الميزانية.",
      },
      {
        title: "مخططات As-Built",
        body: "مخطط تنفيذي مطبوع في جيب الباب مع كل لوحة.",
      },
      {
        title: "اختبار وضمان",
        body: "اختبار قبل التسليم وضمان تجميع لمدة سنة.",
      },
    ],
  },
  brands: {
    eyebrow: "المكونات",
    title: "الماركات",
    support: "تُختار حسب طبيعة الموقع وميزانية العميل.",
    tier1: "الفئة الأولى — ممتاز",
    tier2: "الفئة الثانية — اقتصادي",
    tier1List: ["Schneider Electric", "ABB", "Siemens", "Omron"],
    tier2List: [
      "LS Electric",
      "CHINT",
      "Delta",
      "Lovato",
      "Tense",
      "Mean Well",
      "Elsewedy",
    ],
  },
  quote: {
    eyebrow: "مقايسة سريعة",
    title: "اطلب مقايسة بالفئتين",
    support: "أرسل نوع اللوحة وقدرة المحرك — نرد بمقايسة اقتصادي وممتاز.",
    panelType: "نوع اللوحة",
    power: "قدرة المحرك",
    powerUnit: "الوحدة",
    brandTier: "فئة الماركات",
    tier1: "الفئة الأولى — ممتاز",
    tier2: "الفئة الثانية — اقتصادي",
    name: "الاسم / الشركة",
    phone: "الهاتف",
    location: "موقع المشروع",
    notes: "ملاحظات",
    submit: "اطلب مقايسة الآن",
    whatsapp: "إرسال عبر واتساب",
    success: "تم الاستلام. سنتابع معك بخياري الفئتين.",
    required: "مطلوب",
  },
  footer: {
    area: "خدمة القاهرة الكبرى والمناطق الصناعية",
    rights: "جميع الحقوق محفوظة.",
  },
  meta: {
    title:
      "راشد للأنظمة الكهربائية والتحكم | لوحات ATS وVFD وPLC — القاهرة",
    description:
      "لوحات تحكم صناعية — ATS وVFD ومحركات وPLC وتحسين معامل القدرة. مكونات أصلية ومقايسة بفئتين. جسر السويس، القاهرة الكبرى.",
  },
} as const;

export type Messages = typeof en;

const catalog: Record<Locale, Messages> = {
  en,
  ar: ar as unknown as Messages,
};

export function getMessages(locale: Locale): Messages {
  return catalog[locale];
}
