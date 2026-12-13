import type { Locale } from "./i18n";

export type ServiceRichBundle = {
  overviewParagraphs: readonly string[];
  technicalSpecs: readonly { label: string; value: string }[];
  configurations: readonly {
    title: string;
    capacity: string;
    description: string;
  }[];
  safetyStandards: readonly string[];
  faqs: readonly { q: string; a: string }[];
};

type LocalizedRichBundle = Record<Locale, ServiceRichBundle>;

/**
 * Rich engineering specs, configurations, workshop safety standards, and FAQs
 * for the 8 electrical/control panel solutions (steam-iron is defined inline in services.ts).
 */
export const serviceRichData: Record<string, LocalizedRichBundle> = {
  distribution: {
    en: {
      overviewParagraphs: [
        "Reliable power distribution starts with properly rated copper busbars, clean feeder separation, and accurate circuit schedules. We build Main Distribution Boards (MDB), Sub-Distribution Boards (SDB), and final Lighting/Power DBs to match your Single-Line Diagram (SLD) and fault-level requirements.",
        "Every distribution board ships with phase-sleeved copper buswork, torque-checked lugs, numbered feeder labels, and a printed As-Built schematic inside the door pocket so site electricians can commission and expand circuits safely.",
      ],
      technicalSpecs: [
        { label: "Rated Voltage", value: "230/400V AC, 50 Hz (3-Phase + N + PE)" },
        { label: "Main Incoming Range", value: "63 A to 1600 A+ (MCCB / ACB)" },
        { label: "Busbar System", value: "Electrolytic copper busbars with phase sleeves (L1/L2/L3/N/PE)" },
        { label: "Metering & Indication", value: "Digital multifunction analyzer, CT metering, phase pilot lamps" },
        { label: "Component Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT / Lovato)" },
        { label: "Enclosure Rating", value: "Powder-coated steel IP42 / IP54 / IP55 (wall or floor-standing)" },
      ],
      configurations: [
        {
          title: "Main Distribution Board (MDB)",
          capacity: "250 A – 1600 A+ · Floor-Standing",
          description: "Incoming ACB or MCCB with copper busbars, digital power analyzer, surge protection, and labeled outgoing MCCB feeders.",
        },
        {
          title: "Sub-Distribution Board (SDB / DB)",
          capacity: "63 A – 250 A · Wall-Mounted",
          description: "4-pole main isolator/MCCB feeding organized DIN-rail MCB and RCCB/RCBO circuits for factory floors, workshops, and commercial buildings.",
        },
      ],
      safetyStandards: [
        "Torque-verified busbar and breaker terminations with insulated phase barriers.",
        "Dedicated neutral and earth brass bars with clear circuit identification schedules.",
        "Megger insulation resistance and phase continuity checks before dispatch.",
      ],
      faqs: [
        {
          q: "Can you build directly from our Single-Line Diagram (SLD)?",
          a: "Yes. Send your SLD or feeder load schedule on WhatsApp or via the quote form, and we return both Economic (Tier 2) and Premium (Tier 1) quotations.",
        },
        {
          q: "Do you supply both wall-mounted DBs and floor-standing MDBs?",
          a: "Yes — from compact 63A lighting/power DBs up to multi-bay floor-standing MDBs with copper busbars and metering.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "يبدأ التوزيع الكهربائي الموثوق من بارات نحاس محسوبة بدقة، وفصل منظم للمغذيات، وجدول دوائر واضح. نبني لوحات التوزيع الرئيسية (MDB) والفرعية (SDB) ولوحات الإضاءة والقوى (DB) مطابقة للمخطط الأحادي (SLD) وتيار القصر المطلوب.",
        "تخرج كل لوحة توزيع ببارات نحاس معزولة بألوان الفازات، وعراوي مشدودة بالعزم المناسب، وترقيم كامل للمغذيات، ومخطط As-Built داخل جيب الباب لسهولة التشغيل والتوسعات المستقبلية.",
      ],
      technicalSpecs: [
        { label: "الجهد المقنن", value: "230/400 فولت تيار متردد، 50 هرتز (3 فاز + N + PE)" },
        { label: "نطاق القاطع الرئيسي", value: "من 63 أمبير حتى 1600+ أمبير (MCCB / ACB)" },
        { label: "نظام البارات", value: "بارات نحاس إلكتروليتي بترميز ألوان الفازات والأرضي" },
        { label: "القياس والبيان", value: "عدّاد رقمي متعدد الوظائف، محولات تيار CT، لمبات بيان فازات" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT / Lovato)" },
        { label: "درجة الحماية", value: "صاج مدهون إلكتروستاتيك IP42 / IP54 / IP55 (حائطي أو أرضي)" },
      ],
      configurations: [
        {
          title: "لوحة توزيع رئيسية (MDB)",
          capacity: "250 – 1600+ أمبير · أرضية",
          description: "قاطع رئيسي ACB أو MCCB مع بارات نحاس، محلل طاقة رقمي، حماية جهد زائد، ومغذيات MCCB مرقّمة.",
        },
        {
          title: "لوحة توزيع فرعية (SDB / DB)",
          capacity: "63 – 250 أمبير · حائطية",
          description: "قاطع رئيسي رباعي مع صفوف قواطع MCB وRCCB منظمة لدوائر الإضاءة والقوى بالمصانع والمباني التجارية.",
        },
      ],
      safetyStandards: [
        "ربط محكم لبارات النحاس والقواطع مع فواصل عزل بين الفازات.",
        "بارات نحاس مستقلة للنيوترال والأرضي مع جدول تعريف واضح لكل دائرة.",
        "فحص عزل (Megger) واستمرارية الفازات قبل التسليم مع ضمان تجميع لسنة.",
      ],
      faqs: [
        {
          q: "هل تنفذون اللوحة مباشرة من المخطط الأحادي (SLD)؟",
          a: "نعم. أرسل المخطط الأحادي أو جدول الأحمال عبر واتساب أو نموذج المقايسة، ونرد بعرضي سعر (اقتصادي وممتاز).",
        },
        {
          q: "هل توفرون لوحات حائطية وأرضية معاً؟",
          a: "نعم، نُجمّع من اللوحات الفرعية 63 أمبير حتى اللوحات الرئيسية الأرضية متعددة الخلايا.",
        },
      ],
    },
  },
  ats: {
    en: {
      overviewParagraphs: [
        "Automatic Transfer Switch (ATS) panels protect factories, farms, and commercial buildings during grid outages by transferring loads cleanly between utility mains and standby diesel generators — with zero back-feed risk.",
        "Every SH ATS panel incorporates both mechanical and electrical interlocks, phase-failure/sequence relays, configurable warm-up and cool-down timers, and a digital ATS controller with clear Auto/Manual/Test modes.",
      ],
      technicalSpecs: [
        { label: "Transfer Ratings", value: "63 A, 100 A, 160 A, 250 A, 400 A, 630 A, 800 A+" },
        { label: "Switching Topology", value: "4-Pole motorized changeover switch or interlocked AC-3 contactors" },
        { label: "Protection Relays", value: "Under/over-voltage, phase failure, phase sequence, battery charger" },
        { label: "Interlocking", value: "Dual mechanical + electrical interlocks (zero cross-feed)" },
        { label: "Component Tiers", value: "Tier 1 (Schneider / ABB / Lovato) or Tier 2 (LS / CHINT / Tense)" },
        { label: "Enclosure & Handover", value: "IP54 steel enclosure, As-Built schematic, full transfer simulation test" },
      ],
      configurations: [
        {
          title: "Contactor-Based ATS Panel",
          capacity: "63 A – 250 A · Compact",
          description: "Mechanically and electrically interlocked 4-pole contactors with phase-failure relay and generator start signal for commercial sites and farms.",
        },
        {
          title: "Motorized Changeover ATS Panel",
          capacity: "250 A – 800 A+ · Heavy Duty",
          description: "Motorized 4-pole transfer switch with copper busbars, digital ATS controller, battery charger, and full metering for factories and generator dealers.",
        },
      ],
      safetyStandards: [
        "Mandatory dual mechanical and electrical interlocking prevents simultaneous mains/generator closure.",
        "Adjustable transfer delay protects compressors, chillers, and motors from out-of-phase re-energization.",
        "Full bench simulation of grid failure, generator start, transfer, and grid return before dispatch.",
      ],
      faqs: [
        {
          q: "Can you supply ATS panels in bulk for diesel generator dealers?",
          a: "Yes. We build repeatable ATS packages sized to generator kVA with dual-tier options and fast workshop turnaround.",
        },
        {
          q: "Does the ATS include a generator battery charger and start signal?",
          a: "Yes — automatic remote-start dry contacts and a 12V/24V float battery charger can be included per your generator controller.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تحمي لوحات التحويل التلقائي (ATS) المصانع والمزارع والمباني التجارية عند انقطاع الكهرباء عبر نقل الأحمال بأمان بين الشبكة والمولد الاحتياطي دون أي احتمال للتداخل بين المصدرين.",
        "تُجهّز كل لوحة ATS في SH بإنترلوك ميكانيكي وكهربائي مزدوج، وحماية ضد سقوط أو انعكاس الفازات، ومؤقتات تسخين وتبريد للمولد، ومتحكم ATS رقمي بأوضاع تشغيل أوتوماتيك ويدوي واختبار.",
      ],
      technicalSpecs: [
        { label: "القدرات المتاحة", value: "63، 100، 160، 250، 400، 630، 800+ أمبير" },
        { label: "آلية التبديل", value: "مفتاح تحويل موتوريزد رباعي أو كونتاكتورات AC-3 بإنترلوك" },
        { label: "حمايات الجهد والفاز", value: "حماية ارتفاع/انخفاض الجهد، سقوط وتتابع الفازات، شاحن بطارية" },
        { label: "الإنترلوك", value: "إنترلوك ميكانيكي + كهربائي مزدوج لمنع التداخل تماماً" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Lovato) أو فئة 2 (LS / CHINT / Tense)" },
        { label: "الاختبار والتسليم", value: "لوحة صاج IP54، مخطط As-Built، ومحاكاة تحويل كاملة قبل التسليم" },
      ],
      configurations: [
        {
          title: "لوحة ATS بالكونتاكتورات",
          capacity: "63 – 250 أمبير · مدمجة",
          description: "كونتاكتورات رباعية بإنترلوك ميكانيكي وكهربائي مع جهاز حماية فاز وإشارة تشغيل المولد للمزارع والمواقع التجارية.",
        },
        {
          title: "لوحة ATS بمفتاح موتوريزد",
          capacity: "250 – 800+ أمبير · شاق",
          description: "مفتاح تحويل موتوريزد رباعي مع بارات نحاس، متحكم ATS رقمي، شاحن بطارية، وقياسات كاملة للمصانع ووكلاء المولدات.",
        },
      ],
      safetyStandards: [
        "إنترلوك ميكانيكي وكهربائي إلزامي يمنع تلاقي الشبكة مع المولد تحت أي ظرف.",
        "زمن تأخير قابل للضبط لحماية الضواغط والمحركات عند عودة التيار.",
        "محاكاة كاملة في الورشة لانقطاع الشبكة وتشغيل المولد وعودة التيار قبل الشحن.",
      ],
      faqs: [
        {
          q: "هل توفرون لوحات ATS بشكل متكرر لوكلاء المولدات؟",
          a: "نعم، نُجهّز لوحات ATS قياسية حسب قدرة المولد (kVA) بفئتين وبمدة تسليم سريعة.",
        },
        {
          q: "هل تشمل اللوحة شاحن بطارية وإشارة تشغيل تلقائي للمولد؟",
          a: "نعم، يمكن تضمين شاحن بطارية 12/24 فولت ونقاط تلامس التشغيل التلقائي حسب نوع لوحة المولد.",
        },
      ],
    },
  },
  vfd: {
    en: {
      overviewParagraphs: [
        "Variable Frequency Drive (VFD) panels eliminate high starting currents, reduce mechanical shock on deep-well pumps and conveyors, and cut energy waste on variable-torque fan and booster applications.",
        "SH engineers each VFD cabinet with proper thermal airflow sizing (filtered louvers and exhaust fans), dedicated input protection, optional bypass contactors, and clean separation between power cables and analog 4–20 mA / 0–10 V sensor wiring.",
      ],
      technicalSpecs: [
        { label: "Motor Power Range", value: "2.2 kW to 160 kW+ (3 HP to 200 HP+)" },
        { label: "Drive Brands", value: "Tier 1 (ABB / Schneider / Siemens) or Tier 2 (Delta / LS / CHINT)" },
        { label: "Control Modes", value: "Constant pressure PID (transducer), keypad, external 0–10V / 4–20mA, Modbus" },
        { label: "Cooling & Enclosure", value: "Forced fan + filter louvers sized to drive heat dissipation, IP54" },
        { label: "Protection & Options", value: "Input MCCB, dry-run protection, line/output choke, DOL bypass option" },
      ],
      configurations: [
        {
          title: "Deep-Well & Booster Pump VFD Panel",
          capacity: "7.5 – 110 kW · PID Constant Pressure",
          description: "Pre-wired for pressure transducer feedback, dry-run/float interlocks, and smooth ramp-up/down to prevent water hammer.",
        },
        {
          title: "Process & HVAC Fan VFD Panel",
          capacity: "2.2 – 75 kW · Speed & BMS Interface",
          description: "Door-mounted potentiometer/selector, Run/Trip status signals for BMS/PLC integration, and clean EMC shielding.",
        },
      ],
      safetyStandards: [
        "Strict physical separation between shielded motor output leads and low-voltage control/sensor wiring.",
        "Thermal airflow calculation with filtered intake and thermostat-controlled exhaust fan.",
        "Pre-parameterized drive setup and bench run test before delivery.",
      ],
      faqs: [
        {
          q: "Can you pre-program the VFD for constant-pressure pump operation?",
          a: "Yes. Share your pump kW/ampere rating and pressure transducer range (e.g. 0–10 bar, 4–20 mA) and we configure and test the PID loop before dispatch.",
        },
        {
          q: "Do you offer a manual bypass option inside the VFD panel?",
          a: "Yes — we can include a DOL or Star/Delta emergency bypass circuit so critical pumps keep running during drive maintenance.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تُلغي لوحات محول التردد (VFD / الإنفرتر) تيارات البدء العالية، وتحمي طلمبات الآبار والسيور من الصدمات الميكانيكية، وتوفر الطاقة في تطبيقات المراوح وطلمبات رفع الضغط.",
        "تصمم SH كل كابينة VFD بتهوية محسوبة (مراوح طرد وفلاتر)، وقواطع دخول مناسبة، وخيار Bypass عند الطلب، مع فصل كامل بين كابلات القوى وأسلاك الإشارات التماثلية 4–20mA لمنع التداخل.",
      ],
      technicalSpecs: [
        { label: "نطاق قدرة المحرك", value: "من 2.2 كيلووات حتى 160+ كيلووات (3 إلى 200+ حصان)" },
        { label: "ماركات الإنفرتر", value: "فئة 1 (ABB / Schneider / Siemens) أو فئة 2 (Delta / LS / CHINT)" },
        { label: "أنماط التحكم", value: "ثبات ضغط PID بحساس ضغط، لوحة أمامية، إشارة 0–10V / 4–20mA، أو Modbus" },
        { label: "التبريد والعلبة", value: "مروحة تهوية بفلتر محسوبة لتشتيت حرارة الدرايف، علبة IP54" },
        { label: "الحمايات والخيارات", value: "قاطع دخول MCCB، حماية جفاف البئر، ملف خنق اختياري، وخيار Bypass" },
      ],
      configurations: [
        {
          title: "لوحة VFD لآبار المياه وطلمبات الرفع",
          capacity: "7.5 – 110 كيلووات · ثبات ضغط PID",
          description: "مجهزة لحساس الضغط وحماية الجفاف والعوامات مع بدء وإيقاف ناعم لمنع المطرقة المائية.",
        },
        {
          title: "لوحة VFD للعمليات الصناعية والتكييف",
          capacity: "2.2 – 75 كيلووات · تحكم سرعة وBMS",
          description: "مقاومة متغيرة ومفاتيح اختيار على الباب مع إشارات تشغيل وأعطال جاهزة للربط مع BMS أو PLC.",
        },
      ],
      safetyStandards: [
        "فصل تام بين كابلات خرج المحرك وأسلاك الكنترول والحساسات لمنع التشويش.",
        "تبريد مدروس بفلتر دخول ومروحة طرد بتحكم حراري لإطالة عمر الإنفرتر.",
        "برمجة أولية للبارامترات واختبار تشغيل في الورشة قبل الشحن.",
      ],
      faqs: [
        {
          q: "هل تقومون ببرمجة الإنفرتر لثبات الضغط قبل التسليم؟",
          a: "نعم، أرسل بيانات المحرك ومدى حساس الضغط وسنضبط حلقة الـ PID ونختبرها في الورشة.",
        },
        {
          q: "هل يمكن إضافة دائرة Bypass للطوارئ داخل لوحة الإنفرتر؟",
          a: "نعم، يمكن تجهيز دائرة تحويل يدوي (DOL أو ستار/دلتا) لضمان استمرار تشغيل الطلمبة أثناء الصيانة.",
        },
      ],
    },
  },
  "motor-panels": {
    en: {
      overviewParagraphs: [
        "From single DOL starters to multi-pump Star/Delta and electronic Soft Starter panels, SH builds motor control cabinets that withstand continuous industrial and agricultural pumping duty.",
        "Every starter is sized to real motor full-load current (FLA) with coordinated short-circuit protection, thermal overload relays, phase-failure protection, and clearly labeled Start/Stop/Auto-Manual controls.",
      ],
      technicalSpecs: [
        { label: "Starter Types", value: "DOL (up to 15 kW), Star/Delta (11–75 kW), Soft Starter (15–160 kW+)" },
        { label: "Protection", value: "MCCB / MPCB, AC-3 contactors, thermal overload, phase-failure relay" },
        { label: "Control Options", value: "Local/Remote selector, float/pressure switches, duty/standby alternation" },
        { label: "Component Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT / Lovato)" },
        { label: "Enclosure", value: "Powder-coated steel IP54 / IP55 with door-mounted ammeter & indicators" },
      ],
      configurations: [
        {
          title: "DOL & Star/Delta Starter Panels",
          capacity: "5.5 – 75 kW · Single or Multi-Motor",
          description: "Classic electromechanical reliability with mechanically interlocked Star/Delta contactors, precision timer, and thermal overload.",
        },
        {
          title: "Electronic Soft Starter Panels",
          capacity: "15 – 160 kW+ · Reduced Inrush",
          description: "Smooth voltage-ramp acceleration and deceleration with internal or external bypass contactor for deep wells, crushers, and conveyors.",
        },
      ],
      safetyStandards: [
        "Accurate overload setting and conductor sizing matched to motor kW/HP and cable run.",
        "Numbered control wiring with insulated ferrules and door-pocket As-Built schematic.",
        "Full control-sequence and interlock bench test before handover.",
      ],
      faqs: [
        {
          q: "When should I choose Star/Delta vs Soft Starter?",
          a: "Star/Delta is cost-effective for 6-lead motors up to ~45 kW with moderate inertia; Soft Starters give smoother mechanical torque ramping and lower water hammer on pumps and heavy conveyors.",
        },
        {
          q: "Can you build a 2-pump duty/standby alternation panel?",
          a: "Yes — we regularly build twin-pump booster and drainage panels with automatic alternation and fault changeover.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "من لوحات التشغيل المباشر (DOL) إلى لوحات ستار/دلتا والسوفت ستارتر الإلكتروني، نبني لوحات تحكم محركات ومضخات تتحمل التشغيل الشاق المستمر في المصانع والآبار والمحطات.",
        "يتم اختيار كل مكون وفق تيار الحمل الكامل الفعلي للمحرك مع قواطع حماية منسقة، أوفرلود حراري، حماية سقوط فاز، ومفاتيح تشغيل وبيان واضحة على الباب.",
      ],
      technicalSpecs: [
        { label: "أنواع البدء", value: "DOL (حتى 15 كيلووات)، ستار/دلتا (11–75 كيلووات)، سوفت ستارتر (15–160+ كيلووات)" },
        { label: "الحماية", value: "قواطع MCCB / MPCB، كونتاكتورات AC-3، أوفرلود حراري، جهاز حماية فاز" },
        { label: "خيارات التحكم", value: "محلي/عن بُعد، عوامات ومفاتيح ضغط، وتبديل تلقائي بين طلمبتين" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT / Lovato)" },
        { label: "العلبة", value: "صاج IP54 / IP55 مع أمبيرميتر ولمبات بيان على الباب" },
      ],
      configurations: [
        {
          title: "لوحات DOL وستار/دلتا",
          capacity: "5.5 – 75 كيلووات · محرك واحد أو متعدد",
          description: "اعتمادية كهروميكانيكية عالية مع إنترلوك ميكانيكي لكونتاكتورات ستار/دلتا وتايمر دقيق وأوفرلود حراري.",
        },
        {
          title: "لوحات السوفت ستارتر الإلكتروني",
          capacity: "15 – 160+ كيلووات · تشغيل ناعم",
          description: "تسارع وتباطؤ تدريجي للجهد مع كونتاكتور Bypass لتقليل الصدمات الميكانيكية في الآبار والكسارات والسيور.",
        },
      ],
      safetyStandards: [
        "ضبط دقيق للأوفرلود ومقاسات الأسلاك بما يتناسب مع قدرة المحرك وطول الكابل.",
        "أسلاك كنترول مرقّمة بفيرولات معزولة ومخطط As-Built داخل جيب الباب.",
        "اختبار تسلسل التشغيل والإنترلوك في الورشة قبل التسليم.",
      ],
      faqs: [
        {
          q: "متى أختار ستار/دلتا ومتى أختار سوفت ستارتر؟",
          a: "ستار/دلتا اقتصادي للمحركات ذات 6 أطراف حتى نحو 45 كيلووات؛ أما السوفت ستارتر فيوفر بدءاً وإيقافاً أنعم ويقلل المطرقة المائية في الطلمبات.",
        },
        {
          q: "هل تبنون لوحة تبديل تلقائي بين طلمبتين (Duty/Standby)؟",
          a: "نعم، نُصمّم لوحات الطلمبات المزدوجة بالتبديل التلقائي والتحويل عند العطل.",
        },
      ],
    },
  },
  plc: {
    en: {
      overviewParagraphs: [
        "Custom PLC and HMI automation cabinets turn manual production lines, packaging machines, and agricultural fertigation systems into repeatable, fault-logged industrial processes.",
        "We build clean 24VDC control architectures with isolated interface relays, fused I/O rails, labeled terminal blocks, and clear HMI operator screens — delivered with full I/O lists and As-Built drawings.",
      ],
      technicalSpecs: [
        { label: "PLC & HMI Platforms", value: "Siemens S7-1200, Schneider Modicon, Delta DVP/AS, Omron CP/NX" },
        { label: "Control Supply", value: "24VDC industrial SMPS (Mean Well / Siemens / Schneider) with fused rails" },
        { label: "I/O Interface", value: "Slim interposing relays, analog 4–20mA / 0–10V conditioning, Modbus/Ethernet" },
        { label: "HMI Display", value: "4.3\" to 10\" industrial touchscreen (Arabic/English operator screens)" },
        { label: "Documentation", value: "Complete I/O list, terminal schedule, As-Built CAD schematic" },
      ],
      configurations: [
        {
          title: "Machine & Production Line PLC Panel",
          capacity: "16 – 128+ I/O · Custom Sequence",
          description: "Tailored for packaging, filling, conveyors, and OEM machinery with safety E-Stop circuit and touchscreen diagnostics.",
        },
        {
          title: "Smart Irrigation & Fertigation Cabinet",
          capacity: "Multi-Zone · Pump + Solenoid Control",
          description: "Automated zone scheduling, EC/pH or flow sensor inputs, VFD pump integration, and outdoor-ready enclosure option.",
        },
      ],
      safetyStandards: [
        "Hardwired Emergency Stop (E-Stop) circuit independent of PLC software execution.",
        "24VDC control voltage separation from 220/380VAC power circuits with labeled terminal strips.",
        "Full I/O point-by-point dry-run simulation before delivery.",
      ],
      faqs: [
        {
          q: "Can you build a PLC panel if we already have the program or need programming included?",
          a: "Both. We can assemble and wire strictly to your I/O list and schematic, or handle the PLC/HMI programming as part of the agreed scope.",
        },
        {
          q: "Can HMI screens be delivered in Arabic?",
          a: "Yes — we build clear Arabic and English operator interfaces with alarm history and manual override pages.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تحوّل لوحات الأتمتة (PLC وHMI) خطوط الإنتاج وماكينات التعبئة وأنظمة الري والتسميد إلى عمليات صناعية دقيقة ومنتظمة مع تسجيل للأعطال.",
        "نُنفّذ دوائر تحكم 24 فولت مستمر مع ريليهات ربط معزولة، وتغذيات محمية بفيوزات، وروزتات مرقّمة بالكامل، وشاشات HMI واضحة للتشغيل والصيانة مع جدول نقاط I/O ومخططات As-Built.",
      ],
      technicalSpecs: [
        { label: "منصات PLC وHMI", value: "Siemens S7-1200، Schneider Modicon، Delta DVP/AS، Omron" },
        { label: "تغذية التحكم", value: "باور سبلاي صناعي 24VDC (Mean Well / Siemens / Schneider) محمي بفيوزات" },
        { label: "واجهات I/O", value: "ريليهات ربط، إشارات تماثلية 4–20mA / 0–10V، واتصال Modbus / Ethernet" },
        { label: "شاشات HMI", value: "شاشات لمس صناعية 4.3 إلى 10 بوصة بواجهات عربية أو إنجليزية" },
        { label: "التوثيق", value: "جدول نقاط I/O كامل، جدول روزتات، ومخطط CAD As-Built" },
      ],
      configurations: [
        {
          title: "لوحة PLC لخطوط الإنتاج والماكينات",
          capacity: "16 – 128+ نقطة I/O · تسلسل مخصص",
          description: "مصممة لماكينات التعبئة والتغليف والسيور مع دائرة إيقاف طوارئ وشاشة تشخيص أعطال.",
        },
        {
          title: "لوحة أتمتة الري والتسميد الذكي",
          capacity: "مناطق متعددة · طلمبات ومحابس",
          description: "جدولة أوتوماتيكية لمحابس الري، ربط بحساسات التدفق والضغط، وتكامل مع إنفرتر الطلمبة.",
        },
      ],
      safetyStandards: [
        "دائرة إيقاف طوارئ (E-Stop) سلكية مستقلة عن برنامج الـ PLC.",
        "فصل كامل بين دوائر الكنترول 24VDC ودوائر القوى 220/380VAC.",
        "اختبار محاكاة لكل نقطة دخل وخرج (I/O) قبل التسليم.",
      ],
      faqs: [
        {
          q: "هل يمكن تجميع اللوحة فقط إذا كان برنامج الـ PLC جاهزاً لدينا؟",
          a: "نعم، نُجمّع ونُوصل بدقة وفق جدول الـ I/O والمخطط الخاص بكم، أو ننفذ البرمجة ضمن نطاق الاتفاق.",
        },
        {
          q: "هل تتوفر شاشات التشغيل باللغة العربية؟",
          a: "نعم، نُصمّم واجهات HMI واضحة بالعربية والإنجليزية تشمل صفحات التشغيل اليدوي وسجل الأعطال.",
        },
      ],
    },
  },
  bms: {
    en: {
      overviewParagraphs: [
        "Building Management System (BMS) contractors depend on tidy, clearly tagged DDC and I/O interface panels so field commissioning finishes on schedule without tracing mystery wires.",
        "SH assembles BMS cabinets for HVAC chillers, AHUs, FAHUs, pump rooms, and energy metering — complete with 24VAC/DC control transformers, slim interposing relays, multi-tier terminal blocks, and point-by-point cable markers matching your BMS point schedule.",
      ],
      technicalSpecs: [
        { label: "Controller Mounting", value: "Pre-wired DIN rails for client-supplied or SH-supplied DDC/BACnet controllers" },
        { label: "Control Power", value: "24VAC isolation transformers + 24VDC SMPS with dedicated circuit MCBs" },
        { label: "Field Terminations", value: "Multi-tier labeled terminal blocks separated by DI / DO / AI / AO / Comms" },
        { label: "Interfacing", value: "Slim 24V interposing relays with LED status indicators and HOA switches" },
        { label: "Enclosure", value: "Wall-mounted powder-coated steel IP54 cabinet with door pocket schematic" },
      ],
      configurations: [
        {
          title: "HVAC / AHU / Chiller BMS Panel",
          capacity: "32 – 128+ Points · DDC Ready",
          description: "Organized DI/DO/AI/AO terminal strips, Hand-Off-Auto (HOA) overrides, and 24VAC valve/damper actuator power.",
        },
        {
          title: "Metering & Energy Monitoring Panel",
          capacity: "Modbus RTU / BACnet IP",
          description: "Centralized collector cabinet for sub-meters, RS-485 bus terminals, surge protection, and network switch power.",
        },
      ],
      safetyStandards: [
        "Clear separation between 230VAC auxiliary power and 24VAC/DC extra-low-voltage BMS signals.",
        "100% point-to-terminal numbering aligned directly to the contractor's BMS point list.",
        "Continuity and polarity verification on every I/O terminal before site delivery.",
      ],
      faqs: [
        {
          q: "Can we supply our own DDC controllers (Honeywell, Siemens, Schneider, Johnson) for SH to assemble?",
          a: "Yes. Many BMS contractors supply the DDC modules and rely on SH for the enclosure, transformers, relays, terminals, neat wiring, and testing.",
        },
        {
          q: "Do you label terminals according to our exact BMS point schedule?",
          a: "Yes — every wire marker and terminal tag matches your point list for fast field termination.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "يعتمد مقاولُو أنظمة إدارة المباني (BMS) على كابينات DDC وواجهات I/O مرتبة ومرقّمة بدقة لإنهاء اختبارات الموقع في موعدها دون إضاعة الوقت في تتبع الأسلاك.",
        "تجمع SH لوحات BMS لمحطات الشيلرات ووحدات مناولة الهواء (AHU/FAHU) وغرف الطلمبات وعدّادات الطاقة، مزودة بمحولات 24VAC/DC وريليهات ربط وروزتات مقسمة ومرقّمة مطابقة لجدول النقاط.",
      ],
      technicalSpecs: [
        { label: "تركيب المتحكمات", value: "بارات DIN مجهزة لمتحكمات DDC/BACnet (توريد العميل أو SH)" },
        { label: "تغذية التحكم", value: "محولات عزل 24VAC + باور سبلاي 24VDC بقواطع حماية مستقلة" },
        { label: "روزتات الموقع", value: "روزتات متعددة المستويات مقسمة حسب DI / DO / AI / AO والاتصال" },
        { label: "الربط والتشغيل", value: "ريليهات ربط 24 فولت بلمبات LED ومفاتيح Hand-Off-Auto" },
        { label: "العلبة", value: "صاج حائطي IP54 مدهون إلكتروستاتيك مع مخطط داخل الباب" },
      ],
      configurations: [
        {
          title: "لوحة BMS للتكييف والـ AHU والشيلرات",
          capacity: "32 – 128+ نقطة · جاهزة للـ DDC",
          description: "توزيع منظم لنقاط الدخل والخرج ومفاتيح HOA وتغذية محركات المحابس والدمبرات 24VAC.",
        },
        {
          title: "لوحة تجميع العدّادات ومراقبة الطاقة",
          capacity: "Modbus RTU / BACnet IP",
          description: "لوحة تجميع لعدّادات الطاقة مع أطراف RS-485 وحماية جهد زائد وتغذية السويتش.",
        },
      ],
      safetyStandards: [
        "فصل كامل بين تغذية 230VAC وإشارات الـ BMS ذات الجهد المنخفض 24VAC/DC.",
        "ترقيم 100% للأسلاك والروزتات مطابق لجدول نقاط المقاول.",
        "فحص الاستمرارية والقطبية لكل نقطة قبل التسليم للموقع.",
      ],
      faqs: [
        {
          q: "هل يمكننا توريد وحدات الـ DDC بأنفسنا وتتولى SH التجميع والتوصيل؟",
          a: "نعم بالتأكيد. كثير من مقاولي الـ BMS يوردون المتحكمات ويعتمدون علينا في اللوحة والريليهات والروزتات والترقيم والاختبار.",
        },
        {
          q: "هل تطابقون ترقيم الروزتات مع جدول النقاط الخاص بالمشروع؟",
          a: "نعم، يتم ترقيم كل سلك وروزتة وفق جدول النقاط لتسريع توصيلات الموقع.",
        },
      ],
    },
  },
  fire: {
    en: {
      overviewParagraphs: [
        "Firefighting pump rooms and fire-alarm interface packages demand unambiguous status indication, fail-safe relay logic, and rugged terminations that inspectors and maintenance engineers can verify immediately.",
        "SH builds firefighting pump control panels (Main Electric, Jockey, and Diesel interface) and fire-alarm shutdown/interface cabinets for HVAC & MEP contractor packages across Greater Cairo.",
      ],
      technicalSpecs: [
        { label: "Pump Control Scope", value: "Electric Main (DOL / Star-Delta / Soft Start), Jockey pump, Diesel interface" },
        { label: "Interface Relays", value: "HVAC AHU shutdown, smoke-fan start, elevator recall, damper interface" },
        { label: "Enclosure Finish", value: "Signal red (RAL 3000) or contractor-specified IP54 steel enclosure" },
        { label: "Indication & Alarms", value: "Power On, Pump Run, Phase Failure, Low Pressure, Fault buzzer & lamps" },
        { label: "Documentation", value: "Numbered wiring, ferrules, and As-Built schematic inside door pocket" },
      ],
      configurations: [
        {
          title: "Firefighting Pump Control Panel",
          capacity: "Electric + Jockey · Pressure Switch",
          description: "Dedicated electric main and jockey pump controllers with pressure-switch inputs, phase monitoring, and manual/auto selection.",
        },
        {
          title: "Fire Alarm Interface & Shutdown Cabinet",
          capacity: "Multi-Zone · Relay Matrix",
          description: "Clean interface box linking the fire alarm control panel to HVAC AHUs, smoke extraction fans, and motorized fire dampers.",
        },
      ],
      safetyStandards: [
        "High-visibility red enclosure labeling with clear Run, Fault, and Power-Available indicators.",
        "Dedicated phase-sequence and voltage monitoring on electric fire pump feeders.",
        "Full dry-run functional verification of pressure switches and shutdown relays before handover.",
      ],
      faqs: [
        {
          q: "Do you build panels for both the Jockey pump and Main electric fire pump?",
          a: "Yes — either as separate dedicated enclosures or a coordinated pump-room package according to your consultant's specification.",
        },
        {
          q: "Can you assemble fire-alarm interface cabinets for HVAC smoke-fan shutdown?",
          a: "Yes. Send your cause-and-effect relay count and we build a neatly terminated, labeled interface cabinet.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تتطلب غرف طلمبات مكافحة الحريق ولوحات ربط إنذار الحريق بياناً واضحاً لحالات التشغيل، ومنطق ريليهات موثوقاً، ونهايات قوية يسهل على الاستشاري وفريق الصيانة فحصها فوراً.",
        "تُجمّع SH لوحات تحكم طلمبات الحريق (الكهرباء الرئيسية والجوكي وواجهة الديزل) ولوحات ربط وإيقاف التكييف مع إنذار الحريق لحزم مقاولي الـ MEP في القاهرة الكبرى.",
      ],
      technicalSpecs: [
        { label: "نطاق طلمبات الحريق", value: "الطلمبة الكهربائية الرئيسية (DOL/ستار-دلتا/سوفت ستارتر)، الجوكي، وواجهة الديزل" },
        { label: "ريليهات الربط", value: "فصل وحدات الـ AHU، تشغيل مراوح سحب الدخان، ربط المصاعد والدمبرات" },
        { label: "تشطيب العلبة", value: "صاج مدهون أحمر حريق (RAL 3000) أو حسب مواصفة المقاول IP54" },
        { label: "البيان والإنذار", value: "لمبات تغذية، تشغيل، سقوط فاز، انخفاض ضغط، وسارينة أعطال" },
        { label: "التوثيق", value: "أسلاك مرقّمة وفيرولات معزولة ومخطط As-Built داخل الباب" },
      ],
      configurations: [
        {
          title: "لوحة تحكم طلمبات مكافحة الحريق",
          capacity: "رئيسية + جوكي · مفاتيح ضغط",
          description: "تحكم مستقل للطلمبة الكهربائية والجوكي مع مداخل مفاتيح الضغط ومراقبة الفازات والتشغيل اليدوي/الأوتوماتيكي.",
        },
        {
          title: "لوحة ربط إنذار الحريق وفصل التكييف",
          capacity: "مناطق متعددة · مصفوفة ريليهات",
          description: "لوحة ربط منظمة بين لوحة إنذار الحريق ووحدات التكييف ومراوح سحب الدخان والدمبرات.",
        },
      ],
      safetyStandards: [
        "تمييز واضح للوحة ومؤشرات التشغيل والأعطال وتوفر التغذية.",
        "مراقبة مستمرة للفازات والجهد على مغذي الطلمبة الكهربائية.",
        "اختبار وظيفي كامل لمفاتيح الضغط وريليهات الفصل قبل التسليم.",
      ],
      faqs: [
        {
          q: "هل تبنون لوحات طلمبة الجوكي والطلمبة الكهربائية الرئيسية؟",
          a: "نعم، سواء في لوحات مستقلة لكل طلمبة أو كحزمة متكاملة لغرفة الطلمبات حسب مواصفة الاستشاري.",
        },
        {
          q: "هل تنفذون لوحات ربط إنذار الحريق لفصل التكييف وتشغيل مراوح الدخان؟",
          a: "نعم، أرسل عدد نقاط الربط المطلوبة لنجهز لوحة ريليهات مرقّمة ومختبرة بالكامل.",
        },
      ],
    },
  },
  pfc: {
    en: {
      overviewParagraphs: [
        "Inductive factory loads (motors, welders, transformers) drag down power factor and trigger costly monthly utility penalties. An automatic Power Factor Correction (PFC) capacitor bank stabilizes voltage and typically pays for itself in months.",
        "SH builds multi-step PFC cabinets with capacitor-duty contactors (with pre-charge resistors to suppress inrush), NH fuse/MCCB step protection, forced cabinet ventilation, and a digital reactive-power regulator.",
      ],
      technicalSpecs: [
        { label: "Bank Capacity Range", value: "25 kVAR, 50 kVAR, 75 kVAR, 100 kVAR, 150 kVAR, 200 kVAR, 300 kVAR+" },
        { label: "Switching Steps", value: "4, 6, 8, or 12 automatic steps via digital PF regulator" },
        { label: "Contactors", value: "Dedicated capacitor-duty contactors with damping resistors" },
        { label: "Protection & Cooling", value: "Main MCCB/isolator, step fuses/MCBs, thermostat-controlled cooling fans" },
        { label: "Harmonic Option", value: "Standard 440V/480V capacitors or 7% detuned reactors for VFD-heavy plants" },
      ],
      configurations: [
        {
          title: "Standard Automatic Capacitor Bank",
          capacity: "25 – 150 kVAR · 400/440V",
          description: "Wall or floor-standing stepped PFC panel for workshops, garment factories, and medium plants eliminating utility PF fines.",
        },
        {
          title: "Detuned Heavy-Duty PFC Cabinet",
          capacity: "150 – 400 kVAR+ · With Reactors",
          description: "7% detuned harmonic filter reactors protecting capacitors in facilities with heavy VFD, inverter, or rectifier loads.",
        },
      ],
      safetyStandards: [
        "Capacitor-duty contactors with pre-insertion resistors prevent contact welding from switching transients.",
        "Discharge resistors and clear 5-minute discharge warning labels inside the door.",
        "Forced airflow sizing to keep capacitor cans below rated ambient temperature.",
      ],
      faqs: [
        {
          q: "How do I know what kVAR size my factory needs?",
          a: "Send us a photo of your latest electricity bill (showing kW, kWh, and current Power Factor) on WhatsApp and we calculate the exact kVAR bank needed.",
        },
        {
          q: "Do I need detuned reactors if my factory uses many VFDs?",
          a: "Yes — when VFDs make up a significant share of your load, 7% detuned reactors prevent harmonic resonance and dramatically extend capacitor life.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تؤدي الأحمال الحثية في المصانع (المحركات وماكينات اللحام والمحولات) إلى انخفاض معامل القدرة وتراكم غرامات شهرية مرتفعة على فاتورة الكهرباء. تعمل لوحة تحسين معامل القدرة (PFC) الأوتوماتيكية على استقرار الجهد واسترداد تكلفتها سريعاً.",
        "تُجمّع SH لوحات بنوك المكثفات متعددة المراحل باستخدام كونتاكتورات مخصصة للمكثفات (بمقاومات تخميد تيار البدء)، وحماية مستقلة لكل مرحلة، وتهوية جبرية، ومنظم معامل قدرة رقمي.",
      ],
      technicalSpecs: [
        { label: "قدرات البنك المتاحة", value: "25، 50، 75، 100، 150، 200، 300+ كيلو فار (kVAR)" },
        { label: "عدد المراحل", value: "4 أو 6 أو 8 أو 12 مرحلة أوتوماتيكية عبر منظم رقمي" },
        { label: "الكونتاكتورات", value: "كونتاكتورات مخصصة للمكثفات بمقاومات تخميد (Capacitor-duty)" },
        { label: "الحماية والتبريد", value: "قاطع رئيسي MCCB، حماية لكل مرحلة، ومراوح تبريد بتحكم حراري" },
        { label: "خيار التوافقيات", value: "مكثفات 440/480 فولت قياسية أو ملفات خنق 7% للمصانع كثيفة الإنفرتر" },
      ],
      configurations: [
        {
          title: "بنك مكثفات أوتوماتيكي قياسي",
          capacity: "25 – 150 كيلو فار · 400/440 فولت",
          description: "لوحة تحسين معامل قدرة متعددة المراحل للورش ومصانع الملابس والمصانع المتوسطة لإلغاء غرامات معامل القدرة.",
        },
        {
          title: "لوحة PFC بملفات خنق (Detuned)",
          capacity: "150 – 400+ كيلو فار · حماية توافقيات",
          description: "مزودة بملفات خنق 7% لحماية المكثفات من الرنين التوافقي في المصانع ذات الأحمال العالية من محولات التردد.",
        },
      ],
      safetyStandards: [
        "استخدام كونتاكتورات مكثفات مخصصة لمنع التحام نقاط التلامس أثناء التبديل.",
        "مقاومات تفريغ وملصقات تحذير واضحة بزمن التفريغ الآمن داخل الباب.",
        "تهوية جبرية محسوبة للحفاظ على درجة حرارة المكثفات ضمن الحد المسموح.",
      ],
      faqs: [
        {
          q: "كيف أعرف قدرة الكيلو فار (kVAR) المناسبة لمصنعي؟",
          a: "أرسل صورة آخر فاتورة كهرباء (توضح القدرة ومعامل القدرة الحالي) عبر واتساب لنحسب لك السعة المطلوبة بدقة.",
        },
        {
          q: "هل أحتاج ملفات خنق (Reactors) إذا كان المصنع يعتمد على إنفرترات كثيرة؟",
          a: "نعم، وجود ملفات خنق 7% يحمي المكثفات من التوافقيات ويطيل عمرها التشغيلي بشكل كبير.",
        },
      ],
    },
  },
};
