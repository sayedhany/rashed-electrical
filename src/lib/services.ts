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
  "steam-iron",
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
    slug: "steam-iron",
    panelId: "steam-iron",
    image: "/products/steam-iron.jpg",
    gallery: [
      "/products/steam-iron.jpg",
      "/products/steam-iron-panel.jpg",
      "/products/steam-iron-pressing.jpg",
      "/products/steam-iron-boiler.jpg",
    ],
    en: {
      title: "Industrial steam irons & boiler units",
      headline: "Industrial steam iron & boiler control assembly for garment factories and laundries",
      support:
        "Complete electrical assembly, heating control, and steam-boiler panels built for continuous garment-line, laundry, and hotel operation.",
      body: "SH assembles industrial steam irons, boiler heating units, and their control panels with the same shop standards we apply to factory automation — thermal protection, reliable thermostats/solenoids, numbered high-temp wiring, and pre-delivery testing.",
      overviewParagraphs: [
        "Garment finishing lines and commercial laundries run pressing stations for 10 to 24 hours a day. Standard off-the-shelf boiler wiring frequently fails from undersized relays, melted PVC insulation near the heating tank, or unbuffered solenoid switching that welds contacts mid-shift.",
        "At SH Electrical & Control Systems, we engineer and assemble both complete steam-iron boiler units and standalone replacement electrical control cabinets. Every heater stage is switched via properly derated contactors or solid-state relays (SSRs), protected by dedicated MCBs and thermal overload relays, and wired using heat-resistant silicone/fiberglass conductors terminated with insulated ferrules.",
        "Whether you are setting up a new ready-made garment factory in 10th of Ramadan, El Obour, or 6th of October, upgrading a hospital central laundry, or retrofitting burned electrical panels on existing Italian, Turkish, or Chinese steam boilers, we deliver a bench-tested assembly with a clear As-Built wiring schematic inside the door."
      ],
      bullets: [
        "Industrial steam irons & boiler unit assembly for continuous 24/7 duty",
        "Heater stage, PID/thermostat, pressure-switch, and brass solenoid valve wiring",
        "Dry-fire / low-water level cutoff interlock to protect immersion heaters",
        "Thermal & overload protection sized accurately to heater kW (1-phase & 3-phase)",
        "Heat-resistant numbered wiring, insulated ferrules, and clear service schematic",
        "Pre-delivery bench test (megger insulation + steam/pressure cut-off) and 1-year warranty",
      ],
      applications: [
        "Ready-made garment & textile manufacturing pressing lines",
        "Final QC, finishing, and packaging steam stations",
        "Commercial, hotel & hospital central industrial laundries",
        "Dry-cleaning shops and uniform maintenance workshops",
        "Electrical control retrofit & rewiring for existing steam boilers",
      ],
      technicalSpecs: [
        { label: "Supply Voltage", value: "220V 1-Phase (2–3.5 kW) / 380V 3-Phase (4.5–36 kW+)" },
        { label: "Heater Capacity Range", value: "2 kW, 3.5 kW, 4.5 kW, 6 kW, 9 kW, 12 kW, 18 kW, 24 kW, 36 kW" },
        { label: "Operating Steam Pressure", value: "3.0 – 5.5 bar (adjustable mechanical + safety relief)" },
        { label: "Temperature & Steam Control", value: "Digital PID / capillary thermostat, pressure switch, brass solenoid valve" },
        { label: "Water Level Protection", value: "Conductive probe / float low-water cutoff relay + pump auto-fill" },
        { label: "Switchgear & Protection", value: "MCB / MCCB, AC-3 contactors, thermal overload, optional RCD / phase failure" },
        { label: "Component Tiers", value: "Tier 1 (Schneider / ABB / Omron) or Tier 2 (LS / CHINT / Delta / Lovato)" },
        { label: "Wiring & Terminations", value: "Heat-resistant silicone conductors, numbered wire markers, insulated ferrules" },
        { label: "Enclosure & Handover", value: "Powder-coated steel IP54 cabinet, As-Built schematic, 1-year warranty" },
      ],
      configurations: [
        {
          title: "Single-Iron Bench Boiler Unit",
          capacity: "2 – 3.5 kW · 220V",
          description: "Compact workshop-assembled boiler and industrial steam iron for single pressing tables, sample rooms, and tailoring ateliers. Includes thermostat, pressure gauge, safety valve, and protected control box.",
        },
        {
          title: "Dual-Iron Garment Line Unit",
          capacity: "4.5 – 9 kW · 380V",
          description: "Two-iron manifold with independent brass solenoid valves, automatic feedwater pump control, low-water cutoff, and heavy-duty contactor panel for continuous garment factory lines.",
        },
        {
          title: "Central Multi-Iron & Laundry Boiler",
          capacity: "12 – 36 kW+ · 380V",
          description: "Multi-stage heater bank control (stepped staging to reduce peak current draw), full 3-phase protection, phase-sequence relay, and floor-standing IP54 control cabinet for 4 to 12+ irons or presses.",
        },
        {
          title: "Boiler Control Panel Retrofit",
          capacity: "Custom kW · Drop-in Panel",
          description: "Replacement pre-wired electrical control cabinet for existing boilers with burned relays or messy wiring — delivered ready to bolt on with labeled terminal blocks for fast site reconnection.",
        },
      ],
      safetyStandards: [
        "Dual-stage over-pressure and over-temperature cutoff prevents boiler dry-boil and element burnout.",
        "Dedicated low-water level interlock cuts heater power immediately and triggers an alarm lamp if feedwater drops.",
        "High-temperature silicone/fiberglass internal wiring near boiler manifolds prevents insulation cracking.",
        "Every control box includes a main door-interlocked or rotary isolator and emergency stop button for operator safety.",
        "100% bench-tested before dispatch: insulation resistance (Megger), heater current balance, and solenoid actuation.",
      ],
      faqs: [
        {
          q: "Can we order only the electrical control panel for an existing boiler?",
          a: "Yes. Many garment factories come to us when an existing boiler's wiring or contactors burn out. Send us the heater kW, voltage (220V or 380V), and pump/solenoid count, and we build a drop-in IP54 control panel with labeled terminals and an As-Built diagram.",
        },
        {
          q: "What is the difference between Tier 1 and Tier 2 components for boiler panels?",
          a: "Tier 1 uses Schneider Electric, ABB, Siemens, or Omron switchgear and controllers for maximum mechanical life under 24/7 factory shifts. Tier 2 uses genuine LS Electric, CHINT, Delta, and Lovato components for a cost-effective industrial build — both wired to the exact same SH shop standard.",
        },
        {
          q: "How do you prevent heating elements from burning out when water runs low?",
          a: "Every multi-iron and automatic-fill boiler panel includes a conductive water-level relay (or float interlock) wired in series with the heater contactor coil, plus automatic feedwater pump control and a low-water indicator.",
        },
        {
          q: "Do you support both 220V single-phase and 380V three-phase factories?",
          a: "Yes. Small 2–3.5 kW single-iron units run on 220V 1-phase, while 4.5 kW and above are balanced across 380V 3-phase with stepped heater staging to avoid tripping factory main breakers.",
        },
        {
          q: "What is the typical delivery time and coverage?",
          a: "Standard single/dual-iron assemblies and retrofit control panels ship in 2–4 working days from our Gesr El Suez workshop, with delivery and support across Greater Cairo, El Obour, 10th of Ramadan, and 6th of October.",
        },
      ],
      metaTitle: "Industrial Steam Irons & Boiler Control Builder Egypt — SH",
      metaDescription:
        "Custom assembly of industrial steam irons, 2–36 kW+ steam boilers & IP54 heating control panels for garment factories & laundries in Greater Cairo.",
      ctaPrefill:
        "Hello — I need a quote for industrial steam irons / boiler control units (quantity + heater kW).",
    },
    ar: {
      title: "مكاوي البخار الصناعية والغلايات",
      headline: "تجميع مكاوي البخار الصناعية ووحدات التحكم للغلايات لمصانع الملابس والمغاسل",
      support:
        "تجميع كهربائي كامل ووحدات تحكم السخانات وغلايات البخار مصممة للتشغيل المستمر في مصانع الملابس والمغاسل والفنادق.",
      body: "تجمع SH مكاوي البخار الصناعية ووحدات الغلايات ولوحات التحكم الخاصة بها بنفس معايير الورشة الهندسية: حماية حرارية، ثيرموستات وصمامات بخار موثوقة، أسلاك مرقّمة مقاومة للحرارة، واختبار كامل قبل التسليم.",
      overviewParagraphs: [
        "تعمل خطوط الكي والتشطيب في مصانع الملابس الجاهزة والمغاسل المركزية لفترات تتراوح بين 10 و24 ساعة يومياً. الأعطال الشائعة في الغلايات التقليدية تنتج غالباً عن ريليهات ضعيفة، أو أسلاك PVC عادية تنصهر بجوار جسم الغلاية الساخن، أو غياب حماية انخفاض منسوب المياه مما يؤدي لاحتراق السخانات.",
        "في SH للأنظمة الكهربائية والتحكم، نُصمّم ونُجمّع وحدات مكاوي البخار والغلايات الكاملة وكذلك لوحات التحكم البديلة للغلايات القائمة. يتم تشغيل كل مرحلة تسخين عبر كونتاكتور محسوب بقدرة مناسبة أو Solid-State Relay، مع قواطع MCB وأوفرلود حراري، وأسلاك سيليكون/فيبرجلاس مقاومة للحرارة ومنتهية بفيرولات معزولة وترقيم كامل.",
        "سواء كنت تؤسس خط كي جديد في مصنع ملابس بالعاشر من رمضان أو العبور أو 6 أكتوبر، أو تُحدّث مغسلة مستشفى أو فندق، أو تحتاج إعادة تأهيل وتغيير لوحة الكهرباء لغلاية قائمة (إيطالي أو تركي أو صيني)، نسلمك وحدة مختبرة في الورشة ومزودة بمخطط As-Built داخل الباب لسهولة الصيانة."
      ],
      bullets: [
        "تجميع مكاوي بخار صناعية ووحدات غلايات للتشغيل الشاق المستمر",
        "توصيل مراحل السخانات والثيرموستات/PID ومفاتيح الضغط وصمامات السولينويد النحاس",
        "حماية انخفاض منسوب المياه (Dry-fire interlock) لمنع احتراق السخانات",
        "حماية حرارية وقواطع محسوبة بدقة حسب قدرة السخان (220 فولت و380 فولت)",
        "أسلاك مرقّمة مقاومة للحرارة وفيرولات معزولة ومخطط صيانة واضح",
        "اختبار تشغيل في الورشة قبل التسليم (ميجر عزل + اختبار ضغط وفصل حراري) وضمان سنة",
      ],
      applications: [
        "مصانع الملابس الجاهزة وخطوط الكي والتشطيب",
        "محطات الفحص النهائي والتجهيز والتعبئة",
        "المغاسل الصناعية والمركزية والمستشفيات",
        "أقسام الكي والتجهيز بالفنادق الكبرى ومغاسل الدراي كلين",
        "تحديث وإعادة تجميع لوحات الكهرباء للغلايات القائمة",
      ],
      technicalSpecs: [
        { label: "جهد التشغيل", value: "220 فولت 1 فاز (2–3.5 كيلووات) / 380 فولت 3 فاز (4.5–36+ كيلووات)" },
        { label: "قدرات السخانات المتاحة", value: "2، 3.5، 4.5، 6، 9، 12، 18، 24، 36 كيلووات" },
        { label: "ضغط البخار التشغيلي", value: "3.0 – 5.5 بار (مفتاح ضغط قابل للضبط + صمام أمان ميكانيكي)" },
        { label: "التحكم في الحرارة والبخار", value: "متحكم حرارة رقمي PID أو ثيرموستات، مفتاح ضغط، صمام سولينويد نحاس" },
        { label: "حماية منسوب المياه", value: "حساس/عوامة منسوب مياه لفصل السخان تلقائياً + تحكم طلمبة التغذية" },
        { label: "الحماية والقواطع", value: "قواطع MCB / MCCB، كونتاكتورات AC-3، أوفرلود حراري، خيار RCD/تتابع فاز" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Omron) أو فئة 2 (LS / CHINT / Delta / Lovato)" },
        { label: "الأسلاك والنهايات", value: "أسلاك سيليكون مقاومة للحرارة، ترقيم كامل، فيرولات معزولة" },
        { label: "العلبة والتسليم", value: "لوحة صاج مدهونة إلكتروستاتيك IP54، مخطط As-Built، ضمان تجميع سنة" },
      ],
      configurations: [
        {
          title: "وحدة غلاية بمكواة واحدة (طاولة)",
          capacity: "2 – 3.5 كيلووات · 220 فولت",
          description: "وحدة مدمجة لمكواة بخار صناعية واحدة مناسبة لورش العينات والاتيليهات ومحطات الكي الفردية، مزودة بثيرموستات ومانومتر ضغط وصمام أمان ولوحة حماية.",
        },
        {
          title: "وحدة غلاية بمكواتين لخطوط الملابس",
          capacity: "4.5 – 9 كيلووات · 380 فولت",
          description: "مخرج بخار مزدوج بصمامي سولينويد منفصلين، تحكم أوتوماتيكي لطلمبة المياه، حماية انخفاض المنسوب، ولوحة كونتاكتورات للتشغيل المستمر في مصانع الملابس.",
        },
        {
          title: "غلاية مركزية متعددة المكاوي والمكابس",
          capacity: "12 – 36+ كيلووات · 380 فولت",
          description: "تحكم متعدد المراحل للسخانات لتقليل تيار البدء، حماية 3 فاز كاملة مع جهاز تتابع فاز، ولوحة IP54 أرضية لتغذية من 4 إلى 12+ مكواة أو مكبس بخار.",
        },
        {
          title: "تحديث لوحة كهرباء لغلاية قائمة",
          capacity: "حسب القدرة · لوحة بديلة جاهزة",
          description: "لوحة تحكم جديدة مجمّعة ومختبرة بديلة للوحات الغلايات التالفة أو المحترقة — تصل جاهزة للتركيب مع روزتات مرقّمة لسرعة التوصيل بالموقع.",
        },
      ],
      safetyStandards: [
        "حماية مزدوجة ضد زيادة الضغط وارتفاع الحرارة لمنع جفاف الغلاية أو تلف السخانات.",
        "إنترلوك منسوب المياه يفصل تغذية السخانات فوراً ويضيء لمبة إنذار عند نقص المياه.",
        "استخدام أسلاك سيليكون/فيبرجلاس مقاومة للحرارة العالية بجوار مخارج البخار لمنع تشقق العزل.",
        "مفتاح فصل رئيسي وإيقاف طوارئ (Emergency Stop) لسلامة فني الكي والتشغيل.",
        "اختبار شامل بالورشة قبل الشحن: قياس مقاومة العزل (Megger)، اتزان أمبير السخانات، واختبار السولينويد.",
      ],
      faqs: [
        {
          q: "هل يمكن طلب لوحة الكهرباء والتحكم فقط لغلاية موجودة بالفعل؟",
          a: "نعم بالتأكيد. كثير من مصانع الملابس تطلب لوحة تحكم جديدة عند تلف ضفيرة أو كونتاكتورات الغلاية القديمة. أرسل لنا قدرة السخانات والجهد (220 أو 380 فولت) وعدد الطلمبات والصمامات لنجهز لك لوحة IP54 جاهزة للتركيب مع مخطط توصيل.",
        },
        {
          q: "ما الفرق بين الفئة الاقتصادية والفئة الممتازة في لوحات الغلايات؟",
          a: "الفئة الممتازة تستخدم مكونات Schneider أو ABB أو Siemens أو Omron لأطول عمر تشغيلي في الورديات المستمرة 24 ساعة. الفئة الاقتصادية تستخدم مكونات أصلية من LS أو CHINT أو Delta وLovato — وكلاهما يتم تجميعه بنفس معيار الورشة والأسلاك المرقّمة.",
        },
        {
          q: "كيف تحمي اللوحة السخانات من الاحتراق عند انقطاع المياه؟",
          a: "نُزوّد لوحات الغلايات بحساس منسوب مياه (Conductive probe أو عوامة) متصل على التوالي مع بوبينة كونتاكتور السخان، بحيث يفصل السخان تلقائياً قبل انكشافه مع تشغيل طلمبة التغذية.",
        },
        {
          q: "هل تتوفر وحدات 220 فولت 1 فاز ووحدات 380 فولت 3 فاز؟",
          a: "نعم، الوحدات الصغيرة (2 إلى 3.5 كيلووات) تعمل على 220 فولت 1 فاز، بينما قدرات 4.5 كيلووات فأعلى يتم توزيعها على 380 فولت 3 فاز مع تقسيم مراحل التسخين لعدم تحميل القاطع الرئيسي للمصنع.",
        },
        {
          q: "ما مدة التنفيذ ونطاق التغطية والتوصيل؟",
          a: "الوحدات القياسية ولوحات التحكم البديلة يتم تجهيزها واختبارها خلال 2 إلى 4 أيام عمل في ورشتنا بجسر السويس، مع التوصيل والدعم لمصانع القاهرة الكبرى والعبور والعاشر من رمضان و6 أكتوبر.",
        },
      ],
      metaTitle: "تصنيع وتجميع مكاوي البخار الصناعية وغلايات الملابس في مصر — SH",
      metaDescription:
        "تجميع مكاوي البخار الصناعية وغلايات 2–36+ كيلووات ولوحات التحكم المقاومة للحرارة لمصانع الملابس والمغاسل والفنادق في مصر.",
      ctaPrefill:
        "مرحبًا — أحتاج مقايسة لمكاوي البخار الصناعية / وحدات الغلايات (العدد + القدرة).",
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
