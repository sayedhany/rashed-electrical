/**
 * Common catalog + indicative EGP price ranges.
 * Each product has its own gallery — only photos that belong to that panel type.
 * Edit price numbers when shop rates change.
 */
import catalogPrices from "@/data/catalog-prices.json";
import type { Locale } from "./i18n";

const priceMap = new Map(
  catalogPrices.map((p) => [p.id, { priceMin: p.priceMin, priceMax: p.priceMax }]),
);

export type ProductLocaleCopy = {
  title: string;
  spec: string;
  body: string;
  overviewParagraphs?: readonly string[];
  bullets: readonly string[];
  technicalSpecs?: readonly { label: string; value: string }[];
  configurations?: readonly {
    title: string;
    capacity: string;
    description: string;
  }[];
  safetyStandards?: readonly string[];
  faqs?: readonly { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export type CommonProduct = {
  id: string;
  /** Maps to quote-form panel type */
  panelId: string;
  /** Catalog card cover — null until a real photo of this panel type exists */
  image: string | null;
  /** Detail-page gallery — product-specific assets only (no shared workshop fillers) */
  gallery: readonly string[];
  priceMin: number;
  priceMax: number;
  currency: "EGP";
  en: ProductLocaleCopy;
  ar: ProductLocaleCopy;
};

const rawCommonProducts: CommonProduct[] = [
  {
    id: "steam-iron",
    panelId: "steam-iron",
    image: "/products/steam-iron.jpg",
    gallery: [
      "/products/steam-iron.jpg",
      "/products/steam-iron-panel.jpg",
      "/products/steam-iron-pressing.jpg",
      "/products/steam-iron-boiler.jpg",
    ],
    priceMin: 6_000,
    priceMax: 25_000,
    currency: "EGP",
    en: {
      title: "Industrial steam iron & boiler unit",
      spec: "Garment & laundry duty · 2–36 kW heater & steam control",
      body: "Workshop-assembled industrial steam irons and steam-boiler electrical units for garment factories, commercial laundries, and hotels — built with thermal protection and serviceable wiring.",
      overviewParagraphs: [
        "Garment finishing lines and commercial laundries run pressing stations for 10 to 24 hours a day. Standard off-the-shelf boiler wiring frequently fails from undersized relays, melted PVC insulation near the heating tank, or unbuffered solenoid switching that welds contacts mid-shift.",
        "SH Electrical & Control Systems engineers and assembles complete steam-iron boiler units as well as drop-in replacement electrical control cabinets for existing boilers. Every heater stage is switched via properly derated contactors or SSRs, protected by MCBs and thermal overloads, and wired with heat-resistant silicone conductors terminated with numbered ferrules."
      ],
      bullets: [
        "Sized to heater kW (2–36 kW+) and single or multi-iron boiler capacity",
        "PID/thermostat, pressure switch, low-water cutoff, and brass solenoid control",
        "220V 1-phase and 380V 3-phase stepped heater staging",
        "Numbered high-temp silicone wiring and insulated ferrules",
        "Bench-tested (Megger + pressure/steam cut-off) + 1-year assembly warranty",
      ],
      technicalSpecs: [
        { label: "Supply Voltage", value: "220V 1-Phase (2–3.5 kW) / 380V 3-Phase (4.5–36 kW+)" },
        { label: "Heater Capacity Range", value: "2 kW, 3.5 kW, 4.5 kW, 6 kW, 9 kW, 12 kW, 18 kW, 24 kW, 36 kW" },
        { label: "Operating Steam Pressure", value: "3.0 – 5.5 bar (adjustable pressure switch + safety relief)" },
        { label: "Temperature & Steam Control", value: "Digital PID / thermostat, pressure switch, brass solenoid valve" },
        { label: "Water Level Protection", value: "Conductive probe / float low-water cutoff relay + pump auto-fill" },
        { label: "Component Tiers", value: "Tier 1 (Schneider / ABB / Omron) or Tier 2 (LS / CHINT / Delta / Lovato)" },
        { label: "Enclosure & Handover", value: "Powder-coated steel IP54 cabinet, As-Built schematic, 1-year warranty" },
      ],
      configurations: [
        {
          title: "Single-Iron Bench Boiler Unit",
          capacity: "2 – 3.5 kW · 220V",
          description: "Compact workshop-assembled boiler and industrial steam iron for single pressing tables, sample rooms, and tailoring ateliers.",
        },
        {
          title: "Dual-Iron Garment Line Unit",
          capacity: "4.5 – 9 kW · 380V",
          description: "Two-iron manifold with independent brass solenoid valves, automatic feedwater pump control, low-water cutoff, and contactor panel.",
        },
        {
          title: "Central Multi-Iron & Laundry Boiler",
          capacity: "12 – 36 kW+ · 380V",
          description: "Stepped heater bank control, full 3-phase protection, phase-sequence relay, and floor-standing IP54 control cabinet for 4 to 12+ irons.",
        },
        {
          title: "Boiler Control Panel Retrofit",
          capacity: "Custom kW · Drop-in Panel",
          description: "Pre-wired replacement electrical control cabinet for existing boilers with burned relays — ready to bolt on with labeled terminals.",
        },
      ],
      safetyStandards: [
        "Dual-stage over-pressure and over-temperature cutoff prevents boiler dry-boil and element burnout.",
        "Dedicated low-water level interlock cuts heater power immediately if feedwater drops.",
        "High-temperature silicone/fiberglass internal wiring near boiler manifolds prevents insulation cracking.",
        "100% bench-tested before dispatch: Megger insulation, heater current balance, and solenoid actuation.",
      ],
      faqs: [
        {
          q: "Can we order only the electrical control panel for an existing boiler?",
          a: "Yes. Send us the heater kW, voltage (220V or 380V), and pump/solenoid count, and we build a drop-in IP54 control panel with labeled terminals and an As-Built diagram.",
        },
        {
          q: "How do you prevent heating elements from burning out when water runs low?",
          a: "Multi-iron and automatic-fill boiler panels include a conductive water-level relay wired in series with the heater contactor coil, plus automatic feedwater pump control.",
        },
        {
          q: "What is the typical delivery time?",
          a: "Standard single/dual-iron assemblies and retrofit control panels ship in 2–4 working days from our Gesr El Suez workshop across Greater Cairo, El Obour, 10th of Ramadan, and 6th of October.",
        },
      ],
      metaTitle: "Industrial Steam Iron & Boiler Unit | Prices — SH Cairo",
      metaDescription:
        "Industrial steam irons and boiler control assembly with indicative EGP ranges for garment factories and laundries. Greater Cairo.",
    },
    ar: {
      title: "مكواة بخار صناعية ووحدة غلاية",
      spec: "مصانع ملابس ومغاسل · تحكم سخان وبخار 2–36 كيلووات",
      body: "مكاوي بخار صناعية ووحدات غلايات كهربائية مجمّعة في الورشة لمصانع الملابس والمغاسل التجارية والفنادق — بحماية حرارية وأسلاك قابلة للصيانة.",
      overviewParagraphs: [
        "تعمل خطوط الكي والتشطيب في مصانع الملابس الجاهزة والمغاسل المركزية لفترات تتراوح بين 10 و24 ساعة يومياً. الأعطال الشائعة في الغلايات التقليدية تنتج غالباً عن ريليهات ضعيفة، أو أسلاك PVC عادية تنصهر بجوار جسم الغلاية الساخن، أو غياب حماية انخفاض منسوب المياه.",
        "تُصمّم SH وتُجمّع وحدات مكاوي البخار والغلايات الكاملة وكذلك لوحات التحكم البديلة للغلايات القائمة. يتم تشغيل كل مرحلة تسخين عبر كونتاكتور محسوب بقدرة مناسبة أو SSR، مع قواطع MCB وأوفرلود حراري، وأسلاك سيليكون مقاومة للحرارة ومنتهية بفيرولات معزولة وترقيم كامل."
      ],
      bullets: [
        "تُجهَّز حسب قدرة السخان (2–36+ كيلووات) وسعة الغلاية (مكواة واحدة أو متعددة)",
        "تحكم بالـ PID/الثيرموستات ومفتاح الضغط وحساس منسوب المياه وصمام السولينويد",
        "تشغيل 220 فولت 1 فاز أو 380 فولت 3 فاز مع تقسيم مراحل التسخين",
        "أسلاك سيليكون مرقّمة مقاومة للحرارة وفيرولات معزولة ومخطط As-Built",
        "اختبار ميجر وعزل وضغط في الورشة قبل التسليم + ضمان تجميع لسنة",
      ],
      technicalSpecs: [
        { label: "جهد التشغيل", value: "220 فولت 1 فاز (2–3.5 كيلووات) / 380 فولت 3 فاز (4.5–36+ كيلووات)" },
        { label: "قدرات السخانات المتاحة", value: "2، 3.5، 4.5، 6، 9، 12، 18، 24، 36 كيلووات" },
        { label: "ضغط البخار التشغيلي", value: "3.0 – 5.5 بار (مفتاح ضغط قابل للضبط + صمام أمان)" },
        { label: "التحكم في الحرارة والبخار", value: "متحكم حرارة رقمي PID أو ثيرموستات، مفتاح ضغط، صمام سولينويد نحاس" },
        { label: "حماية منسوب المياه", value: "حساس/عوامة منسوب مياه لفصل السخان تلقائياً + تحكم طلمبة التغذية" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Omron) أو فئة 2 (LS / CHINT / Delta / Lovato)" },
        { label: "العلبة والتسليم", value: "لوحة صاج IP54 مدهونة إلكتروستاتيك، مخطط As-Built، ضمان سنة" },
      ],
      configurations: [
        {
          title: "وحدة غلاية بمكواة واحدة (طاولة)",
          capacity: "2 – 3.5 كيلووات · 220 فولت",
          description: "وحدة مدمجة لمكواة بخار صناعية واحدة مناسبة لورش العينات والاتيليهات ومحطات الكي الفردية.",
        },
        {
          title: "وحدة غلاية بمكواتين لخطوط الملابس",
          capacity: "4.5 – 9 كيلووات · 380 فولت",
          description: "مخرج بخار مزدوج بصمامي سولينويد منفصلين، تحكم أوتوماتيكي لطلمبة المياه، حماية انخفاض المنسوب، ولوحة كونتاكتورات.",
        },
        {
          title: "غلاية مركزية متعددة المكاوي والمكابس",
          capacity: "12 – 36+ كيلووات · 380 فولت",
          description: "تحكم متعدد المراحل للسخانات، حماية 3 فاز كاملة مع تتابع فاز، ولوحة IP54 أرضية لتغذية 4 إلى 12+ مكواة.",
        },
        {
          title: "تحديث لوحة كهرباء لغلاية قائمة",
          capacity: "حسب القدرة · لوحة بديلة جاهزة",
          description: "لوحة تحكم جديدة مجمّعة ومختبرة بديلة للوحات الغلايات التالفة — تصل جاهزة للتركيب مع روزتات مرقّمة.",
        },
      ],
      safetyStandards: [
        "حماية مزدوجة ضد زيادة الضغط وارتفاع الحرارة لمنع جفاف الغلاية أو تلف السخانات.",
        "إنترلوك منسوب المياه يفصل تغذية السخانات فوراً عند نقص المياه.",
        "استخدام أسلاك سيليكون/فيبرجلاس مقاومة للحرارة العالية بجوار مخارج البخار.",
        "اختبار شامل بالورشة قبل الشحن: قياس مقاومة العزل (Megger) واتزان أمبير السخانات.",
      ],
      faqs: [
        {
          q: "هل يمكن طلب لوحة الكهرباء والتحكم فقط لغلاية موجودة بالفعل؟",
          a: "نعم. أرسل لنا قدرة السخانات والجهد (220 أو 380 فولت) وعدد الطلمبات والصمامات لنجهز لك لوحة IP54 جاهزة للتركيب مع مخطط توصيل.",
        },
        {
          q: "كيف تحمي اللوحة السخانات من الاحتراق عند انقطاع المياه؟",
          a: "نُزوّد لوحات الغلايات بحساس منسوب مياه متصل على التوالي مع بوبينة كونتاكتور السخان، بحيث يفصل السخان تلقائياً مع تشغيل طلمبة التغذية.",
        },
        {
          q: "ما مدة التنفيذ ونطاق التوصيل؟",
          a: "الوحدات القياسية ولوحات التحكم البديلة يتم تجهيزها خلال 2 إلى 4 أيام عمل في ورشتنا بجسر السويس مع التوصيل للقاهرة الكبرى والعبور والعاشر من رمضان و6 أكتوبر.",
        },
      ],
      metaTitle: "مكواة بخار صناعية ووحدة غلاية | أسعار — SH القاهرة",
      metaDescription:
        "تجميع مكاوي بخار صناعية ووحدات غلايات بنطاقات سعر استرشادية لمصانع الملابس والمغاسل. القاهرة الكبرى.",
    },
  },
  {
    id: "dol",
    panelId: "motor-pump",
    image: "/products/dol.jpg",
    gallery: ["/products/dol.jpg"],
    priceMin: 8_000,
    priceMax: 18_000,
    currency: "EGP",
    en: {
      title: "DOL motor panel",
      spec: "Typical 5.5–15 kW · contactor + protection",
      body: "Direct-on-line starter panels for straightforward motor duty — sized to your kW/HP with contactor, overload, and protection laid out for clean site terminations.",
      bullets: [
        "Across-the-line start for suitable motor sizes",
        "Contactor and overload protection by brand tier",
        "Numbered wiring and ferrules on terminations",
        "As-built schematic with the panel",
      ],
      metaTitle: "DOL Motor Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "DOL motor starter panels with indicative EGP ranges. Dual-tier quotes, neat wiring. Greater Cairo.",
    },
    ar: {
      title: "لوحة تشغيل مباشر (DOL)",
      spec: "عادة 5.5–15 كيلووات · كونتاكتور وحمايات",
      body: "لوحات تشغيل مباشر لمحركات بواجب بسيط — تُحدَّد حسب القدرة مع كونتاكتور وحماية حمل زائد وترتيب نهايات نظيف للموقع.",
      bullets: [
        "تشغيل مباشر للقدرات المناسبة",
        "كونتاكتور وحماية حسب فئة الماركات",
        "أسلاك مرقّمة وفيرولات على النهايات",
        "مخطط as-built مع اللوحة",
      ],
      metaTitle: "لوحة DOL | أسعار — SH القاهرة",
      metaDescription:
        "لوحات تشغيل مباشر DOL بنطاقات سعر استرشادية. مقايسة بفئتين وأسلاك مرتبة. القاهرة الكبرى.",
    },
  },
  {
    id: "star-delta",
    panelId: "motor-pump",
    image: "/products/star-delta.jpg",
    gallery: ["/products/star-delta.jpg", "/workshop/star-delta.jpg"],
    priceMin: 15_000,
    priceMax: 35_000,
    currency: "EGP",
    en: {
      title: "Star/Delta starter panel",
      spec: "Typical 15–37 kW · reduced-voltage start",
      body: "Star/Delta panels for larger motors that need reduced-voltage starting — timers, interlocks, and contactor sets arranged for maintainable wiring.",
      bullets: [
        "Reduced-voltage start via winding reconnection",
        "Sized to motor power and supply",
        "Economic or Premium contactor lines",
        "Pre-delivery checks and 1-year assembly warranty",
      ],
      metaTitle: "Star/Delta Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "Star/Delta starter panels with indicative EGP ranges. Dual-tier quotes for pumps and motors. Greater Cairo.",
    },
    ar: {
      title: "لوحة ستار/دلتا",
      spec: "عادة 15–37 كيلووات · تشغيل بجهد مخفّض",
      body: "لوحات ستار/دلتا للمحركات الأكبر التي تحتاج تشغيل بجهد مخفّض — مؤقتات وإنترلوك ومجموعات كونتاكتور بترتيب قابل للصيانة.",
      bullets: [
        "تشغيل بجهد مخفّض عبر إعادة توصيل الملفات",
        "تُحدَّد حسب قدرة المحرك والتغذية",
        "خطوط كونتاكتور اقتصادية أو ممتازة",
        "فحوص قبل التسليم وضمان تجميع لسنة",
      ],
      metaTitle: "لوحة ستار/دلتا | أسعار — SH القاهرة",
      metaDescription:
        "لوحات ستار/دلتا بنطاقات سعر استرشادية. مقايسة بفئتين للمضخات والمحركات. القاهرة الكبرى.",
    },
  },
  {
    id: "soft-starter",
    panelId: "motor-pump",
    image: "/products/soft-starter.jpg",
    gallery: ["/products/soft-starter.jpg"],
    priceMin: 25_000,
    priceMax: 55_000,
    currency: "EGP",
    en: {
      title: "Soft starter panel",
      spec: "Electronic soft start · pumps & conveyors",
      body: "Soft-starter panels for controlled acceleration on pumps and conveyors — electronic start with protection and tidy enclosure layout.",
      bullets: [
        "Electronic reduced-voltage / torque control at start",
        "Common for pumps, fans, and conveyors",
        "Tier 1 or Tier 2 soft-starter lines by budget",
        "As-built drawings in the door pocket",
      ],
      metaTitle: "Soft Starter Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "Soft starter panels with indicative EGP ranges. Dual-tier quotes, neat wiring. Greater Cairo.",
    },
    ar: {
      title: "لوحة سوفت ستارتر",
      spec: "تشغيل ناعم إلكتروني · مضخات وسيور",
      body: "لوحات سوفت ستارتر لتسارع محكوم على المضخات والسيور — تشغيل إلكتروني مع حماية وكابينة مرتبة.",
      bullets: [
        "تحكم إلكتروني في الجهد/العزم عند البدء",
        "شائعة للمضخات والمراوح والسيور",
        "سوفت ستارتر من الفئة الأولى أو الثانية حسب الميزانية",
        "مخططات as-built في جيب الباب",
      ],
      metaTitle: "لوحة سوفت ستارتر | أسعار — SH القاهرة",
      metaDescription:
        "لوحات سوفت ستارتر بنطاقات سعر استرشادية. مقايسة بفئتين وأسلاك مرتبة. القاهرة الكبرى.",
    },
  },
  {
    id: "vfd",
    panelId: "vfd",
    image: "/products/vfd.jpg",
    gallery: ["/products/vfd.jpg", "/workshop/vfd-panel.jpg"],
    priceMin: 30_000,
    priceMax: 85_000,
    currency: "EGP",
    en: {
      title: "VFD / inverter panel",
      spec: "Speed control · deep-well & process pumps",
      body: "VFD panels for pump and process speed control — drive, protection, and ducted wiring sized to your kW/HP and site duty.",
      bullets: [
        "Variable frequency speed control",
        "Deep-well, booster, and process pump duty",
        "Economic or Premium inverter brands",
        "Tested before the panel leaves the shop",
      ],
      metaTitle: "VFD Inverter Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "VFD / inverter panels with indicative EGP ranges. Dual-tier quotes for pumps. Greater Cairo.",
    },
    ar: {
      title: "لوحة محول تردد (VFD)",
      spec: "تحكم في السرعة · آبار ومضخات عمليات",
      body: "لوحات VFD للتحكم في سرعة المضخات والعمليات — درايف وحماية وأسلاك في مجاري حسب القدرة وواجب الموقع.",
      bullets: [
        "تحكم في السرعة بتردد متغير",
        "آبار عميقة ومضخات رفع وعمليات",
        "إنفرتر اقتصادي أو ممتاز",
        "اختبار قبل خروج اللوحة من الورشة",
      ],
      metaTitle: "لوحة VFD | أسعار — SH القاهرة",
      metaDescription:
        "لوحات محول تردد VFD بنطاقات سعر استرشادية. مقايسة بفئتين للمضخات. القاهرة الكبرى.",
    },
  },
  {
    id: "vfd-abb",
    panelId: "vfd",
    image: "/products/abb-vfd.jpg",
    gallery: ["/products/abb-vfd.jpg", "/workshop/drive.jpg"],
    priceMin: 45_000,
    priceMax: 120_000,
    currency: "EGP",
    en: {
      title: "VFD panel — Tier 1 drive example",
      spec: "ABB-class inverter duty · premium path",
      body: "Inverter panels built around heavy-duty Tier 1 drive lines when site uptime and brand preference call for the Premium path — same shop wiring standards as our Economic VFD builds.",
      bullets: [
        "Premium / Tier 1 inverter specification path",
        "Pump and process speed control",
        "Same numbering, ferrules, and as-built handover",
        "Quoted after motor size and duty notes",
      ],
      metaTitle: "Tier 1 VFD Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "Premium-path VFD panels with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة VFD — مثال درايف الفئة الأولى",
      spec: "إنفرتر فئة ممتازة · مسار Premium",
      body: "لوحات إنفرتر حول خطوط درايف ثقيلة من الفئة الأولى عندما يطلب الموقع استمرارية وتفضيل ماركة في المسار الممتاز — بنفس معايير أسلاك الورشة مثل لوحات VFD الاقتصادية.",
      bullets: [
        "مواصفة إنفرتر ممتاز / الفئة الأولى",
        "تحكم سرعة للمضخات والعمليات",
        "نفس الترقيم والفيرولات وas-built",
        "تُسعَّر بعد القدرة وملاحظات الواجب",
      ],
      metaTitle: "لوحة VFD ممتاز | أسعار — SH القاهرة",
      metaDescription:
        "لوحات VFD بالمسار الممتاز بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "ats",
    panelId: "ats",
    image: "/products/ats.jpg",
    gallery: ["/products/ats.jpg", "/workshop/ats-panel.jpg"],
    priceMin: 28_000,
    priceMax: 75_000,
    currency: "EGP",
    en: {
      title: "ATS transfer panel",
      spec: "Typical 100–400 A · grid ↔ generator",
      body: "Automatic transfer switch panels for safe grid-to-generator changeover — interlocks, phase protection, and controllers chosen Economic or Premium.",
      bullets: [
        "Grid ↔ generator transfer with interlocks",
        "Phase protection when specified",
        "Sized to amperage and site notes",
        "As-built schematic in the door pocket",
      ],
      metaTitle: "ATS Transfer Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "ATS panels with indicative EGP ranges. Dual-tier quotes for generator changeover. Greater Cairo.",
    },
    ar: {
      title: "لوحة تحويل تلقائي (ATS)",
      spec: "عادة 100–400 أمبير · شبكة ↔ مولد",
      body: "لوحات تحويل تلقائي لنقل آمن بين الشبكة والمولد — إنترلوك وحماية أطوار ومتحكمات اقتصادية أو ممتازة.",
      bullets: [
        "نقل شبكة ↔ مولد مع إنترلوك",
        "حماية أطوار عند الطلب",
        "تُحدَّد حسب الأمبير وملاحظات الموقع",
        "مخطط as-built في جيب الباب",
      ],
      metaTitle: "لوحة ATS | أسعار — SH القاهرة",
      metaDescription:
        "لوحات ATS بنطاقات سعر استرشادية. مقايسة بفئتين لتحويل المولدات. القاهرة الكبرى.",
    },
  },
  {
    id: "plc",
    panelId: "plc",
    image: "/products/plc.jpg",
    gallery: ["/products/plc.jpg", "/workshop/plc-panel.jpg"],
    priceMin: 45_000,
    priceMax: 140_000,
    currency: "EGP",
    en: {
      title: "PLC / HMI panel",
      spec: "Machine & irrigation automation — scope-based",
      body: "PLC and HMI cabinets aligned to your machine or irrigation sequence — clear I/O layout, labeled terminals, and drawings that stay with the panel.",
      bullets: [
        "Custom I/O for the machine or process",
        "HMI when local operator control is required",
        "Delta, Omron, Siemens, and other lines by tier",
        "Scope-based quote after your sequence brief",
      ],
      metaTitle: "PLC HMI Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "PLC / HMI automation panels with indicative EGP ranges. Dual-tier brands. Greater Cairo.",
    },
    ar: {
      title: "لوحة PLC / HMI",
      spec: "أتمتة ماكينات وري — حسب نطاق العمل",
      body: "كابينات PLC وHMI متوافقة مع تسلسل الماكينة أو الري — توزيع I/O واضح ونهايات معلّمة ومخططات تبقى مع اللوحة.",
      bullets: [
        "I/O مخصص للماكينة أو العملية",
        "HMI عند الحاجة لتحكم محلي",
        "دلتا وأومرون وسيمنز وغيرها حسب الفئة",
        "مقايسة حسب النطاق بعد ملخص التسلسل",
      ],
      metaTitle: "لوحة PLC وHMI | أسعار — SH القاهرة",
      metaDescription:
        "لوحات PLC وHMI بنطاقات سعر استرشادية. ماركات بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "distribution-mdb",
    panelId: "distribution",
    image: "/workshop/switchgear.jpg",
    gallery: ["/workshop/switchgear.jpg", "/products/wiring.jpg"],
    priceMin: 35_000,
    priceMax: 150_000,
    currency: "EGP",
    en: {
      title: "Main distribution board (MDB)",
      spec: "Incoming supply · main feeders & protection",
      body: "Main distribution boards sized to the incoming supply — breakers, buswork, and labeled feeders for factories and commercial buildings.",
      bullets: [
        "MDB sized to incoming amperage",
        "Main feeder protection and distribution",
        "Economic or Premium switchgear paths",
        "As-built drawings with the board",
      ],
      metaTitle: "MDB Main Distribution Board | Prices — SH Cairo",
      metaDescription:
        "Main distribution boards (MDB) with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة توزيع رئيسية (MDB)",
      spec: "تغذية واردة · مغذيات رئيسية وحماية",
      body: "لوحات توزيع رئيسية بحجم التغذية الواردة — قواطع وبسبارات ومغذيات معلّمة للمصانع والمباني التجارية.",
      bullets: [
        "MDB بحجم أمبير التغذية الواردة",
        "حماية وتوزيع المغذيات الرئيسية",
        "مسار قواطع اقتصادي أو ممتاز",
        "مخططات as-built مع اللوحة",
      ],
      metaTitle: "لوحة توزيع رئيسية MDB | أسعار — SH القاهرة",
      metaDescription:
        "لوحات توزيع رئيسية MDB بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "distribution-sdb",
    panelId: "distribution",
    image: "/products/wiring.jpg",
    gallery: ["/products/wiring.jpg", "/workshop/switchgear.jpg"],
    priceMin: 18_000,
    priceMax: 75_000,
    currency: "EGP",
    en: {
      title: "Sub distribution board (SDB / DB)",
      spec: "Sub feeders · lighting and power circuits",
      body: "Sub distribution and DB panels for lighting and power circuits downstream of the MDB — neat breakers and clear circuit labeling.",
      bullets: [
        "SDB / DB for lighting and power",
        "Circuit labeling for maintenance",
        "Tier 1 or Tier 2 breakers by budget",
        "Pre-delivery checks and as-built drawings",
      ],
      metaTitle: "SDB DB Sub Distribution | Prices — SH Cairo",
      metaDescription:
        "Sub distribution boards (SDB / DB) with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة توزيع فرعية (SDB / DB)",
      spec: "مغذيات فرعية · دوائر إضاءة وقوى",
      body: "لوحات توزيع فرعية ولوحات DB لإضاءة والقوى بعد الـ MDB — قواطع مرتبة وتسمية دوائر واضحة.",
      bullets: [
        "SDB / DB للإضاءة والقوى",
        "تسمية دوائر للصيانة",
        "قواطع الفئة الأولى أو الثانية حسب الميزانية",
        "فحوص قبل التسليم ومخططات as-built",
      ],
      metaTitle: "لوحة توزيع فرعية SDB DB | أسعار — SH القاهرة",
      metaDescription:
        "لوحات توزيع فرعية SDB وDB بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "bms",
    panelId: "bms",
    image: "/products/bms.jpg",
    gallery: ["/products/bms.jpg"],
    priceMin: 40_000,
    priceMax: 130_000,
    currency: "EGP",
    en: {
      title: "BMS panel",
      spec: "Building management · HVAC & metering I/O",
      body: "BMS interface and control cabinets for building automation contractors — clean I/O layout, labeled terminals, and drawings for HVAC, metering, and monitoring points.",
      bullets: [
        "BMS interface / control cabinets",
        "I/O aligned to the BMS sequence brief",
        "Tier 1 or Tier 2 components by budget",
        "As-built drawings with every cabinet",
      ],
      metaTitle: "BMS Panel | Building Management — SH Cairo",
      metaDescription:
        "BMS panels with indicative EGP ranges. Dual-tier quotes for HVAC and building automation. Greater Cairo.",
    },
    ar: {
      title: "لوحة BMS",
      spec: "إدارة المباني · I/O تكييف وعدّادات",
      body: "كابينات واجهة وتحكم BMS لمقاولي أتمتة المباني — توزيع I/O مرتب ونهايات معلّمة ومخططات لنقاط التكييف والعدادات والمراقبة.",
      bullets: [
        "كابينات واجهة / تحكم BMS",
        "I/O متوافق مع ملخص تسلسل الـ BMS",
        "مكونات الفئة الأولى أو الثانية حسب الميزانية",
        "مخططات as-built مع كل كابينة",
      ],
      metaTitle: "لوحة BMS | إدارة المباني — SH القاهرة",
      metaDescription:
        "لوحات BMS بنطاقات سعر استرشادية. مقايسة بفئتين للتكييف وأتمتة المباني. القاهرة الكبرى.",
    },
  },
  {
    id: "fire-alarm",
    panelId: "fire",
    image: "/products/fire-alarm.jpg",
    gallery: ["/products/fire-alarm.jpg", "/products/fire-alarm-2.jpg"],
    priceMin: 25_000,
    priceMax: 90_000,
    currency: "EGP",
    en: {
      title: "Fire alarm interface panel",
      spec: "Fire alarm interface · contractor packages",
      body: "Fire alarm interface cabinets for contractor packages — neat terminations, clear drawings, and dual-tier component options for building fire systems.",
      bullets: [
        "Fire alarm interface / control cabinets",
        "Clean terminations for contractor handover",
        "Economic or Premium switchgear paths",
        "As-built schematic and pre-delivery checks",
      ],
      metaTitle: "Fire Alarm Panel | Prices — SH Electrical Cairo",
      metaDescription:
        "Fire alarm interface panels with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة إنذار حريق",
      spec: "واجهة إنذار حريق · حزم المقاولين",
      body: "كابينات واجهة إنذار حريق لحزم المقاولين — نهايات مرتبة ومخططات واضحة وخيارات مكونات بفئتين لأنظمة حريق المباني.",
      bullets: [
        "كابينات واجهة / تحكم إنذار حريق",
        "نهايات نظيفة لتسليم المقاول",
        "مسار قواطع اقتصادي أو ممتاز",
        "مخطط as-built وفحوص قبل التسليم",
      ],
      metaTitle: "لوحة إنذار حريق | أسعار — SH القاهرة",
      metaDescription:
        "لوحات إنذار حريق بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "firefighting",
    panelId: "fire",
    image: "/products/firefighting.jpg",
    gallery: ["/products/firefighting.jpg"],
    priceMin: 30_000,
    priceMax: 110_000,
    currency: "EGP",
    en: {
      title: "Firefighting pump / zone panel",
      spec: "Fire pumps & zones · contractor packages",
      body: "Firefighting pump and zone control panels for HVAC & firefighting contractor packages — motor starting, interlocks, and documented wiring for pump rooms.",
      bullets: [
        "Firefighting pump and zone control",
        "Sized to pump duty and site notes",
        "Dual-tier contactors and protection",
        "As-built drawings with the panel",
      ],
      metaTitle: "Firefighting Pump Panel | Prices — SH Cairo",
      metaDescription:
        "Firefighting pump and zone panels with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة طلمبات / مناطق مكافحة حريق",
      spec: "طلمبات ومناطق حريق · حزم المقاولين",
      body: "لوحات طلمبات ومناطق مكافحة حريق لحزم مقاولي التكييف والحريق — تشغيل محركات وإنترلوك وأسلاك موثّقة لغرف الطلمبات.",
      bullets: [
        "تحكم طلمبات ومناطق مكافحة حريق",
        "تُحدَّد حسب واجب الطلمبة وملاحظات الموقع",
        "كونتاكتورات وحمايات بفئتين",
        "مخططات as-built مع اللوحة",
      ],
      metaTitle: "لوحة مكافحة حريق | أسعار — SH القاهرة",
      metaDescription:
        "لوحات طلمبات ومناطق مكافحة حريق بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
  {
    id: "pfc",
    panelId: "pfc",
    image: "/products/pfc.jpg",
    gallery: ["/products/pfc.jpg", "/products/pfc-cabinet.jpg", "/products/pfc-regulator.jpg"],
    priceMin: 22_000,
    priceMax: 80_000,
    currency: "EGP",
    en: {
      title: "Power factor correction panel",
      spec: "Capacitor bank · utility PF duty",
      body: "PFC / capacitor bank panels aimed at cutting utility power-factor penalties — switching and protection sized to the bank, quoted after load notes.",
      bullets: [
        "Capacitor bank panels for industrial loads",
        "Aimed at reducing utility PF penalties",
        "Protection and switching sized to the bank",
        "Economic or Premium component paths",
      ],
      metaTitle: "PFC Capacitor Bank Panel | Prices — SH Cairo",
      metaDescription:
        "Power factor correction panels with indicative EGP ranges. Dual-tier quotes. Greater Cairo.",
    },
    ar: {
      title: "لوحة تحسين معامل القدرة",
      spec: "بنك مكثفات · واجب معامل القدرة",
      body: "لوحات بنوك مكثفات لتقليل غرامات معامل القدرة — تبديل وحماية بحجم البنك، تُسعَّر بعد ملاحظات الحمل.",
      bullets: [
        "بنوك مكثفات للأحمال الصناعية",
        "تهدف لتقليل غرامات معامل القدرة",
        "حماية وتبديل بحجم البنك",
        "مسار مكونات اقتصادي أو ممتاز",
      ],
      metaTitle: "لوحة تحسين معامل القدرة | أسعار — SH القاهرة",
      metaDescription:
        "لوحات بنوك مكثفات بنطاقات سعر استرشادية. مقايسة بفئتين. القاهرة الكبرى.",
    },
  },
];

export const commonProducts: CommonProduct[] = rawCommonProducts.map((item) => {
  const canonical = priceMap.get(item.id);
  return canonical
    ? { ...item, priceMin: canonical.priceMin, priceMax: canonical.priceMax }
    : item;
});

export const productIds = commonProducts.map((p) => p.id);

export function isProductId(value: string): boolean {
  return commonProducts.some((p) => p.id === value);
}

export function getProduct(id: string): CommonProduct | undefined {
  return commonProducts.find((p) => p.id === id);
}

export function productCopy(product: CommonProduct, locale: Locale): ProductLocaleCopy {
  return locale === "ar" ? product.ar : product.en;
}

export function productPath(locale: Locale, id: string): string {
  return `/${locale}/products/${id}/`;
}

export function formatPriceRange(
  min: number,
  max: number,
  currency: string,
  locale: "ar" | "en",
): string {
  const fmt = new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
    numberingSystem: "latn",
  });
  const unit = locale === "ar" ? "ج.م." : currency;
  return `${fmt.format(min)} – ${fmt.format(max)} ${unit}`;
}
