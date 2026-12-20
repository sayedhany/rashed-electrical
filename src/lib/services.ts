import type { Locale } from "./i18n";
import { serviceRichData } from "./service-rich-data";

export const serviceSlugs = [
  "distribution",
  "ats",
  "vfd",
  "motor-panels",
  "plc",
  "bms",
  "fire",
  "pfc",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type ServiceCopy = {
  title: string;
  headline: string;
  support: string;
  body: string;
  overviewParagraphs?: readonly string[];
  bullets: readonly string[];
  applications: readonly string[];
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
  ctaPrefill: string;
};

export type ServiceDef = {
  slug: ServiceSlug;
  /** Matches quote-form / solutions item id */
  panelId: string;
  /** Hero / card cover — null until a real photo of this panel type exists */
  image: string | null;
  /** In-page gallery (product photos inside the solution page) */
  gallery: readonly string[];
  en: ServiceCopy;
  ar: ServiceCopy;
};

export const services: ServiceDef[] = [
  {
    slug: "distribution",
    panelId: "distribution",
    image: "/products/wiring.jpg",
    gallery: ["/products/wiring.jpg", "/workshop/switchgear.jpg"],
    en: {
      title: "Electrical distribution panels",
      headline: "MDB, SDB, and DB panels for lighting and power",
      support:
        "Main and sub distribution boards for industrial and commercial sites — same shop discipline as our control builds.",
      body: "SH builds distribution panels when the site needs clean buswork, labeled feeders, and drawings that match what arrives on site — not control-only cabinets.",
      bullets: [
        "Main distribution boards (MDB) sized to incoming supply",
        "Sub distribution and lighting / power DBs",
        "Economic or Premium breakers and protection",
        "Numbered wiring and clear feeder labeling",
        "As-built schematic and 1-year assembly warranty",
      ],
      applications: [
        "Factories and workshops",
        "Commercial buildings and compounds",
        "Pump stations and industrial packages",
      ],
      metaTitle: "Custom Distribution Boards Builder Egypt | MDB SDB — SH",
      metaDescription:
        "Custom MDB, SDB, and DB electrical distribution panels built to your SLD with copper busbars, numbered feeders & As-Built CAD in Greater Cairo.",
      ctaPrefill:
        "Hello — I need a distribution panel quote (MDB/SDB/DB + amps).",
    },
    ar: {
      title: "لوحات التوزيع الكهربائية",
      headline: "لوحات MDB وSDB وDB للإضاءة والقوى",
      support:
        "لوحات توزيع رئيسية وفرعية للمواقع الصناعية والتجارية — بنفس انضباط ورشة لوحات التحكم.",
      body: "SH يبني لوحات التوزيع عندما يحتاج الموقع بسبارات مرتبة ومغذيات معلّمة ومخططات تطابق ما يصل للموقع — مش كابينات كنترول فقط.",
      bullets: [
        "لوحات توزيع رئيسية (MDB) بحجم التغذية الواردة",
        "توزيع فرعي ولوحات إضاءة وقوى",
        "قواطع وحمايات اقتصادية أو ممتازة",
        "أسلاك مرقّمة وتسمية مغذيات واضحة",
        "مخطط as-built وضمان تجميع لسنة",
      ],
      applications: [
        "المصانع والورش",
        "المباني التجارية والكمبوندات",
        "محطات الطلمبات والحزم الصناعية",
      ],
      metaTitle: "تصميم وتجميع لوحات التوزيع الكهربائية في مصر | MDB وDB — SH",
      metaDescription:
        "تصميم وتجميع لوحات التوزيع الرئيسية MDB والفرعية SDB وDB ببارات نحاس ومخططات As-Built مطابقة للرسومات في القاهرة والمناطق الصناعية.",
      ctaPrefill:
        "مرحبًا — أحتاج مقايسة لوحة توزيع (MDB/SDB/DB + الأمبير).",
    },
  },
  {
    slug: "ats",
    panelId: "ats",
    image: "/products/ats.jpg",
    gallery: ["/products/ats.jpg", "/workshop/ats-panel.jpg"],
    en: {
      title: "ATS panels",
      headline: "Automatic transfer switch panels for grid ↔ generator duty",
      support:
        "Mechanical and electrical interlocks, phase protection, and dual-tier component options for dealers and sites across Greater Cairo.",
      body: "SH builds ATS panels for generator dealers and critical-power sites that need a clean enclosure, clear drawings, and a documented handover — not a black box.",
      bullets: [
        "Grid-to-generator transfer with interlocks",
        "Phase sequence / failure protection when specified",
        "Economic or Premium controllers and switchgear",
        "As-built schematic in the door pocket",
        "Pre-delivery checks and 1-year assembly warranty",
      ],
      applications: [
        "Generator dealers & rental fleets",
        "Factories and commercial buildings",
        "Water stations and farms with standby gensets",
      ],
      metaTitle: "Custom ATS Panel Builder Egypt | Generator Changeover — SH",
      metaDescription:
        "Engineering and assembly of 63A–800A+ ATS automatic transfer switch panels with mechanical & electrical interlocks for generators in Egypt.",
      ctaPrefill: "Hello — I need an ATS panel quote (amps / site notes).",
    },
    ar: {
      title: "لوحات التحويل التلقائي (ATS)",
      headline: "لوحات تحويل تلقائي بين الشبكة والمولد",
      support:
        "إنترلوك ميكانيكي وكهربائي وحماية أطوار وخيارات مكونات بفئتين لوكلاء المولدات والمواقع في القاهرة الكبرى.",
      body: "SH يبني لوحات ATS لوكلاء المولدات ومواقع الطاقة الحرجة التي تحتاج كابينة مرتبة ومخططات واضحة وتسليم موثّق — مش صندوقاً مغلقاً.",
      bullets: [
        "نقل بين الشبكة والمولد مع إنترلوك",
        "حماية تتابع/فشل أطوار عند الطلب",
        "متحكمات وقواطع اقتصادية أو ممتازة",
        "مخطط as-built في جيب الباب",
        "فحوص قبل التسليم وضمان تجميع لسنة",
      ],
      applications: [
        "وكلاء المولدات وأساطيل التأجير",
        "المصانع والمباني التجارية",
        "محطات المياه والمزارع بمولد احتياطي",
      ],
      metaTitle: "تصميم وتجميع لوحات التحويل التلقائي ATS للمولدات في مصر — SH",
      metaDescription:
        "تصميم وتجميع لوحات ATS للمولدات من 63 إلى 800+ أمبير بإنترلوك مزدوج وحماية فازات واختبار نقل الحمل في ورشة SH بالقاهرة.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة ATS (الأمبير / ملاحظات الموقع).",
    },
  },
  {
    slug: "vfd",
    panelId: "vfd",
    image: "/products/vfd.jpg",
    gallery: [
      "/products/vfd.jpg",
      "/workshop/vfd-panel.jpg",
      "/products/abb-vfd.jpg",
      "/workshop/drive.jpg",
    ],
    en: {
      title: "VFD panels",
      headline: "Inverter panels for pumps, fans, and process motors",
      support:
        "Speed control and soft starting sized to your kW/HP — Economic or Premium drive brands.",
      body: "VFD panels from SH are built for pump and process duty: ducted wiring, correct protection, and drawings your electrician can follow on site.",
      bullets: [
        "Speed control and energy-minded pump duty",
        "Soft starting for mechanical and electrical stress reduction",
        "Tier 1 or Tier 2 inverter lines by budget",
        "Numbered wiring and ferrules throughout",
        "Tested before the panel leaves the shop",
      ],
      applications: [
        "Deep wells and booster pumps",
        "HVAC fans and process conveyors",
        "Factory motors needing speed trim",
      ],
      metaTitle: "Custom VFD Panel Builder Egypt | Deep-Well & Pump Drives — SH",
      metaDescription:
        "VFD inverter control panels engineered for deep-well pumps, HVAC fans & factory motors with IP54 cooling & PID control in Greater Cairo.",
      ctaPrefill: "Hello — I need a VFD panel quote (kW/HP + pump duty).",
    },
    ar: {
      title: "لوحات محول التردد (VFD)",
      headline: "لوحات إنفرتر للمضخات والمراوح ومحركات العمليات",
      support:
        "تحكم في السرعة وتشغيل ناعم حسب القدرة — ماركات اقتصادية أو ممتازة.",
      body: "لوحات VFD من SH تُبنى لواجب المضخات والعمليات: أسلاك في مجاري وحماية صحيحة ومخططات يتبعها الكهربائي في الموقع.",
      bullets: [
        "تحكم في السرعة وواجب مضخات موفر للطاقة",
        "تشغيل ناعم لتقليل الإجهاد الميكانيكي والكهربائي",
        "إنفرتر من الفئة الأولى أو الثانية حسب الميزانية",
        "أسلاك مرقّمة وفيرولات على النهايات",
        "اختبار قبل خروج اللوحة من الورشة",
      ],
      applications: [
        "الآبار العميقة ومضخات الرفع",
        "مراوح التكييف وسيور العمليات",
        "محركات المصانع التي تحتاج ضبط سرعة",
      ],
      metaTitle: "تجميع لوحات محول التردد VFD للطلمبات والآبار في مصر — SH",
      metaDescription:
        "تصميم وتجميع لوحات إنفرتر VFD لطلمبات الآبار العميقة والمصانع مع تبريد IP54 وضبط PID وحماية الفازات في القاهرة الكبرى.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة VFD (القدرة + واجب المضخة).",
    },
  },
  {
    slug: "motor-panels",
    panelId: "motor-pump",
    image: "/products/star-delta.jpg",
    gallery: [
      "/products/star-delta.jpg",
      "/products/dol.jpg",
      "/products/soft-starter.jpg",
      "/workshop/star-delta.jpg",
    ],
    en: {
      title: "Motor & pump panels",
      headline: "DOL, Star/Delta, and soft-starter panels for motors and pumps",
      support:
        "Sized to motor power for factories, water stations, and deep-well contractors.",
      body: "Motor control is where messy wiring costs you hours on site. SH panels ship with numbered wires, ferrules, and an as-built so the install stays accountable.",
      bullets: [
        "DOL for straightforward across-the-line starts",
        "Star/Delta for reduced-voltage starting on larger motors",
        "Soft starter panels for controlled acceleration",
        "Dual-tier contactors and protection devices",
        "As-built CAD schematic with every panel",
      ],
      applications: [
        "Water-well drilling contractors",
        "Submersible pump suppliers",
        "Factory maintenance teams",
      ],
      metaTitle: "Motor & Pump Control Panel Builder Egypt | DOL Star/Delta — SH",
      metaDescription:
        "Custom DOL, Star/Delta, and Soft Starter panels for submersible water-well pumps, compressors & industrial motors in Egypt.",
      ctaPrefill: "Hello — I need a motor/pump panel quote (kW/HP + start type).",
    },
    ar: {
      title: "لوحات المحركات والمضخات",
      headline: "لوحات DOL وستار/دلتا وسوفت ستارتر للمحركات والمضخات",
      support:
        "تُحدَّد حسب قدرة المحرك للمصانع ومحطات المياه ومقاولي الآبار.",
      body: "تحكم المحركات هو المكان الذي يكلّفك فيه التوصيل العشوائي ساعات في الموقع. لوحات SH تخرج بأسلاك مرقّمة وفيرولات وas-built حتى يبقى التركيب قابلاً للمساءلة.",
      bullets: [
        "DOL للتشغيل المباشر البسيط",
        "ستار/دلتا لبدء بجهد مخفّض على المحركات الأكبر",
        "لوحات سوفت ستارتر لتسارع محكوم",
        "كونتاكتورات وحمايات بفئتين",
        "مخطط CAD as-built مع كل لوحة",
      ],
      applications: [
        "مقاولو حفر الآبار",
        "مورّدو الطلمبات الغاطسة",
        "فرق صيانة المصانع",
      ],
      metaTitle: "تجميع لوحات المحركات والطلمبات في مصر | DOL وستار دلتا — SH",
      metaDescription:
        "تصميم وتجميع لوحات تشغيل المحركات والطلمبات (DOL وستار/دلتا وسوفت ستارتر) لمقاولي الآبار والمصانع مع أسلاك مرقّمة ومخطط As-Built.",
      ctaPrefill:
        "مرحبًا — أحتاج مقايسة لوحة محرك/مضخة (القدرة + نوع التشغيل).",
    },
  },
  {
    slug: "plc",
    panelId: "plc",
    image: "/products/plc.jpg",
    gallery: ["/products/plc.jpg", "/workshop/plc-panel.jpg"],
    en: {
      title: "PLC & HMI panels",
      headline: "Automation cabinets for machines, lines, and irrigation",
      support:
        "Custom PLC/HMI panels aligned to your sequence — Tier 1 or cost-effective industrial platforms.",
      body: "We build PLC cabinets that match the machine logic you actually run: clear I/O layout, labeled terminals, and drawings that stay with the panel.",
      bullets: [
        "Custom I/O layout for the machine or process",
        "HMI integration when the operator needs local control",
        "Delta, Omron, Siemens, and other lines by tier",
        "Maintainable wiring for plant electricians",
        "Scope-based quoting after your sequence brief",
      ],
      applications: [
        "Packaging and small production lines",
        "Machine builders / OEMs",
        "Irrigation and fertigation automation",
      ],
      metaTitle: "PLC & HMI Automation Panel Builder Egypt | Custom Lines — SH",
      metaDescription:
        "Industrial PLC & HMI automation panels for packaging lines, mixers, OEMs & smart irrigation systems built in Greater Cairo, Egypt.",
      ctaPrefill: "Hello — I need a PLC/HMI panel quote (I/O notes / machine type).",
    },
    ar: {
      title: "لوحات PLC وHMI",
      headline: "كابينات أتمتة للماكينات والخطوط والري",
      support:
        "لوحات PLC/HMI مخصصة متوافقة مع تسلسلك — منصات الفئة الأولى أو الصناعية الأوفر تكلفة.",
      body: "نبني كابينات PLC تطابق منطق الماكينة الفعلي: توزيع I/O واضح ونهايات معلّمة ومخططات تبقى مع اللوحة.",
      bullets: [
        "توزيع I/O مخصص للماكينة أو العملية",
        "دمج HMI عندما يحتاج المشغّل تحكماً محلياً",
        "دلتا وأومرون وسيمنز وغيرها حسب الفئة",
        "أسلاك قابلة للصيانة لكهربائي المصنع",
        "مقايسة حسب النطاق بعد ملخص التسلسل",
      ],
      applications: [
        "خطوط التعبئة والإنتاج الصغيرة",
        "صانعو الماكينات / OEM",
        "أتمتة الري والتسميد",
      ],
      metaTitle: "تصميم وبرمجة لوحات الأتمتة PLC وHMI للمصانع والري في مصر — SH",
      metaDescription:
        "تصميم وتجميع وبرمجة لوحات PLC وشاشات HMI لخطوط الإنتاج والتعبئة وأنظمة الري الذكي بماركات الفئة الأولى أو دلتا في القاهرة الكبرى.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة PLC/HMI (ملاحظات I/O / نوع الماكينة).",
    },
  },
  {
    slug: "bms",
    panelId: "bms",
    image: "/products/bms.jpg",
    gallery: ["/products/bms.jpg"],
    en: {
      title: "BMS panels",
      headline: "Building management cabinets for HVAC and automation",
      support:
        "Interface and control cabinets for BMS contractors — clean I/O, labeled terminals, dual-tier components.",
      body: "BMS panels from SH give building automation teams a maintainable enclosure: ducted wiring, clear drawings, and a documented handover for HVAC, metering, and monitoring points.",
      bullets: [
        "BMS interface / control cabinets for building sites",
        "I/O layout aligned to the BMS sequence brief",
        "Tier 1 or Tier 2 components by budget",
        "Numbered wiring for plant and BMS technicians",
        "As-built drawings with every cabinet",
      ],
      applications: [
        "Commercial buildings and compounds",
        "HVAC & BMS contractors",
        "Factories adding building automation",
      ],
      metaTitle: "BMS Panel Builder Egypt | DDC & HVAC Control Cabinets — SH",
      metaDescription:
        "Custom BMS marshalling and DDC interface cabinets for HVAC contractors, chillers & building metering across Greater Cairo, Egypt.",
      ctaPrefill: "Hello — I need a BMS panel quote (I/O / HVAC notes).",
    },
    ar: {
      title: "لوحات BMS",
      headline: "كابينات إدارة المباني للتكييف والأتمتة",
      support:
        "كابينات واجهة وتحكم لمقاولي BMS — I/O مرتب ونهايات معلّمة ومكونات بفئتين.",
      body: "لوحات BMS من SH تعطي فرق أتمتة المباني كابينة قابلة للصيانة: أسلاك في مجاري ومخططات واضحة وتسليم موثّق لنقاط التكييف والعدادات والمراقبة.",
      bullets: [
        "كابينات واجهة / تحكم BMS للمباني",
        "توزيع I/O متوافق مع ملخص تسلسل الـ BMS",
        "مكونات الفئة الأولى أو الثانية حسب الميزانية",
        "أسلاك مرقّمة لفنيي الموقع والـ BMS",
        "مخططات as-built مع كل كابينة",
      ],
      applications: [
        "المباني التجارية والكمبوندات",
        "مقاولو التكييف وBMS",
        "مصانع تضيف أتمتة مباني",
      ],
      metaTitle: "تصميم وتجميع لوحات إدارة المباني BMS في مصر | مقاولي التكييف — SH",
      metaDescription:
        "تجميع كابينات BMS وربط وحدات DDC للتكييف المركزي والعدادات لمقاولي المباني بترقيم نقاط كامل ومخططات As-Built في مصر.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة BMS (ملاحظات I/O / التكييف).",
    },
  },
  {
    slug: "fire",
    panelId: "fire",
    image: "/products/firefighting.jpg",
    gallery: ["/products/firefighting.jpg", "/products/fire-alarm.jpg", "/products/fire-alarm-2.jpg"],
    en: {
      title: "Fire alarm & firefighting panels",
      headline: "Fire interface cabinets and firefighting pump panels",
      support:
        "Panels for HVAC & firefighting contractor packages — neat terminations, clear drawings, dual-tier options.",
      body: "SH builds fire alarm interface cabinets and firefighting pump / zone control panels with the same wiring discipline as our motor and ATS work — ready for contractor handover.",
      bullets: [
        "Fire alarm interface / control cabinets",
        "Firefighting pump and zone control panels",
        "Clean terminations for contractor packages",
        "Economic or Premium switchgear paths",
        "As-built schematic and pre-delivery checks",
      ],
      applications: [
        "HVAC & firefighting contractors",
        "Commercial and industrial buildings",
        "Pump rooms and firefighting packages",
      ],
      metaTitle: "Fire Alarm & Firefighting Pump Panel Builder Egypt — SH",
      metaDescription:
        "Custom firefighting pump panels (Jockey/Electric/Diesel) and fire alarm HVAC shutdown interface cabinets for MEP contractors in Egypt.",
      ctaPrefill:
        "Hello — I need a fire alarm / firefighting panel quote (pump / zone notes).",
    },
    ar: {
      title: "لوحات إنذار ومكافحة الحريق",
      headline: "كابينات إنذار حريق ولوحات طلمبات مكافحة الحريق",
      support:
        "لوحات لحزم مقاولي التكييف ومكافحة الحريق — نهايات مرتبة ومخططات واضحة وخيارات بفئتين.",
      body: "SH يبني كابينات واجهة إنذار حريق ولوحات طلمبات / مناطق مكافحة حريق بنفس انضباط أسلاك لوحات المحركات وATS — جاهزة لتسليم المقاول.",
      bullets: [
        "كابينات واجهة / تحكم إنذار حريق",
        "لوحات طلمبات ومناطق مكافحة حريق",
        "نهايات نظيفة لحزم المقاولين",
        "مسار قواطع اقتصادي أو ممتاز",
        "مخطط as-built وفحوص قبل التسليم",
      ],
      applications: [
        "مقاولو التكييف ومكافحة الحريق",
        "المباني التجارية والصناعية",
        "غرف الطلمبات وحزم مكافحة الحريق",
      ],
      metaTitle: "تجميع لوحات إنذار ومكافحة الحريق للمقاولين في مصر — SH",
      metaDescription:
        "تصميم وتجميع لوحات طلمبات مكافحة الحريق (جوكي وكهرباء وديزل) وكابينات ربط إنذار الحريق مع التكييف والمصاعد في القاهرة الكبرى.",
      ctaPrefill:
        "مرحبًا — أحتاج مقايسة لوحة إنذار / مكافحة حريق (طلمبة / مناطق).",
    },
  },
  {
    slug: "pfc",
    panelId: "pfc",
    image: "/products/pfc.jpg",
    gallery: ["/products/pfc.jpg", "/products/pfc-cabinet.jpg", "/products/pfc-regulator.jpg"],
    en: {
      title: "Power factor correction",
      headline: "Capacitor bank panels to cut utility penalties",
      support:
        "PFC panels sized to your load notes — for factories and commercial sites watching the utility bill.",
      body: "Power factor correction panels from SH follow the same shop rules as our motor and ATS builds: neat ducts, labeled circuits, and documentation in the door.",
      bullets: [
        "Capacitor bank panels for industrial loads",
        "Aimed at reducing utility power-factor penalties",
        "Protection and switching sized to the bank",
        "Economic or Premium component paths",
        "As-built drawings with every panel",
      ],
      applications: [
        "Factories with inductive motor loads",
        "Commercial buildings on utility metering",
        "Plants under PF penalty pressure",
      ],
      metaTitle: "Power Factor Correction (PFC) Panel Builder Egypt — SH",
      metaDescription:
        "Custom automatic capacitor bank (PFC) panels and detuned harmonic banks engineered to eliminate factory utility penalties in Egypt.",
      ctaPrefill: "Hello — I need a PFC / capacitor bank panel quote (load notes).",
    },
    ar: {
      title: "تحسين معامل القدرة",
      headline: "لوحات بنوك مكثفات لتقليل غرامات الشبكة",
      support:
        "لوحات تحسين معامل القدرة حسب ملاحظات الحمل — للمصانع والمواقع التجارية التي تتابع فاتورة الكهرباء.",
      body: "لوحات PFC من SH تتبع نفس قواعد الورشة مثل لوحات المحركات وATS: مجاري مرتبة ودوائر معلّمة وتوثيق في الباب.",
      bullets: [
        "بنوك مكثفات للأحمال الصناعية",
        "تهدف لتقليل غرامات معامل القدرة",
        "حماية وتبديل بحجم البنك",
        "مسار مكونات اقتصادي أو ممتاز",
        "مخططات as-built مع كل لوحة",
      ],
      applications: [
        "مصانع بأحمال محركات حثية",
        "مبانٍ تجارية على عداد الشبكة",
        "مصانع تحت ضغط غرامات معامل القدرة",
      ],
      metaTitle: "تصميم وتجميع لوحات تحسين معامل القدرة PFC في مصر — SH",
      metaDescription:
        "تصميم وتجميع لوحات بنوك المكثفات وتحسين معامل القدرة PFC لإلغاء غرامات الكهرباء بالمصانع والمباني في مصر مع خيار ملفات التوافقيات.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة تحسين معامل القدرة (ملاحظات الحمل).",
    },
  },
];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export function getService(slug: string): ServiceDef | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceByPanelId(panelId: string): ServiceDef | undefined {
  return services.find((s) => s.panelId === panelId);
}

export function serviceCopy(service: ServiceDef, locale: Locale): ServiceCopy {
  const base = locale === "ar" ? service.ar : service.en;
  const rich = serviceRichData[service.slug]?.[locale];
  if (!rich) return base;
  return {
    ...base,
    overviewParagraphs: base.overviewParagraphs ?? rich.overviewParagraphs,
    technicalSpecs: base.technicalSpecs ?? rich.technicalSpecs,
    configurations: base.configurations ?? rich.configurations,
    safetyStandards: base.safetyStandards ?? rich.safetyStandards,
    faqs: base.faqs ?? rich.faqs,
  };
}

export function servicePath(locale: Locale, slug: ServiceSlug): string {
  return `/${locale}/${slug}/`;
}
