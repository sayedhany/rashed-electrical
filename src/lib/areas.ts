import type { GuideSlug } from "./guides";
import type { Locale } from "./i18n";
import type { ServiceSlug } from "./services";

export const areaSlugs = [
  "gesr-el-suez",
  "el-obour",
  "10th-of-ramadan",
  "6th-of-october",
  "ismailia-desert-road",
  "greater-cairo",
] as const;

export type AreaSlug = (typeof areaSlugs)[number];

export type AreaLocaleCopy = {
  name: string;
  shortLabel: string;
  quoteLocation: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  support: string;
  overviewParagraphs: readonly string[];
  localIndustries: readonly string[];
  logisticsPoints: readonly string[];
  faqs: readonly { q: string; a: string }[];
};

export type AreaDef = {
  slug: AreaSlug;
  recommendedServices: readonly ServiceSlug[];
  recommendedGuides: readonly GuideSlug[];
  en: AreaLocaleCopy;
  ar: AreaLocaleCopy;
};

export const areas: AreaDef[] = [
  {
    slug: "gesr-el-suez",
    recommendedServices: ["distribution", "steam-iron", "motor-panels", "ats"],
    recommendedGuides: [
      "garment-factory-steam-boiler-guide",
      "mdb-sdb-distribution-board-guide",
      "electrical-panel-quality-checklist",
    ],
    en: {
      name: "Gesr El Suez & El Salam",
      shortLabel: "Gesr El Suez · El Salam",
      quoteLocation: "Gesr El Suez / El Salam, Cairo",
      metaTitle: "Electrical Panel Workshop in Gesr El Suez & El Salam Cairo — SH",
      metaDescription:
        "SH Electrical panel-building workshop in Gesr El Suez serving El Salam & East Cairo factories: MDB/DB, ATS, motor panels & garment steam boilers.",
      headline: "Electrical panel & steam-boiler workshop in Gesr El Suez & El Salam",
      support:
        "Direct workshop access in Gesr El Suez for East Cairo garment ateliers, workshops, commercial buildings, and industrial zones along El Salam.",
      overviewParagraphs: [
        "Our electrical panel assembly workshop operates directly from Gesr El Suez, making pre-delivery inspection (FAT), urgent boiler control retrofits, and panel pickups fast and convenient for contractors and factories across Gesr El Suez, El Salam, Ain Shams, and El Marg.",
        "Because garment workshops, commercial laundries, and light manufacturing plants cluster heavily along Gesr El Suez and El Salam Industrial Zone, we stock and assemble both standard distribution/control panels and 2–36 kW+ industrial steam-iron boiler units with numbered high-temperature wiring.",
      ],
      localIndustries: [
        "Ready-made garment factories, pressing workshops & commercial laundries",
        "Light manufacturing, plastics, and metalworking workshops in El Salam",
        "Commercial buildings & backup diesel generator ATS installations",
        "Contractors picking up pre-tested panels directly from the workshop",
      ],
      logisticsPoints: [
        "Workshop base in Gesr El Suez — easy client inspection and FAT bench testing before dispatch.",
        "Rapid turnaround for urgent boiler control retrofits and replacement Star/Delta or DOL panels.",
        "Every build includes Economic (Tier 2) and Premium (Tier 1) pricing options plus As-Built CAD schematics.",
      ],
      faqs: [
        {
          q: "Can we visit your Gesr El Suez workshop to inspect a panel before delivery?",
          a: "Yes — contractors and factory maintenance engineers are welcome to inspect wiring, Megger test results, and bench functional tests at our Gesr El Suez workshop before pickup or delivery.",
        },
        {
          q: "Do you handle urgent steam-boiler panel repairs and replacements in Gesr El Suez and El Salam?",
          a: "Yes — we build drop-in IP54 replacement control panels for burned garment factory boilers and supply complete 2–36 kW+ steam-iron units.",
        },
      ],
    },
    ar: {
      name: "جسر السويس والسلام",
      shortLabel: "جسر السويس · السلام",
      quoteLocation: "جسر السويس / مدينة السلام، القاهرة",
      metaTitle: "ورشة لوحات كهربائية في جسر السويس والسلام القاهرة — SH",
      metaDescription:
        "ورشة SH لتجميع اللوحات الكهربائية في جسر السويس لخدمة مصانع السلام وشرق القاهرة: توزيع MDB، ATS، محركات، ومكاوي وغلايات البخار.",
      headline: "ورشة تجميع اللوحات الكهربائية وغلايات البخار في جسر السويس والسلام",
      support:
        "موقع ورشتنا المباشر في جسر السويس لخدمة مصانع الملابس والورش والمقاولين في جسر السويس ومنطقة السلام الصناعية وشرق القاهرة.",
      overviewParagraphs: [
        "تعمل ورشة SH مباشرة من منطقة جسر السويس، مما يسهّل على المهندسين والمقاولين معاينة اللوحات واختبارها على البنش (FAT) أو استلام لوحات التوزيع والتحكم ولوحات غلايات البخار بسرعة لمناطق جسر السويس والسلام وعين شمس والمرج.",
        "نظراً لكثافة مصانع الملابس الجاهزة والمغاسل والورش الهندسية في جسر السويس والسلام، نوفر تجهيزاً سريعاً للوحات التوزيع MDB/SDB ولوحات المحركات بالإضافة إلى وحدات مكاوي البخار الصناعية وغلايات 2–36+ كيلووات.",
      ],
      localIndustries: [
        "مصانع الملابس الجاهزة وورش الكي والمغاسل التجارية",
        "الورش الصناعية ومصانع البلاستيك والتشغيل في منطقة السلام",
        "المباني الإدارية والتجارية وأنظمة مولدات الـ ATS",
        "المقاولون الراغبون في المعاينة والاستلام المباشر من الورشة",
      ],
      logisticsPoints: [
        "مقر الورشة في جسر السويس — سهولة المعاينة والاختبار العملي قبل الخروج.",
        "استجابة سريعة لتحديث لوحات الكهرباء التالفة في الغلايات والماكينات.",
        "مقايسة بفئتين (اقتصادي وممتاز) مع مخطط As-Built وضمان تجميع سنة.",
      ],
      faqs: [
        {
          q: "هل يمكن معاينة اللوحة واختبارها في ورشتكم بجسر السويس قبل التسليم؟",
          a: "نعم بالتأكيد، نرحب بزيارة المهندسين والمقاولين لمراجعة التقفيل والترقيم واختبار التشغيل في الورشة قبل الشحن.",
        },
        {
          q: "هل توفرون لوحات بديلة سريعة لغلايات مصانع الملابس في جسر السويس والسلام؟",
          a: "نعم، ننفذ لوحات IP54 بديلة مجمّعة وجاهزة للتركيب الفوري أو وحدات غلايات ومكاوي كاملة.",
        },
      ],
    },
  },
  {
    slug: "el-obour",
    recommendedServices: ["distribution", "steam-iron", "pfc", "plc"],
    recommendedGuides: [
      "garment-factory-steam-boiler-guide",
      "power-factor-correction-egypt",
      "tier-1-vs-tier-2-switchgear",
    ],
    en: {
      name: "El Obour Industrial City",
      shortLabel: "El Obour City",
      quoteLocation: "El Obour Industrial City",
      metaTitle: "Electrical Panels & Steam Boilers in El Obour Industrial City — SH",
      metaDescription:
        "Electrical distribution boards, PFC capacitor banks, PLC/VFD panels & garment steam boilers delivered from Gesr El Suez to El Obour Industrial City.",
      headline: "Electrical panels & boiler systems for El Obour Industrial City",
      support:
        "Fast delivery from nearby Gesr El Suez to El Obour factories — MDB/SDB boards, PFC banks, motor/VFD/PLC panels, and garment steam boilers.",
      overviewParagraphs: [
        "El Obour Industrial City sits minutes away from our Gesr El Suez workshop along the Ismailia corridor, allowing fast delivery and site support for food processing plants, garment & textile factories, packaging lines, and plastic molding facilities.",
        "Plants in El Obour Industrial Zones frequently request Power Factor Correction (PFC) capacitor banks to cut monthly utility penalties, Main Distribution Boards (MDB) for factory expansions, PLC/HMI automation cabinets, and 2–36 kW+ steam-boiler assemblies for textile finishing.",
      ],
      localIndustries: [
        "Garment & textile finishing factories (steam irons, multi-iron boilers & retrofits)",
        "Food, beverage & packaging lines (PLC/HMI, VFD & stainless/IP54 cabinets)",
        "Plastics, chemical & metal factories (MDB/SDB distribution & PFC banks)",
        "Cold storage & warehouses (ATS generator transfer & chiller/BMS panels)",
      ],
      logisticsPoints: [
        "Direct corridor access from Gesr El Suez into El Obour Industrial Zones 1 & 2 and Extension.",
        "Support for both new factory fit-outs (SLD-to-MDB) and production-line expansions.",
        "Optional site commissioning support when scoped into your quotation.",
      ],
      faqs: [
        {
          q: "How fast can SH deliver panels or steam boiler units to El Obour City?",
          a: "Because our workshop is in nearby Gesr El Suez, standard control panels and boiler assemblies deliver quickly to all El Obour industrial zones once bench testing is complete.",
        },
        {
          q: "Do you build PFC capacitor bank panels to stop utility penalties in El Obour factories?",
          a: "Yes — share your electricity bill or transformer kVA and we quote automatic or detuned harmonic PFC banks in Economic and Premium tiers.",
        },
      ],
    },
    ar: {
      name: "مدينة العبور الصناعية",
      shortLabel: "العبور",
      quoteLocation: "المنطقة الصناعية بالعبور",
      metaTitle: "لوحات كهربائية وغلايات بخار في مدينة العبور الصناعية — SH",
      metaDescription:
        "تصميم وتوريد لوحات التوزيع MDB وبنوك المكثفات PFC ولوحات PLC وVFD وغلايات مكاوي البخار لمصانع مدينة العبور الصناعية.",
      headline: "لوحات كهربائية وغلايات بخار لمصانع مدينة العبور الصناعية",
      support:
        "توريد سريع من ورشتنا القريبة بجسر السويس إلى المناطق الصناعية بالعبور — لوحات توزيع وتحكم وبنوك مكثفات ومكاوي بخار.",
      overviewParagraphs: [
        "تقع مدينة العبور الصناعية على بُعد دقائق من ورشتنا في جسر السويس، مما يتيح سرعة التسليم والدعم الفني لمصانع الملابس والنسيج والمصانع الغذائية وخطوط التعبئة ومصانع البلاستيك في المناطق الصناعية بالعبور.",
        "تشمل أبرز طلبات مصانع العبور لوحات تحسين معامل القدرة (PFC) لإلغاء غرامات فاتورة الكهرباء، ولوحات التوزيع الرئيسية MDB عند التوسعات، ولوحات الأتمتة PLC/VFD، ووحدات غلايات ومكاوي البخار (2–36+ كيلووات).",
      ],
      localIndustries: [
        "مصانع الملابس الجاهزة والنسيج (مكاوي البخار والغلايات ولوحات التسخين)",
        "مصانع الأغذية والتعبئة والتغليف (لوحات PLC وHMI وVFD)",
        "مصانع البلاستيك والمعدن (توزيع MDB/SDB وبنوك المكثفات PFC)",
        "ثلاجات التبريد والمخازن (لوحات ATS للمولدات وكنترول التبريد)",
      ],
      logisticsPoints: [
        "قرب جغرافي مباشر من جسر السويس إلى المنطقة الصناعية الأولى والثانية وامتداد العبور.",
        "تنفيذ التوسعات الكهربائية الجديدة انطلاقاً من المخطط الأحادي SLD.",
        "إمكانية دعم التشغيل الميداني بالمصنع عند الاتفاق ضمن المقايسة.",
      ],
      faqs: [
        {
          q: "هل يتوفر توريد سريع للوحات والغلايات داخل مناطق العبور الصناعية؟",
          a: "نعم، لقربنا المباشر من العبور يتم تسليم اللوحات المختبرة بسرعة لكافة المناطق الصناعية بالعبور.",
        },
        {
          q: "هل تبنون لوحات بنوك مكثفات PFC لإزالة غرامات الكهرباء لمصانع العبور؟",
          a: "نعم، ندرس فاتورة الكهرباء أو قدرة المحول ونقدم مقايسة بفئتين لبنك المكثفات المناسب.",
        },
      ],
    },
  },
  {
    slug: "10th-of-ramadan",
    recommendedServices: ["distribution", "pfc", "steam-iron", "plc", "ats"],
    recommendedGuides: [
      "power-factor-correction-egypt",
      "garment-factory-steam-boiler-guide",
      "ats-panel-sizing-guide",
    ],
    en: {
      name: "10th of Ramadan City",
      shortLabel: "10th of Ramadan",
      quoteLocation: "10th of Ramadan Industrial City",
      metaTitle: "Industrial Control & Distribution Panels 10th of Ramadan — SH",
      metaDescription:
        "Custom MDB/SDB, ATS, VFD, PLC, PFC capacitor banks & garment steam boilers built for 10th of Ramadan Industrial City factories by SH Electrical.",
      headline: "Industrial control, distribution & boiler panels for 10th of Ramadan City",
      support:
        "Serving heavy & medium factories across 10th of Ramadan industrial zones (A1–A6, B, C) via the Ismailia corridor from our Gesr El Suez shop.",
      overviewParagraphs: [
        "10th of Ramadan City is one of Egypt's largest industrial hubs, demanding continuous 24/7 uptime across textile mills, ready-made garment exporters, plastics extrusion, food plants, and engineering factories.",
        "SH Electrical & Control Systems builds heavy-duty Tier 1 (Schneider, ABB, Siemens, Omron) and cost-effective Tier 2 (LS, CHINT, Delta, Lovato) panels designed for maintainable plant operations: copper MDBs, 63A–800A+ ATS changeover panels, detuned PFC banks, PLC/VFD line cabinets, and multi-iron central steam boilers.",
      ],
      localIndustries: [
        "Export garment & textile factories (central multi-iron 12–36 kW+ steam boilers & VFD drives)",
        "Plastics, packaging & extrusion lines (PLC/HMI, temperature & motor control)",
        "Heavy manufacturing & steel/engineering plants (MDB, detuned PFC & ATS)",
        "MEP & firefighting contractors serving new 10th of Ramadan factory builds",
      ],
      logisticsPoints: [
        "Direct delivery along Cairo–Ismailia Desert Road to all 10th of Ramadan industrial zones.",
        "Every panel ships with numbered wire markers, insulated ferrules, Megger test verification, and As-Built CAD schematics.",
        "Dual-tier quotes let plant procurement teams compare Tier 1 vs Tier 2 cost before ordering.",
      ],
      faqs: [
        {
          q: "Do you deliver and support panels in 10th of Ramadan industrial zones?",
          a: "Yes — 10th of Ramadan is one of our primary service corridors along Ismailia Desert Road, with full delivery and agreed commissioning support.",
        },
        {
          q: "Can you supply Tier 1 Schneider or ABB panels for export-audited factories in 10th of Ramadan?",
          a: "Yes — we build full Tier 1 panels with genuine Schneider, ABB, Siemens, and Omron components, neat wire numbering, and complete As-Built documentation.",
        },
      ],
    },
    ar: {
      name: "العاشر من رمضان",
      shortLabel: "العاشر من رمضان",
      quoteLocation: "مدينة العاشر من رمضان الصناعية",
      metaTitle: "لوحات كهربائية وتحكم صناعي في العاشر من رمضان — SH",
      metaDescription:
        "تصميم وتجميع لوحات التوزيع MDB وATS وVFD وPLC وبنوك المكثفات PFC وغلايات البخار لمصانع العاشر من رمضان من ورشة SH.",
      headline: "لوحات التحكم الصناعي والتوزيع والغلايات لمصانع العاشر من رمضان",
      support:
        "خدمة المصانع والمناطق الصناعية بالعاشر من رمضان (A1–A6 والمناطق الثقيلة) عبر محور الإسماعيلية مع تسليم مختبر ومخططات As-Built.",
      overviewParagraphs: [
        "تُعد مدينة العاشر من رمضان من أكبر القلاع الصناعية في مصر، وتحتاج مصانعها إلى لوحات كهربائية تتحمل التشغيل المستمر في خطوط النسيج والملابس الجاهزة والبلاستيك والصناعات الهندسية والغذائية.",
        "توفر SH لمصانع العاشر خيارات الفئة الأولى الثقيلة (Schneider / ABB / Siemens / Omron) والفئة الثانية الاقتصادية (LS / CHINT / Delta / Lovato) لجميع اللوحات: لوحات التوزيع الرئيسية MDB، ولوحات التحويل التلقائي ATS للمولدات، وبنوك المكثفات PFC مع ملفات التوافقيات، ولوحات PLC وVFD، وغلايات البخار المركزية.",
      ],
      localIndustries: [
        "مصانع الملابس الجاهزة والتصدير والنسيج (غلايات 12–36+ كيلووات ولوحات VFD)",
        "مصانع البلاستيك والطباعة والتعبئة (لوحات PLC وHMI وتحكم حرارة)",
        "المصانع الهندسية والثقيلة (MDB رئيسية، بنوك مكثفات Detuned PFC، لوحات ATS)",
        "مقاولو الكهروميكانيك ومكافحة الحريق بالمصانع الجديدة في العاشر",
      ],
      logisticsPoints: [
        "خط توريد مباشر عبر طريق مصر الإسماعيلية الصحراوي لكافة مناطق العاشر الصناعية.",
        "جميع اللوحات تخرج بأسلاك مرقّمة وفيرولات معزولة وفحص عزل Megger ومخطط As-Built.",
        "تقديم عرضي سعر (اقتصادي وممتاز) لسهولة مقارنة إدارات المشتريات والصيانة.",
      ],
      faqs: [
        {
          q: "هل تصل خدمات التوريد والدعم الفني إلى المناطق الصناعية بالعاشر من رمضان؟",
          a: "نعم، العاشر من رمضان من نطاقات عملنا الأساسية مع التوصيل ودعم التشغيل المتفق عليه.",
        },
        {
          q: "هل تنفذون لوحات بمكونات Schneider أو ABB لمصانع التصدير في العاشر؟",
          a: "نعم، نوفر خط الفئة الأولى الكامل بمكونات أصلية وتوثيق هندسي كامل ومخططات تنفيذية.",
        },
      ],
    },
  },
  {
    slug: "6th-of-october",
    recommendedServices: ["bms", "fire", "distribution", "ats", "steam-iron"],
    recommendedGuides: [
      "bms-and-firefighting-panels-guide",
      "mdb-sdb-distribution-board-guide",
      "tier-1-vs-tier-2-switchgear",
    ],
    en: {
      name: "6th of October & Sheikh Zayed",
      shortLabel: "6th of October",
      quoteLocation: "6th of October City / Sheikh Zayed",
      metaTitle: "Electrical, BMS & Fire Panels in 6th of October City — SH",
      metaDescription:
        "MDB/SDB distribution boards, BMS DDC cabinets, firefighting pump panels, ATS & industrial control panels delivered to 6th of October & Sheikh Zayed.",
      headline: "Electrical, BMS, fire & industrial panels for 6th of October City",
      support:
        "Supporting 6th of October industrial zones, Abu Rawash, and West Cairo commercial/MEP projects with dual-tier workshop-built panels.",
      overviewParagraphs: [
        "West Cairo — spanning 6th of October Industrial Zones 1–6, Abu Rawash, and Sheikh Zayed commercial compounds — combines heavy industrial manufacturing with large commercial MEP, HVAC, and firefighting packages.",
        "SH builds consultant-ready BMS marshalling cabinets, RAL 3000 firefighting pump & fire-alarm interface panels, MDB/SDB distribution boards, ATS generator panels, and garment/laundry steam-boiler assemblies delivered directly to West Cairo job sites.",
      ],
      localIndustries: [
        "Commercial compounds, malls & hospitals (BMS DDC cabinets, SDB/MDB & firefighting panels)",
        "6th of October & Abu Rawash factories (MDB, PFC banks, motor & PLC control)",
        "Hotel & hospital central laundries + garment plants (steam-iron boiler control)",
        "HVAC & MEP contractors requiring labeled terminal schedules for handover",
      ],
      logisticsPoints: [
        "Scheduled delivery across Ring Road / Axis to 6th of October, Abu Rawash, and Sheikh Zayed.",
        "Pre-wired around contractor-supplied DDC or fire modules when requested.",
        "Dual-tier Economic and Premium quotations for tender comparison.",
      ],
      faqs: [
        {
          q: "Can SH build BMS and firefighting panels for commercial projects in 6th of October and Sheikh Zayed?",
          a: "Yes — we assemble BMS marshalling cabinets, fire alarm shutdown interface panels, and Jockey/Electric firefighting pump panels with full point schedules.",
        },
        {
          q: "Do you deliver panels to 6th of October Industrial Zones and Abu Rawash?",
          a: "Yes — all 6th of October industrial zones and West Cairo sites are covered with delivery and agreed commissioning support.",
        },
      ],
    },
    ar: {
      name: "6 أكتوبر والشيخ زايد",
      shortLabel: "6 أكتوبر",
      quoteLocation: "مدينة 6 أكتوبر / الشيخ زايد",
      metaTitle: "لوحات كهرباء وBMS ومكافحة حريق في 6 أكتوبر — SH",
      metaDescription:
        "تصميم وتوريد لوحات التوزيع MDB وكابينات BMS ولوحات طلمبات الحريق وATS والكنترول لمشاريع ومصانع 6 أكتوبر وأبو رواش والشيخ زايد.",
      headline: "لوحات الكهرباء وBMS والحريق والتحكم الصناعي في 6 أكتوبر والشيخ زايد",
      support:
        "نخدم المناطق الصناعية في 6 أكتوبر وأبو رواش ومشاريع المقاولات التجارية بالشيخ زايد بلوحات مجمّعة ومختبرة بفئتين.",
      overviewParagraphs: [
        "يجمع غرب القاهرة — من المناطق الصناعية بمدينة 6 أكتوبر وأبو رواش إلى المجمعات التجارية والطبية بالشيخ زايد — بين احتياجات المصانع وحزم مقاولات التكييف وإدارة المباني والـ BMS ومكافحة الحريق.",
        "نوفر لمشاريع 6 أكتوبر كابينات BMS مرقّمة النقاط، ولوحات طلمبات وربط إنذار الحريق RAL 3000، ولوحات التوزيع MDB/SDB، ولوحات المولدات ATS، ووحدات غلايات ومكاوي البخار للمغاسل والمصانع.",
      ],
      localIndustries: [
        "المجمعات التجارية والإدارية والمستشفيات بالشيخ زايد (لوحات BMS والحريق والتوزيع)",
        "مصانع المناطق الصناعية في 6 أكتوبر وأبو رواش (MDB، بنوك مكثفات، أتمتة PLC)",
        "مغاسل الفنادق والمستشفيات ومصانع الملابس (غلايات ومكاوي البخار)",
        "مقاولو التكييف والـ MEP الباحثون عن تسليم منضبط بمخططات As-Built",
      ],
      logisticsPoints: [
        "شحن وتوصيل مباشر إلى 6 أكتوبر وأبو رواش والشيخ زايد.",
        "إمكانية التجميع حول وحدات الـ DDC أو الإنذار التي يوردها المقاول.",
        "عرضان اقتصادي وممتاز لمقارنة بنود المناقصات والمقايسات.",
      ],
      faqs: [
        {
          q: "هل تنفذون لوحات BMS ومكافحة حريق لمشاريع المقاولات في 6 أكتوبر والشيخ زايد؟",
          a: "نعم، نجمع كابينات الـ BMS ولوحات ربط إنذار الحريق ولوحات طلمبات الجوكي والكهرباء بترقيم كامل وجدول نقاط.",
        },
        {
          q: "هل يشمل التوصيل المناطق الصناعية بـ 6 أكتوبر وأبو رواش؟",
          a: "نعم، نغطي كافة المناطق الصناعية في 6 أكتوبر وأبو رواش وغرب القاهرة مع دعم التشغيل المتفق عليه.",
        },
      ],
    },
  },
  {
    slug: "ismailia-desert-road",
    recommendedServices: ["vfd", "motor-panels", "ats", "plc"],
    recommendedGuides: [
      "deep-well-pump-vfd-panel-guide",
      "star-delta-vs-soft-starter-vs-vfd",
      "ats-panel-sizing-guide",
    ],
    en: {
      name: "Ismailia Desert Road & Modern Farms",
      shortLabel: "Ismailia Desert Rd",
      quoteLocation: "Ismailia Desert Road",
      metaTitle: "Deep-Well Pump, VFD & ATS Panels Ismailia Desert Road — SH",
      metaDescription:
        "Submersible deep-well pump panels (Star/Delta, Soft Starter, VFD), irrigation PLC & diesel ATS cabinets for Ismailia Desert Road farms & plants.",
      headline: "Deep-well pump, VFD, ATS & irrigation panels along Ismailia Desert Road",
      support:
        "Dust-filtered IP54 panels engineered for modern agricultural estates, submersible well contractors, and desert-road factories.",
      overviewParagraphs: [
        "Modern agricultural farms and industrial plots along the Cairo–Ismailia Desert Road rely heavily on deep-well submersible pumps, center-pivot boosters, fertigation automation, and standby diesel generators.",
        "From our nearby Gesr El Suez workshop, SH builds rugged IP54 pump and ATS panels tailored to harsh ambient heat: filtered VFD cooling fans, dry-run/low-water well protection, phase-failure/voltage relays, and clear As-Built drawings that field technicians can service on site.",
      ],
      localIndustries: [
        "Water-well drilling & submersible pump contractors (DOL, Star/Delta, Soft Starter & VFD)",
        "Modern agricultural estates (PID constant-pressure irrigation & PLC fertigation)",
        "Standby diesel generator installations (63A–800A+ ATS changeover panels)",
        "Desert-road packing houses, cold stores & agro-industrial factories",
      ],
      logisticsPoints: [
        "Direct highway access from Gesr El Suez onto Cairo–Ismailia Desert Road.",
        "High-ambient VFD thermal sizing with washable intake filters.",
        "Standardized terminal blocks so pump crews hook up submersible cables in minutes.",
      ],
      faqs: [
        {
          q: "What protection do you include for submersible deep-well pumps?",
          a: "Phase sequence & under/over-voltage protection, dry-run level probe or under-current cutoff, calibrated motor overload, and optional output chokes for long well cables.",
        },
        {
          q: "Can SH build repeatable panels for water-well contractors working along Ismailia Desert Road?",
          a: "Yes — we supply standardized Star/Delta, Soft Starter, and VFD pump panels in both Economic and Premium component tiers.",
        },
      ],
    },
    ar: {
      name: "طريق الإسماعيلية الصحراوي والمزارع",
      shortLabel: "طريق الإسماعيلية",
      quoteLocation: "طريق مصر الإسماعيلية الصحراوي",
      metaTitle: "لوحات طلمبات الآبار وVFD وATS على طريق الإسماعيلية الصحراوي — SH",
      metaDescription:
        "تصميم وتجميع لوحات الغاطس والآبار العميقة (ستار/دلتا، سوفت ستارتر، VFD) وأتمتة الري ولوحات المولدات ATS لطريق الإسماعيلية الصحراوي.",
      headline: "لوحات طلمبات الآبار وVFD وATS والري لطريق الإسماعيلية الصحراوي",
      support:
        "لوحات IP54 بفلاتر أتربة وحماية جفاف وفازات مصممة خصيصاً للمزارع الحديثة ومقاولي الآبار ومصانع طريق الإسماعيلية الصحراوي.",
      overviewParagraphs: [
        "تعتمد المزارع الحديثة والمشروعات الصناعية على طريق مصر الإسماعيلية الصحراوي على طلمبات الآبار الغاطسة، ومحطات الرفع للبيفوت والتنقيط، ومولدات الديزل الاحتياطية.",
        "من ورشتنا القريبة بجسر السويس نبني لوحات تتحمل حرارة الأجواء المفتوحة وتذبذب الشبكة: مراوح تبريد بفلاتر غبار للإنفرتر، وحماية تشغيل جاف للآبار، وريليهات حماية الجهد والفازات، مع مخططات واضحة في جيب الباب.",
      ],
      localIndustries: [
        "مقاولو حفر الآبار وموردو الطلمبات الغاطسة (ستار/دلتا، سوفت ستارتر، VFD)",
        "المزارع الحديثة ومحطات الري بالتنقيط والبيفوت (ضغط ثابت PID وأتمتة PLC)",
        "مواقع مولدات الديزل (لوحات التحويل التلقائي ATS من 63 إلى 800+ أمبير)",
        "محطات الفرز والتعبئة وثلاجات الحفظ على طريق الإسماعيلية",
      ],
      logisticsPoints: [
        "ربط مروري مباشر من ورشة جسر السويس إلى طريق الإسماعيلية الصحراوي.",
        "تهوية مكبرة وفلاتر قابلة للتنظيف لحماية الإنفرتر في غرف الطلمبات.",
        "روزيتات دخول وخروج واضحة لسرعة تركيب كابل البئر في الموقع.",
      ],
      faqs: [
        {
          q: "ما الحمايات المتوفرة في لوحة طلمبة البئر الغاطس؟",
          a: "حماية سقوط وانعكاس الفازات وارتفاع/انخفاض الجهد، وحماية الجفاف بحساس منسوب أو تيار، وأوفرلود معاير بدقة.",
        },
        {
          q: "هل تنفذون لوحات متكررة لمقاولي الآبار على طريق الإسماعيلية والصحراوي؟",
          a: "نعم، نوفر لوحات قياسية بفئتين (اقتصادي وممتاز) جاهزة للتركيب الفوري بالموقع.",
        },
      ],
    },
  },
  {
    slug: "greater-cairo",
    recommendedServices: ["distribution", "ats", "bms", "fire", "steam-iron"],
    recommendedGuides: [
      "mdb-sdb-distribution-board-guide",
      "bms-and-firefighting-panels-guide",
      "electrical-panel-quality-checklist",
    ],
    en: {
      name: "Greater Cairo, New Cairo & Badr",
      shortLabel: "Greater Cairo",
      quoteLocation: "Greater Cairo / New Cairo / Badr City",
      metaTitle: "Electrical Panel Builder Greater Cairo, New Cairo & Badr — SH",
      metaDescription:
        "Full-scope electrical panels across Greater Cairo, New Cairo & Badr City: MDB/SDB, ATS, VFD, PLC, BMS, fire panels & industrial steam boilers.",
      headline: "Full-scope electrical & control panels across Greater Cairo, New Cairo & Badr",
      support:
        "One engineering workshop standard for Cairo commercial towers, Badr Industrial City plants, hotel laundries, and MEP contractors — plus governorates by arrangement.",
      overviewParagraphs: [
        "Across Greater Cairo, New Cairo, Nasr City, Maadi, Heliopolis, and Badr Industrial City, SH Electrical & Control Systems serves commercial building operators, MEP contractors, hotel/hospital laundries, and light-to-heavy factories.",
        "Whether you need an SLD-built MDB/SDB distribution suite, silent-switching ATS panels, DDC BMS cabinets, firefighting pump controllers, or industrial steam boilers, every quote presents Economic (Tier 2) and Premium (Tier 1) options clearly.",
      ],
      localIndustries: [
        "Badr City & Katameya industrial zones (MDB, PFC, VFD & PLC automation panels)",
        "New Cairo & Heliopolis commercial buildings (SDB, ATS, BMS & firefighting)",
        "Hotels, hospitals & central laundries across Cairo (steam-iron boilers & retrofits)",
        "Other Egyptian governorates supplied by arrangement with full pre-tested handover",
      ],
      logisticsPoints: [
        "Central dispatch from Gesr El Suez across Greater Cairo ring roads and Badr City.",
        "Every cabinet includes numbered wiring, ferrules, Megger verification, and As-Built CAD drawings.",
        "Other Egyptian governorates supported by arrangement — note project city in your quote request.",
      ],
      faqs: [
        {
          q: "Do you deliver outside Greater Cairo to Delta, Alexandria, or Upper Egypt?",
          a: "Yes — other Egyptian governorates are supported by arrangement. Mention your project governorate in the quote form or on WhatsApp.",
        },
        {
          q: "Can contractors order a mix of distribution, ATS, BMS, and fire panels together?",
          a: "Yes — building your full project panel schedule in one shop keeps labeling, drawing formats, and terminal standards uniform across the site.",
        },
      ],
    },
    ar: {
      name: "القاهرة الكبرى والقاهرة الجديدة وبدر",
      shortLabel: "القاهرة الكبرى",
      quoteLocation: "القاهرة الكبرى / القاهرة الجديدة / مدينة بدر",
      metaTitle: "بناء اللوحات الكهربائية في القاهرة الكبرى والقاهرة الجديدة وبدر — SH",
      metaDescription:
        "لوحات توزيع MDB وSDB، ولوحات ATS وVFD وPLC وBMS ومكافحة الحريق ومكاوي وغلايات البخار في القاهرة الكبرى والقاهرة الجديدة وبدر.",
      headline: "تجميع اللوحات الكهربائية ولوحات التحكم في القاهرة الكبرى والقاهرة الجديدة وبدر",
      support:
        "معيار ورشة واحد لمشروعات القاهرة الكبرى والقاهرة الجديدة ومصانع مدينة بدر والقطامية — مع الشحن لباقي المحافظات بالاتفاق.",
      overviewParagraphs: [
        "نخدم في SH للأنظمة الكهربائية والتحكم مقاولي الكهروميكانيك والمباني الإدارية والمصانع والفنادق والمستشفيات في القاهرة الكبرى والقاهرة الجديدة ومصر الجديدة والمعادي ومدينة بدر الصناعية والقطامية.",
        "سواء كنت بحاجة إلى لوحات توزيع MDB/SDB حسب المخطط الأحادي، أو لوحات ATS للمولدات، أو كابينات BMS وطلمبات حريق، أو وحدات غلايات ومكاوي بخار، نجهز لك مقايسة واضحة بخيارين (اقتصادي وممتاز).",
      ],
      localIndustries: [
        "المنطقة الصناعية بمدينة بدر والقطامية (MDB، بنوك مكثفات، VFD، أتمتة PLC)",
        "المباني التجارية والإدارية في القاهرة الجديدة ومصر الجديدة (SDB، ATS، BMS، حريق)",
        "مغاسل الفنادق والمستشفيات الكبرى بالقاهرة (غلايات ومكاوي البخار)",
        "توريد للمحافظات الأخرى بالاتفاق المسبق مع اختبار كامل قبل الشحن",
      ],
      logisticsPoints: [
        "شحن مباشر من ورشتنا بجسر السويس عبر المحاور الدائرية إلى القاهرة الجديدة وبدر.",
        "ترقيم أسلاك وفيرولات معزولة وفحص ميجر ومخطط As-Built مع كل لوحة.",
        "دعم التوريد لباقي محافظات مصر بالاتفاق — اذكر المحافظة في طلب المقايسة.",
      ],
      faqs: [
        {
          q: "هل توردون لوحات خارج القاهرة الكبرى إلى الدلتا أو الإسكندرية أو الصعيد؟",
          a: "نعم، نوفر التوريد لباقي المحافظات بالاتفاق. اذكر موقع المشروع في نموذج المقايسة أو عبر واتساب.",
        },
        {
          q: "هل يمكن تجميع كامل لوحات المشروع (توزيع + ATS + BMS + حريق) في ورشة واحدة؟",
          a: "نعم، تنفيذ جميع لوحات المشروع في SH يضمن توحيد أسلوب الترقيم والمخططات وجودة التقفيل في الموقع.",
        },
      ],
    },
  },
];

export function isAreaSlug(value: string): value is AreaSlug {
  return (areaSlugs as readonly string[]).includes(value);
}

export function getArea(slug: string): AreaDef | undefined {
  return areas.find((a) => a.slug === slug);
}

export function areaCopy(area: AreaDef, locale: Locale): AreaLocaleCopy {
  return locale === "ar" ? area.ar : area.en;
}

export function areaPath(locale: Locale, slug: AreaSlug): string {
  return `/${locale}/areas/${slug}/`;
}
