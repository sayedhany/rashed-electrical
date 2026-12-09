import type { Locale } from "./i18n";

const en = {
  brand: "SH Electrical & Control Systems",
  brandShort: "SH",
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
      "Industrial control panels — dual-tier quotes, neat wiring, ready for site.",
    support:
      "ATS, VFD, motor, and PLC panels for contractors and plants across Greater Cairo. Design, assembly, testing, and commissioning with genuine components.",
    cta: "Request a Quote",
    whatsapp: "WhatsApp",
  },
  about: {
    eyebrow: "Workshop practice",
    title: "Panel building with clear drawings and accountable wiring",
    body: "SH Electrical & Control Systems designs, assembles, tests, and commissions industrial control panels for contractors and plant operators across Greater Cairo and nearby industrial zones — El Obour, 10th of Ramadan, Gesr El Suez, El Salam, and Ismailia Desert Road.",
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
  why: {
    eyebrow: "Why contractors choose SH",
    title: "Transparent quoting. Maintainable panels. Clear drawings.",
    support:
      "Built for buyers who compare Economic vs Premium before they lock the order — not after the enclosure arrives messy.",
    reasons: [
      {
        title: "Dual-tier quotes",
        body: "See Economic and Premium options side by side for the same panel duty.",
      },
      {
        title: "Shop discipline",
        body: "Ducted wiring, markers, ferrules, and color-coding so maintenance is not a guess.",
      },
      {
        title: "As-built included",
        body: "Printed schematic in the door pocket with every panel we ship.",
      },
      {
        title: "Test before handover",
        body: "Insulation and continuity checks in the shop — plus 1-year assembly warranty.",
      },
    ],
    economic: {
      label: "Tier 2",
      title: "Economic",
      body: "Cost-effective industrial brands for the same duty when budget is tight.",
      points: [
        "LS, CHINT, Delta, Lovato, Tense, Mean Well",
        "Elsewedy cables where specified",
        "Same wiring & documentation standards",
      ],
    },
    premium: {
      label: "Tier 1",
      title: "Premium",
      body: "Heavy-duty brands for critical sites and long service life expectations.",
      points: [
        "Schneider Electric, ABB, Siemens, Omron",
        "Specified to motor size and site duty",
        "Ideal for critical power and plant uptime",
      ],
    },
    cta: "Get a dual-tier quote",
    secondaryCta: "Browse common products",
  },
  solutions: {
    eyebrow: "What we build",
    title: "Core solutions",
    support:
      "Tell us the panel type — we return Economic and Premium options with clear component lines.",
    items: [
      {
        id: "motor-pump",
        title: "Motor & pump control",
        body: "DOL, Star/Delta, soft starter, and VFD for factories, water stations, and deep wells — sized to your kW/HP.",
      },
      {
        id: "ats",
        title: "ATS panels",
        body: "Safe grid-to-generator transfer with mechanical and electrical interlocks and phase protection for dealers and sites.",
      },
      {
        id: "vfd",
        title: "VFD panels",
        body: "Inverter panels for speed control, soft starting, and energy-minded pump and fan duty.",
      },
      {
        id: "plc",
        title: "PLC & HMI",
        body: "Custom automation cabinets for production lines, packaging, and irrigation / fertigation sequences.",
      },
      {
        id: "pfc",
        title: "Power factor correction",
        body: "Capacitor bank panels to cut utility penalties and stabilize industrial loads.",
      },
    ],
  },
  ctaBand: {
    eyebrow: "Ready to price a panel?",
    title: "Send motor size and panel type — get Economic + Premium options.",
    support:
      "WhatsApp for a fast brief, or use the form for a structured dual-tier quote request.",
    cta: "Request a Quote",
    whatsapp: "Message on WhatsApp",
    whatsappPrefill:
      "Hello — I need a dual-tier control panel quote (panel type + motor size).",
  },
  coverage: {
    eyebrow: "Service area",
    title: "Greater Cairo & industrial zones",
    support:
      "Workshop-based builds with delivery and commissioning support when scoped into the order.",
    areas: [
      "Gesr El Suez",
      "El Obour",
      "10th of Ramadan",
      "El Salam",
      "Ismailia Desert Road",
      "Greater Cairo",
    ],
    note: "Other governorates by arrangement — mention the project location in your quote request.",
  },
  stickyWhatsapp: {
    label: "WhatsApp quote",
    prefill:
      "Hello from the SH website — I need a control panel quote.",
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
  gallery: {
    eyebrow: "Workshop gallery",
    title: "How the panels look when they leave the shop",
    support:
      "Real industrial enclosure and wiring context — replace with your own site photos when ready.",
  },
  poweredBy: {
    eyebrow: "Powered by",
    title: "Genuine industrial brands — Tier 1 or Economic",
    support:
      "We specify components to site duty and budget. Dual-tier quotes show both paths clearly.",
    note: "Brand names identify component lines we commonly install — not a claim of official distributor status unless separately confirmed.",
  },
  map: {
    eyebrow: "Find us",
    title: "Workshop area — Gesr El Suez, Cairo",
    support:
      "Serving Greater Cairo and nearby industrial zones. Open the map for directions, then send a WhatsApp quote brief.",
    addressLabel: "Area",
    phoneLabel: "Phone",
    areaLabel: "Coverage",
    openMaps: "Open in Google Maps",
    mapTitle: "SH Electrical location map — Gesr El Suez, Cairo",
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
        q: "Are the website prices fixed?",
        a: "No. Catalog ranges are indicative starting bands. Final price depends on enclosure size, amperage, brand tier, and site options. We confirm both Economic and Premium after your brief.",
      },
      {
        q: "How fast can I get a reply?",
        a: "WhatsApp is the fastest channel for a first reply. Use the form if you want a structured dual-tier request with panel type and motor size on record.",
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
      {
        q: "Can I request only Economic or only Premium?",
        a: "Yes. Prefer one tier and we quote that path. Dual-tier is offered so you can compare before you decide.",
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
  pages: {
    serviceEyebrow: "Solution",
    applicationsLabel: "Typical applications",
    quoteThis: "Quote this panel type",
    relatedTitle: "Related solutions",
    backHome: "← Back to home",
    productsTitle: "Common products",
    productsSupport:
      "Indicative EGP ranges — open a product to prefill a dual-tier quote.",
    productsMetaTitle:
      "Control Panel Catalog | Prices — SH Electrical Cairo",
    productsMetaDescription:
      "Common DOL, Star/Delta, soft starter, VFD, ATS, and PLC panels with indicative EGP ranges. Dual-tier quotes via WhatsApp.",
    quotePageTitle: "Request a dual-tier quote",
    quotePageSupport:
      "Share panel type and motor size — we return Economic and Premium options.",
    quoteMetaTitle: "Request a Quote | Dual-tier Panels — SH Electrical",
    quoteMetaDescription:
      "Request Economic and Premium quotes for ATS, VFD, motor, PLC, and PFC panels. WhatsApp or form — Greater Cairo.",
    solutionsIndexTitle: "All solutions",
    solutionsIndexSupport:
      "Open a solution page for specs, applications, and a prefilled quote link.",
    solutionsMetaTitle:
      "Control Panel Solutions | ATS VFD PLC — SH Electrical",
    solutionsMetaDescription:
      "Browse ATS, VFD, motor, PLC, and PFC panel solutions. Dual-tier quotes for contractors across Greater Cairo.",
  },
  footer: {
    area: "Serving Greater Cairo & industrial zones",
    rights: "All rights reserved.",
    privacy: "Privacy",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    metaTitle: "Privacy Policy | SH Electrical & Control Systems",
    metaDescription:
      "How SH Electrical & Control Systems handles quote requests, WhatsApp contact, and site analytics in Egypt.",
    intro:
      "SH Electrical & Control Systems (“we”) builds industrial control panels in Greater Cairo. This page explains what we collect when you use our website or contact us for a quote.",
    contactTitle: "Contact for privacy questions",
    sections: [
      {
        title: "What we collect",
        body: "When you request a quote we may receive your name, phone number, project location, panel type, motor power, brand-tier preference, and notes you type. If you message us on WhatsApp or email, we receive whatever you send on that channel. Server and advertising logs may include IP address, browser type, pages viewed, and referrer (including UTM campaign parameters).",
      },
      {
        title: "How we use it",
        body: "We use this information to respond to quote requests, prepare Economic/Premium options, arrange delivery or commissioning when scoped, and improve the website. If advertising pixels are enabled (Meta, TikTok, LinkedIn, or X), they help measure ad performance and may use cookies or similar identifiers according to each platform’s policies.",
      },
      {
        title: "Sharing",
        body: "We do not sell your contact details. We may share information with WhatsApp/Meta when you open a WhatsApp chat, with email providers when you email us, and with advertising platforms when pixels are active. Component brands listed on the site are not recipients of your form data unless you ask us to involve them.",
      },
      {
        title: "Retention",
        body: "Quote and chat records are kept as long as needed to fulfill your request and for ordinary business records, then deleted or archived when no longer required.",
      },
      {
        title: "Your choices",
        body: "You may ask us to update or delete quote details you sent, or stop marketing messages, by emailing or calling the contacts below. You can also block cookies or advertising identifiers in your browser or device settings; the site remains usable for browsing and WhatsApp contact.",
      },
    ],
  },
  meta: {
    title:
      "SH Electrical & Control Systems | ATS, VFD, PLC Panels — Cairo",
    description:
      "Order industrial control panels with dual-tier quotes — ATS, VFD, motor, PLC, PFC. Neat wiring, as-built drawings, WhatsApp quote. Greater Cairo & industrial zones.",
  },
} as const;

const ar = {
  brand: "SH للأنظمة الكهربائية والتحكم",
  brandShort: "SH",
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
    headline:
      "لوحات تحكم صناعية — مقايسة بفئتين، أسلاك مرتبة، وجاهزة للموقع.",
    support:
      "لوحات ATS وVFD والمحركات وPLC للمقاولين والمصانع في القاهرة الكبرى. تصميم وتجميع واختبار وتشغيل بمكونات أصلية.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "واتساب",
  },
  about: {
    eyebrow: "ممارسة الورشة",
    title: "بناء لوحات بمخططات واضحة وأسلاك قابلة للمساءلة",
    body: "SH للأنظمة الكهربائية والتحكم يصمم ويجمع ويختبر ويشغّل لوحات التحكم الصناعية للمقاولين ومشغّلي المصانع في القاهرة الكبرى والمناطق الصناعية القريبة — العبور والعاشر من رمضان وجسر السويس والسلام وطريق الإسماعيلية الصحراوي.",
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
  why: {
    eyebrow: "لماذا يختار المقاولون SH",
    title: "مقايسة شفافة. لوحات قابلة للصيانة. مخططات واضحة.",
    support:
      "لمشترين يقارنون الاقتصادي بالممتاز قبل تثبيت الطلب — مش بعد وصول كابينة غير مرتبة.",
    reasons: [
      {
        title: "مقايسة بفئتين",
        body: "ترى الخيار الاقتصادي والممتاز جنباً إلى جنب لنفس واجب اللوحة.",
      },
      {
        title: "انضباط الورشة",
        body: "أسلاك في مجاري وعلامات وفيرولات وترميز ألوان حتى تكون الصيانة واضحة.",
      },
      {
        title: "As-built مع كل لوحة",
        body: "مخطط مطبوع في جيب الباب مع كل لوحة نُسلّمها.",
      },
      {
        title: "اختبار قبل التسليم",
        body: "فحوص عزل واستمرارية في الورشة — مع ضمان تجميع لسنة.",
      },
    ],
    economic: {
      label: "الفئة الثانية",
      title: "اقتصادي",
      body: "ماركات صناعية أوفر تكلفة لنفس الواجب عندما تكون الميزانية مضغوطة.",
      points: [
        "LS وCHINT ودلتا ولوفاتو وتنس وMean Well",
        "كابلات السويدي عند الطلب",
        "نفس معايير الأسلاك والتوثيق",
      ],
    },
    premium: {
      label: "الفئة الأولى",
      title: "ممتاز",
      body: "ماركات ثقيلة للمواقع الحرجة وتوقعات عمر خدمة أطول.",
      points: [
        "شنايدر وABB وسيمنز وأومرون",
        "تُحدَّد حسب قدرة المحرك وواجب الموقع",
        "مناسبة للطاقة الحرجة واستمرارية المصنع",
      ],
    },
    cta: "احصل على مقايسة بالفئتين",
    secondaryCta: "تصفّح المنتجات الشائعة",
  },
  solutions: {
    eyebrow: "ما نقدمه",
    title: "الحلول الأساسية",
    support:
      "أخبرنا بنوع اللوحة — نرجع لك خياراً اقتصادياً وممتازاً بخطوط مكونات واضحة.",
    items: [
      {
        id: "motor-pump",
        title: "لوحات محركات ومضخات",
        body: "DOL وستار/دلتا وسوفت ستارتر وVFD للمصانع ومحطات المياه والآبار — حسب القدرة المطلوبة.",
      },
      {
        id: "ats",
        title: "لوحات تحويل تلقائي (ATS)",
        body: "انتقال آمن بين الشبكة والمولد مع إنترلوك وحماية أطوار للوكلاء والمواقع.",
      },
      {
        id: "vfd",
        title: "لوحات محول التردد (VFD)",
        body: "إنفرتر للتحكم في السرعة والتشغيل الناعم وواجب المضخات والمراوح الموفر للطاقة.",
      },
      {
        id: "plc",
        title: "PLC وHMI",
        body: "كابينات أتمتة مخصصة لخطوط الإنتاج والتعبئة وتسلسل الري والتسميد.",
      },
      {
        id: "pfc",
        title: "تحسين معامل القدرة",
        body: "بنوك مكثفات لتقليل غرامات الشبكة واستقرار الأحمال الصناعية.",
      },
    ],
  },
  ctaBand: {
    eyebrow: "جاهز لتسعير لوحة؟",
    title: "أرسل قدرة المحرك ونوع اللوحة — احصل على اقتصادي + ممتاز.",
    support:
      "واتساب لأسرع ملخص، أو النموذج لطلب مقايسة منظم بالفئتين.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "راسلنا على واتساب",
    whatsappPrefill:
      "مرحبًا — أحتاج مقايسة لوحة تحكم بفئتين (نوع اللوحة + قدرة المحرك).",
  },
  coverage: {
    eyebrow: "نطاق الخدمة",
    title: "القاهرة الكبرى والمناطق الصناعية",
    support:
      "تصنيع من الورشة مع تسليم ودعم تشغيل عند إدراج ذلك في الطلب.",
    areas: [
      "جسر السويس",
      "العبور",
      "العاشر من رمضان",
      "السلام",
      "طريق الإسماعيلية الصحراوي",
      "القاهرة الكبرى",
    ],
    note: "محافظات أخرى بالتنسيق — اذكر موقع المشروع في طلب المقايسة.",
  },
  stickyWhatsapp: {
    label: "مقايسة واتساب",
    prefill:
      "مرحبًا من موقع SH — أحتاج مقايسة لوحة تحكم.",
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
  gallery: {
    eyebrow: "معرض الورشة",
    title: "شكل اللوحات عند خروجها من الورشة",
    support:
      "سياق صناعي حقيقي للكابينات والأسلاك — استبدل بصور ورشتك عند التوفر.",
  },
  poweredBy: {
    eyebrow: "مدعوم بـ",
    title: "ماركات صناعية أصلية — ممتاز أو اقتصادي",
    support:
      "نحدد المكونات حسب واجب الموقع والميزانية. مقايسة الفئتين توضح المسارين بوضوح.",
    note: "أسماء الماركات تعرّف خطوط المكونات التي نركّبها عادة — وليست ادعاءً بأننا وكلاء رسميون ما لم يُؤكَّد ذلك بشكل منفصل.",
  },
  map: {
    eyebrow: "موقعنا",
    title: "منطقة الورشة — جسر السويس، القاهرة",
    support:
      "نخدم القاهرة الكبرى والمناطق الصناعية القريبة. افتح الخريطة للاتجاهات ثم أرسل ملخص مقايسة على واتساب.",
    addressLabel: "المنطقة",
    phoneLabel: "الهاتف",
    areaLabel: "التغطية",
    openMaps: "افتح في خرائط جوجل",
    mapTitle: "خريطة موقع SH — جسر السويس، القاهرة",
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
        q: "هل أسعار الموقع ثابتة؟",
        a: "لا. نطاقات الكتالوج استرشادية للبداية. السعر النهائي يعتمد على حجم الكابينة والتيار وفئة الماركات وخيارات الموقع. نؤكّد الاقتصادي والممتاز بعد ملخصك.",
      },
      {
        q: "ما أسرع طريقة للرد؟",
        a: "واتساب أسرع قناة لرد أولي. استخدم النموذج إذا أردت طلباً منظماً بالفئتين مع نوع اللوحة وقدرة المحرك.",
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
      {
        q: "هل أطلب اقتصادي فقط أو ممتاز فقط؟",
        a: "نعم. حدّد فئة واحدة ونسعّر عليها. خيار الفئتين متاح للمقارنة قبل القرار.",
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
  pages: {
    serviceEyebrow: "الحل",
    applicationsLabel: "تطبيقات شائعة",
    quoteThis: "اطلب مقايسة لهذا النوع",
    relatedTitle: "حلول ذات صلة",
    backHome: "→ العودة للرئيسية",
    productsTitle: "منتجات شائعة",
    productsSupport:
      "نطاقات سعر استرشادية بالجنيه — افتح منتجاً لملء مقايسة بفئتين.",
    productsMetaTitle: "كتالوج لوحات التحكم | أسعار — SH القاهرة",
    productsMetaDescription:
      "لوحات DOL وستار/دلتا وسوفت ستارتر وVFD وATS وPLC بنطاقات سعر استرشادية. مقايسة بفئتين عبر واتساب.",
    quotePageTitle: "اطلب مقايسة بالفئتين",
    quotePageSupport:
      "شارك نوع اللوحة وقدرة المحرك — نرجع خياراً اقتصادياً وممتازاً.",
    quoteMetaTitle: "اطلب مقايسة | لوحات بفئتين — SH",
    quoteMetaDescription:
      "اطلب مقايسة اقتصادية وممتازة للوحات ATS وVFD والمحركات وPLC وPFC. واتساب أو نموذج — القاهرة الكبرى.",
    solutionsIndexTitle: "كل الحلول",
    solutionsIndexSupport:
      "افتح صفحة الحل للمواصفات والتطبيقات ورابط مقايسة جاهز.",
    solutionsMetaTitle: "حلول لوحات التحكم | ATS وVFD وPLC — SH",
    solutionsMetaDescription:
      "تصفّح حلول ATS وVFD والمحركات وPLC وPFC. مقايسة بفئتين للمقاولين في القاهرة الكبرى.",
  },
  footer: {
    area: "خدمة القاهرة الكبرى والمناطق الصناعية",
    rights: "جميع الحقوق محفوظة.",
    privacy: "الخصوصية",
  },
  privacy: {
    eyebrow: "قانوني",
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: ديسمبر 2026",
    metaTitle: "سياسة الخصوصية | SH للأنظمة الكهربائية والتحكم",
    metaDescription:
      "كيف تتعامل SH للأنظمة الكهربائية والتحكم مع طلبات المقايسة وواتساب وتحليلات الموقع في مصر.",
    intro:
      "SH للأنظمة الكهربائية والتحكم («نحن») يبني لوحات تحكم صناعية في القاهرة الكبرى. توضح هذه الصفحة ما نجمعه عند استخدام الموقع أو التواصل لطلب مقايسة.",
    contactTitle: "للتواصل بشأن الخصوصية",
    sections: [
      {
        title: "ما نجمعه",
        body: "عند طلب مقايسة قد نستلم الاسم ورقم الهاتف وموقع المشروع ونوع اللوحة وقدرة المحرك وتفضيل فئة الماركات والملاحظات التي تكتبها. إذا راسلتنا عبر واتساب أو البريد نستلم ما ترسله عبر تلك القناة. سجلات الخادم والإعلانات قد تتضمن عنوان IP ونوع المتصفح والصفحات والمُحيل (بما فيها معاملات حملات UTM).",
      },
      {
        title: "كيف نستخدمه",
        body: "نستخدم هذه المعلومات للرد على طلبات المقايسة وإعداد خياري الاقتصادي والممتاز وتنسيق التسليم أو التشغيل عند الاتفاق وتحسين الموقع. عند تفعيل بكسلات الإعلان (Meta أو TikTok أو LinkedIn أو X) تساعد على قياس أداء الإعلانات وقد تستخدم ملفات تعريف أو معرفات وفق سياسات كل منصة.",
      },
      {
        title: "المشاركة",
        body: "لا نبيع بيانات التواصل. قد تُشارك المعلومات مع واتساب/Meta عند فتح محادثة واتساب، ومع مزوّد البريد عند مراسلتنا، ومع منصات الإعلان عند تفعيل البكسل. ماركات المكونات المعروضة في الموقع لا تستلم بيانات نموذجك إلا إذا طلبت إشراكها.",
      },
      {
        title: "الاحتفاظ",
        body: "نحتفظ بسجلات المقايسة والمحادثات طالما لزم لتنفيذ طلبك ولسجلات العمل المعتادة، ثم نحذفها أو نؤرشفها عند انتفاء الحاجة.",
      },
      {
        title: "خياراتك",
        body: "يمكنك طلب تحديث أو حذف تفاصيل مقايسة أرسلتها، أو إيقاف رسائل التسويق، عبر البريد أو الهاتف أدناه. يمكنك أيضاً حظر ملفات تعريف الارتباط أو معرفات الإعلان من إعدادات المتصفح أو الجهاز؛ يبقى الموقع صالحاً للتصفح والتواصل عبر واتساب.",
      },
    ],
  },
  meta: {
    title:
      "SH للأنظمة الكهربائية والتحكم | لوحات ATS وVFD وPLC — القاهرة",
    description:
      "اطلب لوحات تحكم صناعية بمقايسة بفئتين — ATS وVFD ومحركات وPLC وتحسين معامل القدرة. أسلاك مرتبة ومخططات as-built وواتساب. القاهرة الكبرى والمناطق الصناعية.",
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
