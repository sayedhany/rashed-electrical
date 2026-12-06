import type { Locale } from "./i18n";

const en = {
  brand: "Rashed Electrical & Control Systems",
  brandShort: "Rashed",
  tagline: "Control Panels · ATS · VFD · PLC",
  nav: {
    about: "About",
    solutions: "Solutions",
    products: "Products",
    process: "Process",
    quote: "Quote",
    whatsapp: "WhatsApp",
  },
  hero: {
    headline:
      "Control panels built for contractors who need clean work and clear drawings.",
    support:
      "Design, assembly, testing, and commissioning for ATS, VFD, motor, and PLC panels — genuine components, dual-tier quotes, Greater Cairo coverage.",
    cta: "Request a Quote",
    whatsapp: "WhatsApp",
  },
  about: {
    eyebrow: "Workshop practice",
    title: "Panel building with clear drawings and accountable wiring",
    body: "Rashed Electrical & Control Systems designs, assembles, tests, and commissions industrial control panels for contractors and plant operators across Greater Cairo and nearby industrial zones — El Obour, 10th of Ramadan, Gesr El Suez, El Salam, and Ismailia Desert Road.",
    body2:
      "We quote Economic and Premium component tiers so you can match site duty and budget without guessing what is inside the enclosure.",
    deliverablesLabel: "What ships with every panel",
    deliverables: [
      "As-built CAD schematic in the door pocket",
      "Numbered wiring with cable markers",
      "Insulated ferrules / lugs on terminations",
      "Pre-delivery insulation & continuity checks",
      "1-year assembly warranty",
    ],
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
    downloadCatalog: "Download product catalog (PDF)",
    disclaimer:
      "Ranges are indicative starting bands (often Tier 2 / common ratings). Enclosure size, amperage, brand tier, and site options change the final price. Dual-tier quotes on request.",
  },
  industries: {
    eyebrow: "Who we build for",
    title: "Industries & partners",
    support:
      "The same shop standards — whether the panel feeds a deep well, a generator ATS, or a packaging line.",
    items: [
      {
        title: "Water wells & pumps",
        body: "Drilling contractors and submersible pump suppliers — DOL, Star/Delta, soft starter, and VFD panels for wells and booster duty.",
      },
      {
        title: "Generators & critical power",
        body: "Dealer and site ATS panels for safe grid-to-generator transfer with interlocks and phase protection.",
      },
      {
        title: "HVAC & firefighting",
        body: "Motor and control panels for fans, pumps, and contractor packages that need clean terminations and clear drawings.",
      },
      {
        title: "Factories & maintenance",
        body: "Plant teams who need maintainable panels — numbered wires, as-builts, and dual-tier component options.",
      },
      {
        title: "Machine builders",
        body: "OEM and small-line builders needing PLC/HMI cabinets aligned to the machine sequence.",
      },
      {
        title: "Farms & irrigation",
        body: "Modern farms — pump control, fertigation automation, and outdoor-ready enclosures when specified.",
      },
    ],
  },
  process: {
    eyebrow: "How we deliver",
    title: "From brief to commissioning",
    support:
      "A straightforward path used across serious panel shops — adapted to your motor size, SLD, and brand tier.",
    steps: [
      {
        title: "Brief",
        body: "Panel type, kW/HP or amperage, supply, and Economic vs Premium tier.",
      },
      {
        title: "Design",
        body: "Schematic and bill of materials sized to site duty — not a generic template dump.",
      },
      {
        title: "Assembly",
        body: "Ducted wiring, ferrules, markers, and color-coding inside a tidy enclosure.",
      },
      {
        title: "Testing",
        body: "Insulation/continuity and functional checks before the panel leaves the shop.",
      },
      {
        title: "Handover",
        body: "As-built in the door pocket, dual-tier quote trail, and commissioning support when agreed.",
      },
    ],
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
  faq: {
    eyebrow: "Practical answers",
    title: "Frequently asked questions",
    support: "Straight answers before you send motor data or a single-line sketch.",
    items: [
      {
        q: "What is Economic vs Premium?",
        a: "Both use genuine industrial brands. Premium (Tier 1) typically Schneider, ABB, Siemens, or Omron. Economic (Tier 2) uses cost-effective industrial lines such as LS, CHINT, Delta, Lovato, Tense, Mean Well, and Elsewedy cables — chosen for the same duty at a tighter budget.",
      },
      {
        q: "What do you need for a quote?",
        a: "Panel type, motor power (kW or HP) or ATS/PFC load notes, supply voltage, preferred brand tier, and project location. A single-line diagram or pump datasheet speeds things up.",
      },
      {
        q: "What does the 1-year warranty cover?",
        a: "Assembly workmanship from our shop. It is not a blanket OEM warranty for every third-party component — those follow each manufacturer’s terms.",
      },
      {
        q: "Do you install and commission on site?",
        a: "Yes when scoped in the order. Many contractors collect tested panels and handle site installation; we support commissioning when agreed.",
      },
      {
        q: "Which areas do you cover?",
        a: "Greater Cairo and industrial zones including El Obour, 10th of Ramadan, Gesr El Suez, El Salam, and Ismailia Desert Road. Other governorates by arrangement.",
      },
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
      "Industrial control panels for contractors — ATS, VFD, motor, PLC, and PFC. Design, assembly, testing, dual-tier quotes. Gesr El Suez, Greater Cairo.",
  },
} as const;

const ar = {
  brand: "راشد للأنظمة الكهربائية والتحكم",
  brandShort: "راشد",
  tagline: "لوحات التحكم · التحويل التلقائي · محولات التردد · PLC",
  nav: {
    about: "من نحن",
    solutions: "الحلول",
    products: "المنتجات",
    process: "آلية العمل",
    quote: "مقايسة",
    whatsapp: "واتساب",
  },
  hero: {
    headline: "لوحات تحكم لمقاولين يحتاجون تنفيذًا مرتبًا ومخططات واضحة.",
    support:
      "تصميم وتجميع واختبار وتشغيل للوحات ATS وVFD والمحركات وPLC — مكونات أصلية، مقايسة بفئتين، وتغطية القاهرة الكبرى.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "واتساب",
  },
  about: {
    eyebrow: "ممارسة الورشة",
    title: "بناء لوحات بمخططات واضحة وأسلاك قابلة للمساءلة",
    body: "راشد للأنظمة الكهربائية والتحكم يصمم ويجمع ويختبر ويشغّل لوحات التحكم الصناعية للمقاولين ومشغّلي المصانع في القاهرة الكبرى والمناطق الصناعية القريبة — العبور والعاشر من رمضان وجسر السويس والسلام وطريق الإسماعيلية الصحراوي.",
    body2:
      "نقدّم مقايسة اقتصادية وممتازة حتى تختار ما يناسب واجب الموقع والميزانية دون تخمين محتوى الكابينة.",
    deliverablesLabel: "ما يُسلَّم مع كل لوحة",
    deliverables: [
      "مخطط CAD كما بُني في جيب الباب",
      "أسلاك مرقّمة مع علامات كابلات",
      "فيرولات / عراوي معزولة على النهايات",
      "فحوص عزل واستمرارية قبل التسليم",
      "ضمان تجميع لمدة سنة",
    ],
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
    downloadCatalog: "تحميل كتالوج المنتجات (PDF)",
    disclaimer:
      "الأسعار استرشادية لبدايات شائعة (غالبًا الفئة الثانية / قدرات معتادة). حجم الحاوية والأمبير وفئة الماركات وخيارات الموقع تغيّر السعر النهائي. نوفر مقايسة بالفئتين عند الطلب.",
  },
  industries: {
    eyebrow: "لمن نبني",
    title: "القطاعات والشركاء",
    support:
      "نفس معايير الورشة — سواء اللوحة تغذي بئراً عميقاً أو ATS مولد أو خط تغليف.",
    items: [
      {
        title: "آبار المياه والطلمبات",
        body: "مقاولو الحفر ومورّدو الطلمبات الغاطسة — لوحات DOL وستار/دلتا وسوفت ستارتر وVFD للآبار ومحطات الرفع.",
      },
      {
        title: "المولدات والطاقة الحرجة",
        body: "لوحات ATS للوكلاء والمواقع لنقل آمن بين الشبكة والمولد مع إنترلوك وحماية أطوار.",
      },
      {
        title: "التكييف ومكافحة الحريق",
        body: "لوحات محركات وتحكم للمراوح والطلمبات وحزم المقاولين التي تحتاج نهايات نظيفة ومخططات واضحة.",
      },
      {
        title: "المصانع والصيانة",
        body: "فرق المصانع التي تحتاج لوحات قابلة للصيانة — أسلاك مرقّمة وas-built وخيارات مكونات بفئتين.",
      },
      {
        title: "صانعو الماكينات",
        body: "مصنّعو المعدات والخطوط الصغيرة الذين يحتاجون كابينات PLC/HMI متوافقة مع تسلسل الماكينة.",
      },
      {
        title: "المزارع والري",
        body: "المزارع الحديثة — تحكم طلمبات وأتمتة التسميد وكابينات مناسبة للخارج عند الطلب.",
      },
    ],
  },
  process: {
    eyebrow: "كيف نسلّم",
    title: "من الملخص إلى التشغيل",
    support:
      "مسار واضح تستخدمه ورش اللوحات الجادة — مُكيَّف على قدرة المحرك والمخطط الأحادي وفئة الماركات.",
    steps: [
      {
        title: "الملخص",
        body: "نوع اللوحة والقدرة أو التيار والتغذية والفئة الاقتصادية أو الممتازة.",
      },
      {
        title: "التصميم",
        body: "مخطط وقائمة مواد بحجم واجب الموقع — ليس قالباً عاماً.",
      },
      {
        title: "التجميع",
        body: "أسلاك في مجاري وفيرولات وعلامات وترميز ألوان داخل كابينة مرتبة.",
      },
      {
        title: "الاختبار",
        body: "فحوص عزل واستمرارية ووظيفة قبل خروج اللوحة من الورشة.",
      },
      {
        title: "التسليم",
        body: "as-built في جيب الباب ومسار مقايسة بفئتين ودعم تشغيل عند الاتفاق.",
      },
    ],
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
  faq: {
    eyebrow: "إجابات عملية",
    title: "أسئلة متكررة",
    support: "إجابات مباشرة قبل إرسال بيانات المحرك أو مخطط أحادي.",
    items: [
      {
        q: "ما الفرق بين الاقتصادي والممتاز؟",
        a: "الاثنان يستخدمان ماركات صناعية أصلية. الممتاز (الفئة الأولى) عادة شنايدر أو ABB أو سيمنز أو أومرون. الاقتصادي (الفئة الثانية) يستخدم خطوطاً صناعية أوفر تكلفة مثل LS وCHINT ودلتا ولوفاتو وتنس وMean Well وكابلات السويدي — لنفس الواجب بميزانية أضيق.",
      },
      {
        q: "ماذا تحتاجون للمقايسة؟",
        a: "نوع اللوحة وقدرة المحرك (kW أو HP) أو ملاحظات حمل ATS/PFC والجهد والفئة المفضلة وموقع المشروع. مخطط أحادي أو داتا شيت الطلمبة يسرّع العمل.",
      },
      {
        q: "ماذا يغطي ضمان السنة؟",
        a: "صنعة التجميع من ورشتنا. ليس ضماناً شاملاً لكل مكوّن من طرف ثالث — تلك تتبع شروط كل مصنع.",
      },
      {
        q: "هل تركّبون وتشغّلون في الموقع؟",
        a: "نعم عند إدراج ذلك في الطلب. كثير من المقاولين يستلمون لوحات مختبرة ويتولون التركيب؛ ندعم التشغيل عند الاتفاق.",
      },
      {
        q: "ما نطاق التغطية؟",
        a: "القاهرة الكبرى والمناطق الصناعية بما فيها العبور والعاشر من رمضان وجسر السويس والسلام وطريق الإسماعيلية الصحراوي. محافظات أخرى بالتنسيق.",
      },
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
      "لوحات تحكم صناعية للمقاولين — ATS وVFD ومحركات وPLC وتحسين معامل القدرة. تصميم وتجميع واختبار ومقايسة بفئتين. جسر السويس، القاهرة الكبرى.",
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
