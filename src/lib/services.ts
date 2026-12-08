import type { Locale } from "./i18n";

export const serviceSlugs = [
  "ats",
  "vfd",
  "motor-panels",
  "plc",
  "pfc",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type ServiceCopy = {
  title: string;
  headline: string;
  support: string;
  body: string;
  bullets: readonly string[];
  applications: readonly string[];
  metaTitle: string;
  metaDescription: string;
  ctaPrefill: string;
};

export type ServiceDef = {
  slug: ServiceSlug;
  /** Matches quote-form / solutions item id */
  panelId: string;
  image: string;
  en: ServiceCopy;
  ar: ServiceCopy;
};

export const services: ServiceDef[] = [
  {
    slug: "ats",
    panelId: "ats",
    image: "/products/ats.jpg",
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
      metaTitle: "ATS Panels Egypt | Generator Transfer — SH Electrical",
      metaDescription:
        "ATS control panels for safe grid-to-generator transfer. Dual-tier quotes, neat wiring, as-built drawings. Greater Cairo & industrial zones.",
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
      metaTitle: "لوحة ATS مصر | تحويل تلقائي للمولدات — SH",
      metaDescription:
        "لوحات تحويل تلقائي ATS لنقل آمن بين الشبكة والمولد. مقايسة بفئتين وأسلاك مرتبة ومخططات. القاهرة الكبرى والمناطق الصناعية.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة ATS (الأمبير / ملاحظات الموقع).",
    },
  },
  {
    slug: "vfd",
    panelId: "vfd",
    image: "/products/vfd.jpg",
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
      metaTitle: "VFD Panels Cairo | Inverter Pump Control — SH Electrical",
      metaDescription:
        "VFD / inverter panels for pumps and process motors. Dual-tier quotes, neat wiring, Greater Cairo delivery.",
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
      metaTitle: "لوحة VFD القاهرة | إنفرتر مضخات — SH",
      metaDescription:
        "لوحات محول تردد VFD للمضخات ومحركات العمليات. مقايسة بفئتين وأسلاك مرتبة وتغطية القاهرة الكبرى.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة VFD (القدرة + واجب المضخة).",
    },
  },
  {
    slug: "motor-panels",
    panelId: "motor-pump",
    image: "/products/star-delta.jpg",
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
      metaTitle: "Motor & Star/Delta Panels Egypt — SH Electrical",
      metaDescription:
        "DOL, Star/Delta, and soft-starter panels for pumps and motors. Dual-tier quotes, neat wiring, Greater Cairo.",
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
      metaTitle: "لوحة محركات وستار دلتا مصر — SH",
      metaDescription:
        "لوحات DOL وستار/دلتا وسوفت ستارتر للمضخات والمحركات. مقايسة بفئتين وأسلاك مرتبة والقاهرة الكبرى.",
      ctaPrefill:
        "مرحبًا — أحتاج مقايسة لوحة محرك/مضخة (القدرة + نوع التشغيل).",
    },
  },
  {
    slug: "plc",
    panelId: "plc",
    image: "/products/plc.jpg",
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
      metaTitle: "PLC HMI Panels Egypt | Industrial Automation — SH",
      metaDescription:
        "Custom PLC and HMI control panels for machines and irrigation. Dual-tier brands, neat wiring, Greater Cairo.",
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
      metaTitle: "لوحة PLC وHMI مصر | أتمتة صناعية — SH",
      metaDescription:
        "لوحات PLC وHMI مخصصة للماكينات والري. ماركات بفئتين وأسلاك مرتبة والقاهرة الكبرى.",
      ctaPrefill: "مرحبًا — أحتاج مقايسة لوحة PLC/HMI (ملاحظات I/O / نوع الماكينة).",
    },
  },
  {
    slug: "pfc",
    panelId: "pfc",
    image: "/products/dol.jpg",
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
      metaTitle: "Power Factor Correction Panels Egypt — SH Electrical",
      metaDescription:
        "PFC / capacitor bank panels to stabilize loads and cut utility penalties. Dual-tier quotes, Greater Cairo.",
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
      metaTitle: "لوحة تحسين معامل القدرة مصر — SH",
      metaDescription:
        "لوحات بنوك مكثفات لتحسين معامل القدرة وتقليل الغرامات. مقايسة بفئتين والقاهرة الكبرى.",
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

export function serviceCopy(service: ServiceDef, locale: Locale): ServiceCopy {
  return locale === "ar" ? service.ar : service.en;
}

export function servicePath(locale: Locale, slug: ServiceSlug): string {
  return `/${locale}/${slug}/`;
}
