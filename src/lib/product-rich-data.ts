import type { Locale } from "./i18n";

export type ProductRichBundle = {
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

type LocalizedProductRich = Record<Locale, ProductRichBundle>;

/**
 * Product-specific sizing, pricing drivers, enclosure configurations, and buyer FAQs
 * for all catalog SKUs not already defined inline in products.ts.
 */
export const productRichData: Record<string, LocalizedProductRich> = {
  dol: {
    en: {
      overviewParagraphs: [
        "Direct-On-Line (DOL) starter panels are the most economical way to start and protect 1 to 10 HP motors where full-voltage starting current does not disturb the site supply. Price depends mainly on motor kW/HP, single-phase vs. three-phase supply, phase-failure relay selection, and Tier 1 vs. Tier 2 switchgear.",
        "Every DOL cabinet from SH includes a correctly sized AC-3 contactor, thermal overload relay calibrated to motor nameplate FLA, dedicated Start/Stop pushbuttons, Run/Trip pilot lamps, and numbered control wiring inside an IP54 enclosure.",
      ],
      technicalSpecs: [
        { label: "Typical Motor Range", value: "1 HP – 10 HP (0.75 kW – 7.5 kW)" },
        { label: "Supply Voltage", value: "220V 1-Phase or 380/400V 3-Phase, 50 Hz" },
        { label: "Starter Components", value: "MCB / MCCB, AC-3 Contactor, Thermal Overload Relay" },
        { label: "Protection Options", value: "Phase failure & sequence relay, float/pressure switch interlock" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT / Lovato)" },
        { label: "Enclosure & Handover", value: "IP54 powder-coated steel box, door pushbuttons, As-Built schematic" },
      ],
      configurations: [
        {
          title: "Single-Motor DOL Starter (220V / 380V)",
          capacity: "1 – 10 HP · Compact Wall Box",
          description: "Standard starter with MCB, contactor, overload relay, Start/Stop pushbuttons, and Run/Trip indicators for fans, compressors, and small pumps.",
        },
        {
          title: "Dual-Pump Duty/Standby DOL Panel",
          capacity: "2 × (1.5 – 7.5 HP) · Auto/Manual",
          description: "Two DOL feeders with HOA selector switches, float/pressure switch terminals, and optional alternation relay for booster and sump duty.",
        },
      ],
      safetyStandards: [
        "Thermal overload relay selected and set to exact motor Full Load Amperes (FLA).",
        "Control circuit fused/protected separately via dedicated control MCB.",
        "Insulated ferrules, numbered wire markers, and Megger insulation test before handover.",
      ],
      faqs: [
        {
          q: "What determines the final price of a DOL motor panel?",
          a: "Motor HP/kW rating, 1-phase vs. 3-phase supply, whether phase-failure protection or HOA/float automation is included, and Tier 1 vs. Tier 2 component choice.",
        },
        {
          q: "When should I upgrade from DOL to Star/Delta or Soft Starter?",
          a: "Above 10 HP (7.5 kW) on 3-phase motors, or on weak generator/transformer supplies, Star/Delta, Soft Starter, or VFD avoids heavy voltage dips at startup.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تُعد لوحة التشغيل المباشر (DOL) الحل الأكثر اقتصادية لتشغيل وحماية المحركات من 1 إلى 10 حصان عندما لا يسبب تيار البدء هبوطاً في جهد الموقع. يعتمد السعر أساساً على قدرة المحرك، والتغذية 1 فاز أو 3 فاز، وإضافة ريلاي حماية الفازات، واختيار الفئة الاقتصادية أو الممتازة.",
        "تأتي كل لوحة DOL من ورشة SH بكونتاكتور AC-3 مناسب، وأوفرلود حراري مضبوط على أمبير المحرك، وبوش بوتن تشغيل/إيقاف، ولمبات بيان، وأسلاك مرقّمة داخل صندوق IP54.",
      ],
      technicalSpecs: [
        { label: "نطاق القدرة المعتاد", value: "1 إلى 10 حصان (0.75 – 7.5 كيلووات)" },
        { label: "جهد التغذية", value: "220 فولت (1 فاز) أو 380/400 فولت (3 فاز)، 50 هرتز" },
        { label: "مكونات البدء", value: "قاطع MCB/MCCB + كونتاكتور AC-3 + أوفرلود حراري" },
        { label: "خيارات الحماية", value: "ريلاي سقوط وانعكاس فاز + نقاط توصيل عوامة أو بريشر سويتش" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT / Lovato)" },
        { label: "الصندوق والتسليم", value: "صاج مدهون IP54 + أزرار بالباب + مخطط As-Built" },
      ],
      configurations: [
        {
          title: "لوحة DOL لمحرك واحد",
          capacity: "1 – 10 حصان · صندوق حائطي",
          description: "مكونات تشغيل وحماية كاملة مع أزرار Start/Stop ولمبات Run/Trip للمراوح والكمبروسرات والطلمبات الصغيرة.",
        },
        {
          title: "لوحة DOL لطلمبتين (تبادل تلقائي)",
          capacity: "2 × (1.5 – 7.5 حصان) · Auto/Manual",
          description: "مخرجا تشغيل مع سلكتر يدوي/تلقائي وتوصيل عوامة أو مفتاح ضغط مع خيار التبديل بين الطلمبتين.",
        },
      ],
      safetyStandards: [
        "ضبط الأوفرلود الحراري بدقة على أمبير المحرك المقنن (FLA).",
        "حماية دائرة الكنترول بقاطع فرعي مستقل ووضع فيرولات معزولة على كل طرف.",
        "فحص عزل واستمرارية في الورشة قبل الشحن مع ضمان تجميع لسنة.",
      ],
      faqs: [
        {
          q: "ما العوامل التي تحدد سعر لوحة DOL النهائي؟",
          a: "قدرة المحرك بالحصان أو الكيلووات، نوع التغذية (220 أو 380 فولت)، إضافة حماية الفازات أو ربط العوامة، واختيار الفئة الأولى أو الثانية.",
        },
        {
          q: "متى أختار ستار/دلتا أو سوفت ستارتر بدلاً من DOL؟",
          a: "غالباً عند تجاوز 10 حصان (7.5 كيلووات) أو عند التشغيل على مولد ديزل أو محول بجهد ضعيف لتقليل صدمة تيار البدء.",
        },
      ],
    },
  },
  "star-delta": {
    en: {
      overviewParagraphs: [
        "Star/Delta panels remain the standard cost-effective starter for 10 to 100 HP three-phase industrial motors, air compressors, and agricultural or water-well pumps in Egypt. By starting in Star and transitioning via a dedicated Star/Delta timer to Delta, starting current is cut to roughly one-third of DOL.",
        "Pricing scales with motor kW/HP, main MCCB frame size, copper bus/jumper sizing, and Tier 1 (Schneider/ABB/Siemens) vs. Tier 2 (LS/CHINT/Lovato) contactors. Every SH Star/Delta build includes both electrical and mechanical interlocks between Star and Delta contactors.",
      ],
      technicalSpecs: [
        { label: "Typical Motor Range", value: "10 HP – 100 HP (7.5 kW – 75 kW)" },
        { label: "Switching Architecture", value: "Main MCCB + 3 Contactors (Main / Delta / Star) + Star/Delta Timer" },
        { label: "Interlocking", value: "Mechanical + electrical NC interlock between Star & Delta" },
        { label: "Protection & Metering", value: "Overload relay, phase failure/sequence, digital volt/amp meters" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT / Lovato / Tense)" },
        { label: "Enclosure Rating", value: "Wall or floor-standing IP54 steel cabinet with cooling louvers/fan" },
      ],
      configurations: [
        {
          title: "Light / Medium Star-Delta Panel",
          capacity: "10 – 40 HP · 380V 3-Phase",
          description: "Wall-mounted IP54 enclosure with MCCB, three interlocked contactors, calibrated timer, phase-failure relay, and door voltmeter/ammeter.",
        },
        {
          title: "Heavy-Duty Pump & Well Star-Delta",
          capacity: "50 – 100 HP · 380V 3-Phase",
          description: "High-capacity contactors, copper link busbars, dry-run/level relay terminals, CT digital ammeter, and forced ventilation for continuous pump duty.",
        },
      ],
      safetyStandards: [
        "Dedicated 50–100 ms dead-time Star-to-Delta transition timer prevents phase-to-phase arc flash.",
        "Overload relay wired in the motor Delta branch and calibrated to 0.58 × motor FLA.",
        "Pre-delivery sequence simulation and Megger insulation testing.",
      ],
      faqs: [
        {
          q: "What motor details do you need to quote a Star/Delta panel?",
          a: "Motor HP or kW, supply voltage (380V), whether it drives a submersible pump, surface pump, or compressor, and your preferred brand tier.",
        },
        {
          q: "Can a Star/Delta panel work with a diesel generator?",
          a: "Yes, though generators must still handle the Star-to-Delta transition spike. For tight generator kVA sizing, compare our Soft Starter or VFD options.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "لوحة ستار/دلتا هي الخيار الصناعي الأكثر شيوعاً واقتصادية لتشغيل محركات المصانع والكمبروسرات وطلمبات الآبار من 10 إلى 100 حصان في مصر، حيث يبدأ المحرك بتوصيلة ستار لخفض تيار البدء إلى نحو الثلث ثم ينتقل زمنياً إلى دلتا.",
        "يتحدد السعر حسب قدرة المحرك بالكيلووات أو الحصان، وسعة القاطع الرئيسي MCCB، ومقاطع أسلاك/بارات الباور، واختيار الفئة الممتازة (Schneider/ABB/Siemens) أو الاقتصادية (LS/CHINT/Lovato). جميع لوحاتنا مزودة بإنترلوك كهربائي وميكانيكي بين كونتاكتور الستار والدلتا.",
      ],
      technicalSpecs: [
        { label: "نطاق القدرة المعتاد", value: "10 إلى 100 حصان (7.5 – 75 كيلووات)" },
        { label: "هيكل التشغيل", value: "قاطع MCCB + 3 كونتاكتور (رئيسي / دلتا / ستار) + تايمر ستار/دلتا" },
        { label: "الإنترلوك", value: "إنترلوك ميكانيكي + كهربائي (NC) بين الستار والدلتا" },
        { label: "الحماية والقياس", value: "أوفرلود حراري + حماية فازات + أميتر وفولتميتر رقمي" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT / Lovato / Tense)" },
        { label: "التهوية والحماية", value: "صندوق IP54 حائطي أو أرضي مع فتحات ومراوح تبريد للقدرات الكبيرة" },
      ],
      configurations: [
        {
          title: "لوحة ستار/دلتا متوسطة",
          capacity: "10 – 40 حصان · 380 فولت",
          description: "لوحة حائطية IP54 تشمل قاطع رئيسي و3 كونتاكتورات وتايمر معاير وحماية فازات وعدادات قياس على الباب.",
        },
        {
          title: "لوحة ستار/دلتا للآبار والمصانع الثقيلة",
          capacity: "50 – 100 حصان · 380 فولت",
          description: "كونتاكتورات بقدرة تحمل عالية وربط نحاس ومحولات تيار وأطراف حماية الجفاف وتبريد إجباري للتشغيل المتواصل.",
        },
      ],
      safetyStandards: [
        "استخدام تايمر ستار/دلتا بزمن تبديل آمن (50–100 مللي ثانية) لمنع قوس التحويل.",
        "تركيب وضبط الأوفرلود في مسار الفرع بقيمة 0.58 من أمبير المحرك الكامل.",
        "اختبار تسلسل التحويل والعزل (Megger) في الورشة قبل التسليم.",
      ],
      faqs: [
        {
          q: "ما البيانات المطلوبة لتسعير لوحة ستار/دلتا؟",
          a: "قدرة المحرك بالحصان أو الكيلووات، نوع التطبيق (طلمبة بئر، طلمبة سطحية، كمبروسور، خط إنتاج)، وفئة الماركات المطلوبة.",
        },
        {
          q: "هل تصلح لوحة ستار/دلتا مع مولدات الديزل؟",
          a: "نعم بشرط تناسب قدرة المولد مع لحظة التحويل من ستار إلى دلتا؛ وفي حالة المولدات محدودة القدرة يُفضل السوفت ستارتر أو VFD.",
        },
      ],
    },
  },
  "soft-starter": {
    en: {
      overviewParagraphs: [
        "Soft starter panels ramp voltage smoothly up and down during motor acceleration and deceleration, eliminating mechanical water hammer in deep-well risers and reducing peak inrush current on generator-fed sites.",
        "The indicative price range reflects unit kW sizing, internal vs. external bypass contactor configuration, harmonic/overload protection, and whether you select a Tier 1 or Tier 2 soft starter inside an adequately ventilated IP54 cabinet.",
      ],
      technicalSpecs: [
        { label: "Typical Motor Range", value: "15 HP – 150 HP+ (11 kW – 110 kW+)" },
        { label: "Starting Control", value: "Adjustable voltage ramp-up & soft-stop (anti-water-hammer)" },
        { label: "Bypass Arrangement", value: "Built-in or external AC-3 bypass contactor for cooler running" },
        { label: "Motor Protection", value: "Electronic overload, phase loss, locked rotor, and thermal trip" },
        { label: "Enclosure Cooling", value: "IP54 cabinet with filtered intake louver and exhaust fan" },
        { label: "Documentation", value: "Parameter sheet, As-Built schematic, 1-year assembly warranty" },
      ],
      configurations: [
        {
          title: "Pump Soft Starter Panel (Soft-Stop)",
          capacity: "15 – 75 HP · 380V 3-Phase",
          description: "Engineered for water supply, booster, and deep-well pumps to eliminate pipe check-valve slam when stopping.",
        },
        {
          title: "Heavy Torque Soft Starter with Bypass",
          capacity: "75 – 150 HP+ · Floor-Standing",
          description: "High-inertia crushers, blowers, and industrial pumps with external bypass contactor, MCCB, and door current metering.",
        },
      ],
      safetyStandards: [
        "Pre-configured ramp times and current limits matched to pump or machine inertia.",
        "Dedicated emergency stop and external interlock terminals for pressure/level switches.",
        "Full load-simulation control test and wiring verification before delivery.",
      ],
      faqs: [
        {
          q: "Why choose a Soft Starter over Star/Delta for pumps?",
          a: "Unlike Star/Delta, a soft starter eliminates the abrupt torque jump during Star-to-Delta switching and supports soft-stop to prevent water hammer in vertical pipes.",
        },
        {
          q: "Does a Soft Starter vary motor speed continuously like a VFD?",
          a: "No — a soft starter only controls voltage during start and stop, then runs at full 50 Hz speed. If you need continuous speed or pressure regulation, choose a VFD panel.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "توفر لوحة السوفت ستارتر إقلاعاً وإيقافاً ناعماً للمحرك عبر تدرج الجهد، مما يمنع ظاهرة المطرقة المائية (Water Hammer) في مواسير الآبار والطلمبات ويخفض تيار البدء على المولدات والمحولات.",
        "يتغير السعر حسب قدرة المحرك بالكيلووات، ونوع الباي باس (داخلي أو كونتاكتور باي باس خارجي)، وماركة وحدة السوفت ستارتر، وتجهيزات الحماية والتهوية داخل اللوحة.",
      ],
      technicalSpecs: [
        { label: "نطاق القدرة المعتاد", value: "15 إلى 150+ حصان (11 – 110+ كيلووات)" },
        { label: "تحكم البدء والإيقاف", value: "رفع تدريجي للجهد + إيقاف ناعم لحماية الطلمبات والمحابس" },
        { label: "نظام Bypass", value: "باي باس داخلي أو كونتاكتور خارجي لتقليل الفقد الحراري" },
        { label: "حماية المحرك", value: "حماية إلكترونية ضد زيادة الحمل وسقوط الفازات وانحشار الدوار" },
        { label: "تبريد اللوحة", value: "صندوق IP54 بفلتر ومروحة سحب لتبديد حرارة الثايرستور" },
        { label: "التسليم", value: "ضبط بارامترات مبدئي + مخطط As-Built + ضمان تجميع سنة" },
      ],
      configurations: [
        {
          title: "لوحة سوفت ستارتر لطلمبات المياه والآبار",
          capacity: "15 – 75 حصان · 380 فولت",
          description: "مضبوطة لمنع صدمات خط الطرد عند الإيقاف مع توصيل مفتاح ضغط أو عوامة أو حساس جفاف.",
        },
        {
          title: "لوحة سوفت ستارتر صناعية بقدرات عالية",
          capacity: "75 – 150+ حصان · أرضية",
          description: "للضواغط والكسارات والهوايات الثقيلة مع باي باس خارجي وقاطع MCCB وقياس تيار على الباب.",
        },
      ],
      safetyStandards: [
        "برمجة وضبط زمن الإقلاع والإيقاف وحدود التيار بما يناسب الحمل.",
        "فصل حراري وتهوية محسوبة مع فيرولات وترقيم أسلاك كامل.",
        "اختبار دوائر الحماية والإيقاف الطارئ في الورشة قبل التسليم.",
      ],
      faqs: [
        {
          q: "ما ميزة السوفت ستارتر مقارنة بلوحة ستار/دلتا للطلمبات؟",
          a: "يلغي قفزة العزم المفاجئة لحظة التحويل ويوفر إيقافاً متدرجاً يحمي مواسير البئر ورداخ الطرد من الصدمات.",
        },
        {
          q: "هل يغير السوفت ستارتر سرعة المحرك أثناء التشغيل المستمر؟",
          a: "لا، يتحكم فقط في البدء والإيقاف ثم يعمل المحرك بكامل سرعته (50 هرتز). للتحكم المستمر في السرعة أو الضغط نستخدم لوحة VFD.",
        },
      ],
    },
  },
  vfd: {
    en: {
      overviewParagraphs: [
        "Our standard Tier 2 VFD inverter panels use genuine Delta or LS Electric variable frequency drives paired with industrial switchgear, clean EMC/shielded control routing, and pre-programmed PID or multi-speed parameters.",
        "This SKU targets contractors, farms, and factories looking for energy savings, variable flow/pressure control, or smooth starting at a cost-effective budget. Prices scale with inverter kW, Heavy Duty vs. Normal Duty rating, and enclosure cooling.",
      ],
      technicalSpecs: [
        { label: "Drive Brands (Tier 2)", value: "Delta (MS300 / C2000) or LS Electric (iG5A / S100)" },
        { label: "Power Range", value: "2.2 kW – 110 kW+ (3 HP – 150 HP)" },
        { label: "Control Features", value: "PID pressure/flow loop, external potentiometer, HOA selector" },
        { label: "Input Protection", value: "MCCB/MCB, optional AC line choke & surge arrestor" },
        { label: "Cooling & Enclosure", value: "IP54 steel cabinet with filtered fan & thermostat control" },
        { label: "Commissioning Prep", value: "Motor nameplate & acceleration/deceleration pre-configured" },
      ],
      configurations: [
        {
          title: "Farm & Deep-Well VFD Panel",
          capacity: "5.5 – 75 kW · Dust-Filtered IP54",
          description: "Includes pressure transducer/PID setup or speed pot, dry-run/level protection, and cooling fans rated for desert/farm ambient heat.",
        },
        {
          title: "Conveyor & Fan VFD Cabinet",
          capacity: "2.2 – 37 kW · Multi-Speed / 0–10V",
          description: "Panel-mounted keypad or door potentiometer, Start/Stop/Reverse controls, and fault relay output for production machines.",
        },
      ],
      safetyStandards: [
        "Power and sensitive 0–10V / 4–20mA signal cables routed in separate ducts.",
        "Thermostat-controlled enclosure fans keep drive heatsink temperatures within OEM limits.",
        "Pre-delivery drive power-up, parameter verification, and As-Built schematic.",
      ],
      faqs: [
        {
          q: "What makes a full VFD panel better than mounting a loose inverter on a wall?",
          a: "A workshop-built IP54 cabinet protects the drive from factory dust and moisture, adds an upstream MCCB, filtered cooling fans, dry-run/interlock relays, and safe door controls.",
        },
        {
          q: "Can you pre-program PID constant pressure for booster pumps?",
          a: "Yes — give us your pressure transmitter range (e.g. 0–10 bar, 4–20 mA) and target pressure, and we wire and pre-configure the PID loop.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تعتمد لوحة VFD الاقتصادية (الفئة الثانية) على محولات تردد أصلية من Delta أو LS Electric مجمعة مع قواطع حماية وتبريد محسوب وبرمجة أولية للسرعة أو ضغط PID.",
        "تناسب هذه الفئة المصانع والمزارع ومقاولي الآبار الباحثين عن توفير الكهرباء وتنعيم البدء والتحكم في التدفق بتكلفة متوازنة. يتحدد السعر حسب قدرة الإنفرتر بالكيلووات، وتحمل العزم، وإضافات الحماية والتهوية.",
      ],
      technicalSpecs: [
        { label: "ماركات الإنفرتر (فئة 2)", value: "Delta (MS300 / C2000) أو LS Electric (iG5A / S100)" },
        { label: "نطاق القدرة", value: "2.2 إلى 110+ كيلووات (3 – 150 حصان)" },
        { label: "وظائف التحكم", value: "تحكم ضغط PID أو بوتنشيومتر خارجي وسلكتر يدوي/تلقائي" },
        { label: "حماية الدخل", value: "قاطع MCCB/MCB + خيار ملف خانق AC ومفرغ شحنات" },
        { label: "التبريد والصندوق", value: "صندوق IP54 مع فلتر هواء ومروحة تبريد بتحكم ثرموستات" },
        { label: "الجاهزية", value: "إدخال بيانات المحرك وزمن الإقلاع والإيقاف قبل الشحن" },
      ],
      configurations: [
        {
          title: "لوحة VFD لطلمبات الآبار والري",
          capacity: "5.5 – 75 كيلووات · فلترة أتربة",
          description: "تحكم ضغط أو سرعة، حماية من الجفاف وانخفاض الجهد، وتهوية مصممة لأجواء المزارع والصحراء.",
        },
        {
          title: "لوحة VFD لخطوط الإنتاج والمراوح",
          capacity: "2.2 – 37 كيلووات · تحكم سرعة",
          description: "مقاومة ضبط سرعة على الباب، تشغيل أمامي/عكسي، ونقاط إنذار جاهزة للربط بالماكينة.",
        },
      ],
      safetyStandards: [
        "فصل مسارات كابلات الباور عن كابلات الإشارة (0–10V / 4–20mA) لتقليل التداخل.",
        "مراوح تبريد بفلاتر محكومة بثرموستات للحفاظ على عمر الإنفرتر.",
        "اختبار تشغيل وضبط مبدئي في الورشة مع مخطط As-Built وضمان تجميع سنة.",
      ],
      faqs: [
        {
          q: "ما الفرق بين شراء إنفرتر منفرد وبين طلب لوحة VFD كاملة؟",
          a: "اللوحة الكاملة توفر صندوق IP54 يحمي الإنفرتر من الغبار والرطوبة، مع قاطع حماية رئيسي ومراوح تبريد وحماية فازات وجفاف ومفاتيح تحكم آمنة على الباب.",
        },
        {
          q: "هل يتم تجهيز اللوحة للعمل بحساس ضغط (PID) لمضخات التغذية؟",
          a: "نعم، نجهز التوصيلات ونبرمج حلقة الـ PID بناءً على مواصفات حساس الضغط (مثل 4–20mA) والضغط المطلوب.",
        },
      ],
    },
  },
  "vfd-abb": {
    en: {
      overviewParagraphs: [
        "Built for critical industrial processes, HVAC chilled-water plants, and 24/7 municipal or factory pumping stations, our Tier 1 VFD panels pair ABB (ACS580 / ACS380), Schneider Electric (Altivar), or Siemens (SINAMICS) drives with matching Tier 1 switchgear.",
        "Higher pricing reflects European/Tier-1 drive hardware, integrated DC chokes/EMC filtering, high short-circuit rated MCCBs, and heavy-duty thermal management inside IP54/IP55 enclosures.",
      ],
      technicalSpecs: [
        { label: "Drive Brands (Tier 1)", value: "ABB (ACS580 / ACS380), Schneider Altivar, or Siemens SINAMICS" },
        { label: "Switchgear", value: "ABB / Schneider / Siemens MCCBs, isolators & control relays" },
        { label: "Power Range", value: "4 kW – 160 kW+ (Heavy Duty & Pump/Fan Duty)" },
        { label: "EMC & Harmonics", value: "Built-in DC choke / EMC filter (model dependent) + optional AC reactor" },
        { label: "Communications", value: "Modbus RTU / BACnet MS/TP ready for BMS or PLC integration" },
        { label: "Enclosure & Warranty", value: "IP54/IP55 industrial cabinet, full FAT report, 1-year assembly warranty" },
      ],
      configurations: [
        {
          title: "Tier 1 Single-Drive Critical Pump / Chiller Panel",
          capacity: "7.5 – 110 kW · ABB / Schneider",
          description: "Door-interlocked main isolator, ABB/Schneider drive, bypass selector option, and Modbus terminals for plant SCADA or BMS.",
        },
        {
          title: "Multi-Drive Booster or AHU Control Cabinet",
          capacity: "2 to 4 Drives · Custom Floor Bay",
          description: "Shared copper busbar distribution feeding multiple Tier 1 VFDs with individual MCCBs, exhaust fans, and status telemetry.",
        },
      ],
      safetyStandards: [
        "Door-interlocked main disconnect switch prevents live cabinet access.",
        "Matched short-circuit coordination between upstream MCCB and drive input.",
        "Complete Megger, control sequence, and parameter-backup handover.",
      ],
      faqs: [
        {
          q: "When should a plant choose Tier 1 ABB/Schneider VFD panels over Tier 2?",
          a: "When the drive feeds critical 24/7 production lines, hospital/mall HVAC chillers, or projects requiring consultant submittals and BACnet/Modbus BMS integration.",
        },
        {
          q: "Can you include a DOL or Star/Delta bypass inside the Tier 1 VFD panel?",
          a: "Yes — we regularly build VFD + manual bypass panels for critical water pumps and exhaust fans.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "صُممت لوحة VFD الممتازة (الفئة الأولى) للتطبيقات الحرجة ومشاريع التكييف المركزي ومحطات الطلمبات العاملة 24/7، وتجمع بين إنفرترات ABB (مثل ACS580) أو Schneider Altivar أو Siemens SINAMICS مع قواطع وكونتاكتورات الفئة الأولى.",
        "يعكس النطاق السعري تكلفة مكونات الفئة الأولى، وملفات تقليل التوافقيات المدمجة، وتنسيق تيارات القصر العالية، وإدارة الحرارة داخل كابينات IP54/IP55.",
      ],
      technicalSpecs: [
        { label: "ماركات الإنفرتر (فئة 1)", value: "ABB (ACS580 / ACS380) أو Schneider Altivar أو Siemens" },
        { label: "القواطع والملحقات", value: "قواطع وكونتاكتورات ABB / Schneider / Siemens مطابقة" },
        { label: "نطاق القدرة", value: "4 إلى 160+ كيلووات (Heavy Duty / Pump Duty)" },
        { label: "التوافقيات وEMC", value: "ملف DC مدمج وفلتر EMC حسب الموديل مع خيار ملف AC" },
        { label: "الاتصال والربط", value: "جاهز للربط ببروتوكول Modbus RTU / BACnet مع أنظمة BMS وPLC" },
        { label: "التسليم", value: "صندوق IP54/IP55 + ملف بارامترات + مخطط As-Built + ضمان سنة" },
      ],
      configurations: [
        {
          title: "لوحة VFD ممتازة لمحرك واحد حرج",
          capacity: "7.5 – 110 كيلووات · ABB / Schneider",
          description: "مزودة بسكينة فصل مترابطة مع الباب، وحماية متكاملة، وأطراف ربط SCADA/BMS.",
        },
        {
          title: "كابينة متعددة الإنفرترات (بوستر أو AHU)",
          capacity: "2 – 4 إنفرترات · أرضية",
          description: "تغذية من بارة نحاس رئيسية مع قاطع مستقل لكل إنفرتر ومراوح تبريد ونظام مراقبة مركزي.",
        },
      ],
      safetyStandards: [
        "سكينة فصل رئيسية على الباب تمنع الفتح أثناء التغذية الحية.",
        "تنسيق كامل لقيم تيار القصر بين القاطع الرئيسي ودخل الإنفرتر.",
        "اختبار عزل وتسلسل تحكم وتسليم نسخة من إعدادات البرمجة.",
      ],
      faqs: [
        {
          q: "متى يُفضّل اختيار لوحة VFD فئة أولى (ABB/Schneider)؟",
          a: "في خطوط الإنتاج المستمرة 24 ساعة، ومشاريع المقاولات والاعتمادات الاستشارية، وأنظمة التكييف والمباني التي تتطلب ربط BMS.",
        },
        {
          q: "هل يمكن إضافة مسار Bypass احتياطي داخل نفس اللوحة؟",
          a: "نعم، ننفذ لوحات VFD مع مسار Bypass يدوي (DOL أو ستار/دلتا) للطلمبات والمراوح الحيوية.",
        },
      ],
    },
  },
  ats: {
    en: {
      overviewParagraphs: [
        "Automatic Transfer Switch (ATS) panel pricing scales primarily by ampere rating (63A up to 800A+), switching mechanism (interlocked 4-pole AC-3 contactors vs. motorized 4-pole changeover breaker), and Tier 1 vs. Tier 2 components.",
        "Every SH ATS panel is wired for zero cross-feed risk between utility grid and standby diesel generator, featuring mechanical + electrical interlocks, phase sequence/voltage relays, generator auto-start signal, and battery trickle charger.",
      ],
      technicalSpecs: [
        { label: "Ampere Ratings", value: "63 A, 100 A, 160 A, 250 A, 400 A, 630 A, 800 A+" },
        { label: "Switching Device", value: "Dual interlocked 4P contactors or motorized changeover switch" },
        { label: "ATS Controller", value: "Smart digital ATS controller with Auto / Manual / Test modes" },
        { label: "Protection & Charging", value: "Phase/voltage sensing on both sources + 12V/24V battery charger" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Lovato) or Tier 2 (LS / CHINT / Tense)" },
        { label: "Copper Busbars", value: "Electrolytic copper buswork with neutral & earth bars" },
      ],
      configurations: [
        {
          title: "Contactor-Based ATS (Compact / Medium)",
          capacity: "63 A – 250 A · Wall / Floor",
          description: "Mechanically and electrically interlocked 4-pole contactors with smart ATS controller, timers, and generator remote-start output.",
        },
        {
          title: "Motorized Changeover ATS (Heavy Duty)",
          capacity: "250 A – 800 A+ · Floor-Standing",
          description: "4-pole motorized transfer switch or interlocked MCCBs on heavy copper busbars with manual emergency handle and CT metering.",
        },
      ],
      safetyStandards: [
        "Dual mechanical + electrical interlocking prevents utility and generator ever closing simultaneously.",
        "Configurable generator warm-up and cool-down delay timers protect the diesel engine.",
        "Full dual-source transfer simulation test on the workshop bench prior to delivery.",
      ],
      faqs: [
        {
          q: "How do I size an ATS panel from my generator kVA?",
          a: "Multiply three-phase generator kVA by roughly 1.44 to get full-load Amps at 380V (or match your main utility breaker rating, whichever is larger). Share your generator kVA and main breaker size and we size it for you.",
        },
        {
          q: "Do your ATS panels include a battery charger and generator start signal?",
          a: "Yes — automatic start/stop dry contact and a 12V/24V float battery charger are standard options in our ATS builds.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "يتحدد سعر لوحة التحويل التلقائي (ATS) بناءً على الأمبير المقنن (من 63 إلى 800+ أمبير)، وآلية الفصل والتوصيل (كونتاكتورات 4 بول مترابطة أو مفتاح تحول موتوريزد Motorized Changeover)، وفئة الماركات (الأولى أو الثانية).",
        "تُصمّم جميع لوحات ATS في ورشتنا بأمان تام لمنع تلاقي مصدر الشبكة مع المولد، عبر إنترلوك ميكانيكي وكهربائي مزدوج، وحماية فازات وجهد للمصدرين، وإشارة تشغيل ذاتي للمولد، وشاحن بطارية.",
      ],
      technicalSpecs: [
        { label: "السعات القياسية", value: "63، 100، 160، 250، 400، 630، 800+ أمبير" },
        { label: "آلية التحويل", value: "كونتاكتورات 4 بول بإنترلوك أو مفتاح تحول موتوريزد 4 بول" },
        { label: "وحدة التحكم", value: "كنترولر ATS رقمي بأوضاع Auto / Manual / Test" },
        { label: "الحماية والشحن", value: "مراقبة جهد وفازات الشبكة والمولد + شاحن بطارية 12/24 فولت" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Lovato) أو فئة 2 (LS / CHINT / Tense)" },
        { label: "البارات", value: "بارات نحاس معزولة بالألوان مع بارة نيوترال وأرضي" },
      ],
      configurations: [
        {
          title: "لوحة ATS بكونتاكتورات مترابطة",
          capacity: "63 – 250 أمبير · حائطية / أرضية",
          description: "حل عملي واقتصادي للمصانع المتوسطة والمزارع والمباني مع وحدة تحكم ATS وشاحن بطارية.",
        },
        {
          title: "لوحة ATS بمفتاح موتوريزد ثقيل",
          capacity: "250 – 800+ أمبير · أرضية",
          description: "مفتاح تحول موتوريزد رباعي أو قواطع MCCB مترابطة مع بارات نحاس وذراع تشغيل يدوي للطوارئ.",
        },
      ],
      safetyStandards: [
        "إنترلوك مزدوج (ميكانيكي + كهربائي) يستحيل معه تداخل الشبكة والمولد.",
        "تايمر تسخين وتبريد للمولد لحماية الماكينة من التحميل المفاجئ.",
        "اختبار محاكاة نقل الحمل بين المصدرين في الورشة قبل التسليم.",
      ],
      faqs: [
        {
          q: "كيف أحسب أمبير لوحة ATS المناسب لمولد الديزل؟",
          a: "اضرب قدرة المولد بالـ kVA في 1.44 تقريباً للحصول على الأمبير عند 380 فولت (أو اعتمد سعة القاطع الرئيسي الأكبر). أرسل لنا قدرة المولد ونحسبها لك بدقة.",
        },
        {
          q: "هل تشمل اللوحة شاحن بطارية وإشارة تشغيل المولد؟",
          a: "نعم، تشمل نقطة تلامس لتشغيل وإطفاء المولد تلقائياً مع إمكانية إضافة شاحن بطارية 12/24 فولت.",
        },
      ],
    },
  },
  plc: {
    en: {
      overviewParagraphs: [
        "Custom PLC & HMI automation panels replace complex hardwired relay logic with programmable, fault-logged control for packaging lines, mixers, batching plants, and automated irrigation/fertigation manifolds.",
        "Indicative pricing varies according to I/O count (digital/analog inputs and outputs), PLC and touchscreen HMI brand (Siemens S7-1200, Schneider Modicon, Omron, or Delta DVP), field relays/power supplies, and programming scope.",
      ],
      technicalSpecs: [
        { label: "PLC Platforms", value: "Siemens S7-1200, Schneider Modicon, Omron, or Delta DVP / AS" },
        { label: "HMI Touchscreens", value: "4.3\", 7\", or 10\" industrial color HMI with alarm & recipe screens" },
        { label: "DC Power & Isolation", value: "Mean Well 24V DC PSU, slim opto/relay interface boards" },
        { label: "Signal Conditioning", value: "Analog 4–20mA / 0–10V & PT100/thermocouple modules" },
        { label: "Enclosure Standard", value: "IP54 / IP55 steel cabinet with separate 24VDC and AC ducts" },
        { label: "Software Handover", value: "Commented PLC/HMI project backup + full As-Built I/O schematic" },
      ],
      configurations: [
        {
          title: "Compact Machine / Irrigation PLC Box",
          capacity: "14 – 40 I/O · 7\" HMI",
          description: "24V DC control architecture, DIN-rail terminal blocks, Mean Well PSU, and touchscreen operator interface for single machines or farm manifolds.",
        },
        {
          title: "Multi-Zone Production Line Automation Cabinet",
          capacity: "40 – 160+ I/O · Modbus / Ethernet",
          description: "Modular PLC with analog/high-speed counters, VFD communications, safety E-stop relay, and floor-standing enclosure.",
        },
      ],
      safetyStandards: [
        "Physical and electrical separation between 24V DC PLC I/O and 220/380V AC power circuits.",
        "Every I/O terminal numbered to match both PLC address table and As-Built schematic.",
        "Bench I/O simulation test conducted before shipping to site.",
      ],
      faqs: [
        {
          q: "Do you supply both the panel wiring and the PLC/HMI programming?",
          a: "Yes — we handle hardware build, I/O wiring, and PLC/HMI logic & screen development, or build cleanly from your existing automation program.",
        },
        {
          q: "What drives the price range of a PLC panel?",
          a: "Total I/O count, analog or temperature modules, HMI screen size, Tier 1 (Siemens/Schneider/Omron) vs. Tier 2 (Delta) hardware, and custom programming hours.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تستبدل لوحات الأتمتة بالـ PLC وشاشات اللمس HMI تعقيدات الريليهات التقليدية بنظام تحكم قابل للبرمجة وتسجيل الأعطال لخطوط التعبئة والتغليف والخلط ومحطات الري والتسميد الذكي.",
        "يتفاوت السعر وفق عدد نقاط الدخل والخرج (Digital & Analog I/O)، وماركة الـ PLC والشاشة (Siemens / Schneider / Omron أو Delta)، ومجهود البرمجة وعدد الريليهات ومغذيات 24 فولت.",
      ],
      technicalSpecs: [
        { label: "منصات PLC", value: "Siemens S7-1200 أو Schneider Modicon أو Omron أو Delta DVP" },
        { label: "شاشات التشغيل HMI", value: "شاشات لمس 4.3 أو 7 أو 10 بوصة لعرض الأعطال والوصفات" },
        { label: "التغذية والعزل", value: "باور سبلاي Mean Well 24VDC مع قواعد ريلاي عازلة لكل خرج" },
        { label: "إشارات القياس", value: "مداخل تماثلية 4–20mA / 0–10V وحساسات حرارة PT100" },
        { label: "معيار التجميع", value: "فصل مجاري 24VDC عن كابلات القوى مع ترقيم مطابق لعناوين PLC" },
        { label: "التسليم البرمجي", value: "نسخة البرنامج الموثقة + مخطط I/O كامل + ضمان تجميع سنة" },
      ],
      configurations: [
        {
          title: "لوحة PLC مدمجة لماكينة أو شبكة ري",
          capacity: "14 – 40 نقطة I/O · شاشة 7 بوصة",
          description: "تجميع مرتب بباور سبلاي 24VDC وروزيطات مرقمة وشاشة تحكم للماكينات الفردية أو محابس التسميد.",
        },
        {
          title: "كابينة أتمتة لخط إنتاج كامل",
          capacity: "40 – 160+ نقطة I/O · Modbus / Ethernet",
          description: "وحدات توسعة تماثلية وسريعة، ربط شبكي بالإنفرترات، ودوائر إيقاف طوارئ أمان.",
        },
      ],
      safetyStandards: [
        "فصل كامل بين دوائر التيار المستمر الحساسة 24VDC ودوائر الجهد المتردد.",
        "مطابقة ترقيم الأسلاك والروزيتات مع جدول عناوين الـ PLC في المخطط.",
        "محاكاة واختبار جميع نقاط الدخل والخرج على البنش قبل التسليم.",
      ],
      faqs: [
        {
          q: "هل تقومون بتصميم وتجميع اللوحة أم بالبرمجة أيضاً؟",
          a: "نقدم الخدمة كاملة: التصميم والتجميع والبرمجة وتطوير شاشة HMI، أو التجميع فقط وفق برنامجك ومخططاتك المعتمدة.",
        },
        {
          q: "ما الذي يحدد سعر لوحة PLC؟",
          a: "عدد نقاط الدخل والخرج، وجود كروت أنالوج أو حرارة، مقاس شاشة اللمس، الماركة المطلوبة (Delta أم Siemens/Schneider)، وحجم البرمجة.",
        },
      ],
    },
  },
  "distribution-mdb": {
    en: {
      overviewParagraphs: [
        "Main Distribution Boards (MDB) handle the primary incoming supply from the utility transformer or main generator ATS and distribute protected power to factory zones and sub-boards. Cost depends mainly on incoming amperage (250A to 1600A+), copper busbar weight, number of outgoing MCCB feeders, and Tier 1 vs. Tier 2 breakers.",
        "We build floor-standing MDBs directly from your Single-Line Diagram (SLD) with sleeved electrolytic copper busbars, torque-marked terminations, digital power analyzers, and printed circuit schedules.",
      ],
      technicalSpecs: [
        { label: "Incoming Rating", value: "250 A, 400 A, 630 A, 800 A, 1250 A, 1600 A+ (MCCB / ACB)" },
        { label: "Busbar System", value: "Electrolytic copper busbars with L1/L2/L3/N/PE sleeves" },
        { label: "Outgoing Feeders", value: "Adjustable thermal-magnetic or electronic MCCBs" },
        { label: "Metering & SPD", value: "3-phase digital multifunction analyzer + surge protection option" },
        { label: "Enclosure Form", value: "2 mm powder-coated floor-standing steel cabinet (IP42 / IP54)" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT)" },
      ],
      configurations: [
        {
          title: "Factory Incoming MDB (250A – 630A)",
          capacity: "Up to 630 A · 6–12 Outgoing MCCBs",
          description: "Single or dual-bay floor cabinet with copper busbars, digital CT analyzer, and labeled outgoing feeders for production workshops.",
        },
        {
          title: "Heavy Industrial MDB (800A – 1600A+)",
          capacity: "800 – 1600 A+ · Compartmentalized",
          description: "ACB or high-kA MCCB incomer, multi-bar copper buswork, phase barriers, surge arrestor, and full metering.",
        },
      ],
      safetyStandards: [
        "Phase-to-phase polycarbonate insulating barriers around main busbar joints.",
        "Dedicated brass/copper neutral and earth bars sized for fault currents.",
        "Megger insulation, phase-sequence, and torque inspection before dispatch.",
      ],
      faqs: [
        {
          q: "Can you quote our MDB directly from a consultant SLD or BOQ?",
          a: "Yes — send the Single-Line Diagram or feeder amp schedule via WhatsApp or the quote form and receive both Economic and Premium price quotes.",
        },
        {
          q: "What determines the price of an MDB?",
          a: "Main breaker ampacity & kA breaking capacity, total copper busbar size, quantity/ratings of outgoing MCCBs, metering/SPD additions, and Tier 1 vs. Tier 2 breakers.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تستقبل لوحة التوزيع الرئيسية (MDB) التغذية الأساسية من محول الكهرباء أو لوحة الـ ATS لتوزيع الأحمال على عنابر المصنع واللوحات الفرعية. يتحدد السعر حسب الأمبير الرئيسي (250 إلى 1600+ أمبير)، ومقاسات بارات النحاس، وعدد قواطع الخرج MCCB، وفئة القواطع.",
        "ننفذ لوحات التوزيع الرئيسية طبقاً للمخطط الأحادي (SLD) مع بارات نحاس إلكتروليتي معزولة، وربط عزم محكم، ومحلل طاقة رقمي، وجدول دوائر واضح في جيب الباب.",
      ],
      technicalSpecs: [
        { label: "نطاق الأمبير الرئيسي", value: "250، 400، 630، 800، 1250، 1600+ أمبير (MCCB / ACB)" },
        { label: "نظام البارات", value: "بارات نحاس إلكتروليتي مكسوة بألوان الفازات والنيوترال والأرضي" },
        { label: "مخارج التغذية", value: "قواطع MCCB حرارية/مغناطيسية أو إلكترونية حسب الحسابات" },
        { label: "القياس والحماية", value: "محلل طاقة رقمي مع محولات تيار CT وخيار مانع صواعق SPD" },
        { label: "الهيكل الخارجي", value: "صاج أرضي سميك مدهون إلكتروستاتيك بدرجة حماية IP42 / IP54" },
        { label: "فئات القواطع", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT)" },
      ],
      configurations: [
        {
          title: "لوحة توزيع رئيسية متوسطة (250–630 أمبير)",
          capacity: "حتى 630 أمبير · 6–12 مخرج MCCB",
          description: "كابينة أرضية ببارات نحاس وعداد رقمي ومغذيات مرقمة للورش والمصانع المتوسطة.",
        },
        {
          title: "لوحة توزيع رئيسية ثقيلة (800–1600+ أمبير)",
          capacity: "800 – 1600+ أمبير · خلايا مقسمة",
          description: "قاطع هوائي ACB أو MCCB بقدرة قطع عالية، بارات نحاس متعددة، وحواجز عزل بين الفازات.",
        },
      ],
      safetyStandards: [
        "حواجز بولي كربونيت عازلة بين الفازات وعند نقاط تجميع البارات.",
        "بارات نحاس مستقلة للنيوترال والأرضي مع علامات ألوان واضحة.",
        "اختبار عزل Megger ومراجعة شد المسامير قبل الخروج من الورشة.",
      ],
      faqs: [
        {
          q: "هل تسعرون لوحة MDB من المخطط الأحادي (SLD) أو المقايسة؟",
          a: "نعم، أرسل المخطط الأحادي أو جدول الأحمال وسنرد بعرض سعر اقتصادي وعرض سعر ممتاز.",
        },
        {
          q: "ما العوامل المؤثرة على سعر لوحة MDB؟",
          a: "أمبير وقدرة قطع القاطع الرئيسي، وزن ومقطع بارات النحاس، عدد وقيم قواطع الخرج، أجهزة القياس، وفئة الماركات.",
        },
      ],
    },
  },
  "distribution-sdb": {
    en: {
      overviewParagraphs: [
        "Sub-Distribution Boards (SDB / DB) organize lighting, socket outlets, HVAC split/package feeds, and workshop branch circuits cleanly down from the main MDB. Cost is governed by outgoing circuit count (12 to 48+ ways), RCCB/RCBO earth-leakage protection, and breaker brand tier.",
        "Every SDB/DB is built with neat DIN-rail comb busbars or ferruled jumpers, clearly typed circuit directories, and separate neutral and earth terminal bars.",
      ],
      technicalSpecs: [
        { label: "Main Incomer", value: "63 A – 250 A (4-Pole Isolator, MCCB, or RCCB)" },
        { label: "Branch Circuits", value: "12, 18, 24, 36, or 48+ ways (1P / 3P MCB & RCBO)" },
        { label: "Earth Leakage", value: "30 mA / 300 mA RCCB or RCBO options for personnel & fire safety" },
        { label: "Enclosure Mounting", value: "Flush or surface wall-mounted IP42 / IP54 steel enclosure" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT)" },
        { label: "Documentation", value: "Typed circuit directory + As-Built schematic inside door" },
      ],
      configurations: [
        {
          title: "Lighting & Socket DB (63A – 100A)",
          capacity: "12 – 24 Ways · Wall-Mounted",
          description: "4-pole main isolator with 30mA RCCB protection for office floors, clinics, and commercial lighting/power zones.",
        },
        {
          title: "Workshop / Factory Floor SDB (125A – 250A)",
          capacity: "24 – 48+ Ways · 3-Phase & 1-Phase",
          description: "MCCB incomer feeding mixed 3-pole machine outlets and 1-pole lighting/utility circuits inside an IP54 dust-protected cabinet.",
        },
      ],
      safetyStandards: [
        "Color-coded phase distribution balanced evenly across L1, L2, and L3.",
        "Insulated ferrules on every stranded conductor and labeled neutral/earth bars.",
        "Continuity and insulation verification before dispatch.",
      ],
      faqs: [
        {
          q: "Do you balance loads across all three phases in SDBs?",
          a: "Yes — unless your SLD specifies exact phase assignments, we balance lighting and socket circuits evenly across L1, L2, and L3.",
        },
        {
          q: "Can I request IP54 dust-tight wall enclosures for factory floors?",
          a: "Yes — we supply IP42 for clean indoor offices and IP54 gasketed steel enclosures for workshops and humid areas.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تنظم لوحات التوزيع الفرعية (SDB / DB) دوائر الإضاءة والبرايز والتكييفات وماكينات الورشة الصغيرة بعد اللوحة الرئيسية. يتحدد السعر حسب عدد الخطوط (من 12 إلى 48+ خط)، وإضافة قواطع التسريب الأرضي (RCCB/RCBO)، وفئة القواطع.",
        "نُجمّع كل لوحة فرعية ببارات مشطية أو وصلات بفيرولات معزولة، وجدول توزيع دوائر مطبوع على الباب، وبارات نيوترال وأرضي منفصلة ومعلّمة.",
      ],
      technicalSpecs: [
        { label: "القاطع الرئيسي", value: "63 إلى 250 أمبير (سكينة فصل رباعية أو MCCB)" },
        { label: "الدوائر الفرعية", value: "12، 18، 24، 36، أو 48+ خط (MCB أحادي وثلاثي)" },
        { label: "حماية التسريب الأرضي", value: "خيار RCCB أو RCBO بحساسية 30mA / 300mA" },
        { label: "التركيب والحماية", value: "حائطية غاطس أو بارز بدرجة حماية IP42 / IP54" },
        { label: "فئات القواطع", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT)" },
        { label: "التوثيق", value: "جدول تعريف الدوائر + مخطط تنفيذي بالباب" },
      ],
      configurations: [
        {
          title: "لوحة إضاءة وبرايز (63–100 أمبير)",
          capacity: "12 – 24 خط · حائطية",
          description: "قاطع رئيسي رباعي مع حماية تسريب أرضي للمكاتب والعيادات والمباني الإدارية.",
        },
        {
          title: "لوحة توزيع فرعية لورشة أو مصنع (125–250 أمبير)",
          capacity: "24 – 48+ خط · 3 فاز و1 فاز",
          description: "قاطع MCCB يغذي مخارج ثلاثية للماكينات وخطوط إنارة وقوى داخل صندوق محكم IP54.",
        },
      ],
      safetyStandards: [
        "توزيع متوازن للأحمال الأحادية على الفازات الثلاث L1 / L2 / L3.",
        "فيرولات معزولة على كافة الأسلاك الشعرية وروزيتات أرضي ونيوترال مرقمة.",
        "فحص استمرارية وعزل قبل الشحن.",
      ],
      faqs: [
        {
          q: "هل يتم اتزان الأحمال على الفازات الثلاث داخل اللوحة الفرعية؟",
          a: "نعم، نوزع دوائر الإضاءة والبرايز بشكل متوازن على الفازات الثلاث ما لم ينص المخطط على توزيع محدد.",
        },
        {
          q: "هل تتوفر لوحات حائطية محكمة ضد الغبار IP54 للمصانع؟",
          a: "نعم، نوفر IP42 للمكاتب الداخلية وصناديق IP54 بجوانات حماية للورش والمواقع الصناعية.",
        },
      ],
    },
  },
  bms: {
    en: {
      overviewParagraphs: [
        "Building Management System (BMS) cabinets bridge HVAC chillers, AHUs, pumps, energy meters, and DDC controllers with clean terminal blocks, 24V AC/DC power distribution, and clearly tagged I/O points.",
        "Prices vary with cabinet dimensions, number of DDC/I/O termination strips, relays, 24V transformers/PSUs, and whether we supply the enclosure & marshalling only or integrate field instrumentation.",
      ],
      technicalSpecs: [
        { label: "Power Architecture", value: "220V AC incomer + 24V AC transformer + Mean Well 24V DC PSU" },
        { label: "I/O Marshalling", value: "Color-coded DIN terminal blocks for AI / AO / DI / DO points" },
        { label: "Interfacing", value: "Slim coupling relays, HOA bypass switches, current switches" },
        { label: "Communications", value: "Shielded RS-485 / BACnet MS/TP & Ethernet patch terminals" },
        { label: "Enclosure Rating", value: "IP54 powder-coated steel cabinet with slotted wiring ducts" },
        { label: "Handover Package", value: "Point-by-point wire numbers + CAD As-Built wiring diagram" },
      ],
      configurations: [
        {
          title: "DDC Marshalling & I/O Panel (AHU / FAHU)",
          capacity: "16 – 64 Points · Wall-Mounted",
          description: "Pre-wired DIN rail space for client DDC controller, 24V AC/DC supplies, interface relays, and labeled field terminals.",
        },
        {
          title: "Chiller Plant / Central Metering BMS Cabinet",
          capacity: "64 – 160+ Points · Floor / Large Wall",
          description: "Multi-controller layout with Modbus energy meter loop, UPS power feed terminals, and complete point schedule documentation.",
        },
      ],
      safetyStandards: [
        "Strict segregation between 220V power, 24V control, and shielded RS-485/sensor cables.",
        "Point-ID wire ferrules matching the BMS point schedule for fast commissioning.",
        "Point-to-point continuity and PSU load verification in our workshop.",
      ],
      faqs: [
        {
          q: "Can we send our DDC controllers for SH to mount and wire inside the BMS cabinet?",
          a: "Yes — we regularly receive contractor-supplied DDC controllers (Honeywell, Siemens, Schneider, Johnson, etc.) and build the full pre-wired cabinet around them.",
        },
        {
          q: "How do you label BMS field terminals?",
          a: "Every terminal and wire is tagged directly to your BMS I/O point schedule (DI/DO/AI/AO + loop tag) so site commissioning takes hours instead of days.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تجمع لوحات إدارة المباني (BMS) توصيلات وحدات التكييف (Chillers / AHU) والطلمبات والعدادات مع وحدات التحكم DDC عبر روزيتات مرقّمة ومغذيات 24 فولت متردد ومستمر ونقاط ربط معزولة.",
        "يعتمد السعر على مقاس الكابينة، وعدد نقاط الـ I/O (رقمية وتماثلية)، وعدد الريليهات ومغذيات 24 فولت، وما إذا كانت اللوحة للتجميع والربط فقط أم مع توريد الملحقات.",
      ],
      technicalSpecs: [
        { label: "تغذية الكنترول", value: "دخل 220 فولت + محول 24VAC + باور سبلاي Mean Well 24VDC" },
        { label: "تنظيم النقاط I/O", value: "روزيتات DIN مرقّمة ومقسمة حسب AI / AO / DI / DO" },
        { label: "العزل والتشغيل", value: "ريليهات ربط رفيعة + مفاتيح HOA للتجاوز اليدوي" },
        { label: "شبكة الاتصال", value: "أطراف محمية لكابلات RS-485 / BACnet MS/TP وإيثرنت" },
        { label: "الصندوق", value: "صاج مدهون IP54 بمجارٍ منظمة وفواصل مسارات" },
        { label: "التسليم", value: "ترقيم مطابق لجدول نقاط BMS + مخطط As-Built كامل" },
      ],
      configurations: [
        {
          title: "لوحة BMS لوحدة مناولة هواء (AHU / FAHU)",
          capacity: "16 – 64 نقطة · حائطية",
          description: "مساحة مجهزة لتركيب وحدة DDC مع تغذية 24 فولت وريليهات الربط وروزيتات الحقل.",
        },
        {
          title: "كابينة BMS مركزية لمحطة تشيلرات أو عدادات",
          capacity: "64 – 160+ نقطة · كبيرة",
          description: "تجميع متعدد الوحدات مع حلقة اتصال Modbus للعدادات ومدخل UPS وتوثيق كامل للنقاط.",
        },
      ],
      safetyStandards: [
        "فصل كامل بين كابلات 220 فولت وتغذية 24 فولت وكابلات الإشارات والشبكة.",
        "ترقيم الأسلاك والروزيتات برمز النقطة في جدول الـ BMS لتسريع التشغيل بالموقع.",
        "اختبار استمرارية نقطة بنقطة وفحص جهود 24 فولت قبل التسليم.",
      ],
      faqs: [
        {
          q: "هل يمكننا إرسال وحدات الـ DDC الخاصة بنا لتتولى SH تجميع اللوحة وتوصيلها؟",
          a: "نعم، نستلم وحدات الـ DDC من المقاول (مثل Honeywell أو Siemens أو Schneider أو Johnson) وننفذ اللوحة والتوصيلات بالكامل حولها.",
        },
        {
          q: "كيف يتم ترقيم روزيتات نقاط الحقل في لوحات BMS؟",
          a: "يُرقّم كل سلك وروزيتة طبقاً لجدول النقاط المعتمد (DI/DO/AI/AO) لتسهيل الاختبار والتشغيل الميداني.",
        },
      ],
    },
  },
  "fire-alarm": {
    en: {
      overviewParagraphs: [
        "Fire alarm interface and contractor auxiliary cabinets coordinate FACP dry-contact signals with HVAC damper shutdowns, elevator recall, smoke-exhaust fans, and pump status monitoring.",
        "Pricing depends on the number of supervised/interfacing relay channels, 24V DC battery-backed power supply requirements, door indicators, and steel enclosure finish (RAL 3000 red or standard RAL 7035).",
      ],
      technicalSpecs: [
        { label: "Interface Channels", value: "4 to 24+ dry-contact / 24V DC relay interface loops" },
        { label: "Power & Backup", value: "24V DC supervised power / dual-feed terminals per design" },
        { label: "Indicator Doors", value: "Alarm / Fault / Power / Zone pilot LEDs + lamp-test button" },
        { label: "Terminations", value: "Separated high-visibility red/orange numbered terminal blocks" },
        { label: "Enclosure Finish", value: "IP54 powder-coated steel (RAL 3000 Fire Red or RAL 7035)" },
        { label: "Documentation", value: "Point-to-point interface matrix + As-Built schematic" },
      ],
      configurations: [
        {
          title: "HVAC & Damper Shutdown Interface Box",
          capacity: "4 – 12 Relay Channels · IP54",
          description: "Receives fire alarm dry contacts and drops AHU/FAHU starters or triggers motorized smoke dampers cleanly.",
        },
        {
          title: "Fire System Monitoring & Aux Panel",
          capacity: "12 – 24+ Channels · Red RAL 3000",
          description: "Consolidates pump-run, tamper switch, flow switch, and elevator recall relays with clear door indication lamps.",
        },
      ],
      safetyStandards: [
        "Clear separation between 24V DC fire-alarm interface circuits and 220V/380V shutdown leads.",
        "Every relay base, wire marker, and terminal block labeled with loop/zone reference.",
        "Shop bench functional trigger test across all relay channels prior to handover.",
      ],
      faqs: [
        {
          q: "Do you supply standalone addressable FACP boards or interface/auxiliary cabinets?",
          a: "We assemble fire alarm interface, HVAC shutdown, and status-monitoring relay cabinets (or mount contractor-supplied modules) wired neatly to your project matrix.",
        },
        {
          q: "Can we request RAL 3000 red powder-coated enclosures?",
          a: "Yes — fire red (RAL 3000) or standard industrial gray (RAL 7035) enclosures are both available.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تربط لوحات واجهة إنذار الحريق والمساعدات إشارات لوحة الإنذار (FACP) بفصل وحدات التكييف (AHU) وإغلاق مخمدات الحريق واستدعاء المصاعد ومراقبة حالة طلمبات الحريق.",
        "يتحدد السعر بعدد قنوات الربط والريليهات، ومتطلبات تغذية 24VDC الاحتياطية، ومؤشرات البيان على الباب، ولون الصندوق (أحمر RAL 3000 أو رمادي قياسي).",
      ],
      technicalSpecs: [
        { label: "قنوات الربط", value: "4 إلى 24+ قناة ريلاي عزل جاف / 24VDC" },
        { label: "التغذية", value: "أطراف تغذية 24 فولت مع خيار بطارية احتياطية حسب التصميم" },
        { label: "بيان الباب", value: "لمبات بيان حريق / عطل / تغذية + زر اختبار لمبات" },
        { label: "الروزيتات", value: "روزيتات منفصلة مرقّمة بوضوح للربط بين الإنذار والـ MEP" },
        { label: "الصندوق", value: "صاج مدهون IP54 (أحمر RAL 3000 أو رمادي RAL 7035)" },
        { label: "التسليم", value: "مصفوفة ربط مرقّمة + مخطط As-Built داخل الباب" },
      ],
      configurations: [
        {
          title: "لوحة واجهة فصل التكييف والمخمدات",
          capacity: "4 – 12 قناة ريلاي · IP54",
          description: "تستقبل إشارة الحريق لفصل وحدات المناولة وتشغيل مراوح سحب الدخان ومخمدات الحريق.",
        },
        {
          title: "لوحة تجميع مراقبة وإشارات الحريق",
          capacity: "12 – 24+ قناة · أحمر RAL 3000",
          description: "تجمع إشارات التشغيل والتدفق والـ Tamper واستدعاء المصاعد مع لمبات بيان واضحة على الباب.",
        },
      ],
      safetyStandards: [
        "عزل كامل بين دوائر إنذار 24VDC وأسلاك فصل القوى 220/380 فولت.",
        "ترقيم كل قاعدة ريلاي وسلك وروزيتة برمز المنطقة والدائرة.",
        "اختبار استجابة عملي لكل قناة ريلاي في الورشة قبل التسليم.",
      ],
      faqs: [
        {
          q: "هل تنفذون لوحات ربط الإنذار مع التكييف والمصاعد للمقاولين؟",
          a: "نعم، نجمع لوحات واجهة الإنذار والربط مع أنظمة الـ MEP أو نجهز التجميع حول وحدات المقاول حسب جدول الربط المعتمد.",
        },
        {
          q: "هل تتوفر اللوحة بدهان أحمر خاص بأنظمة الحريق؟",
          a: "نعم، يتوفر الدهان الإلكتروستاتيك الأحمر RAL 3000 أو الرمادي الصناعي حسب مواصفات المشروع.",
        },
      ],
    },
  },
  firefighting: {
    en: {
      overviewParagraphs: [
        "Firefighting pump control panels coordinate Jockey pump pressure maintenance, Main Electric fire pump startup (DOL or Star/Delta), and Diesel pump status/alarm interfaces inside a heavy-duty RAL 3000 red enclosure.",
        "Pricing scales with main electric pump HP/kW, Jockey pump power, pressure-switch manifold layout, and Tier 1 vs. Tier 2 switchgear selection.",
      ],
      technicalSpecs: [
        { label: "Jockey Pump Control", value: "DOL starter with Auto/Off/Manual + pressure switch terminals" },
        { label: "Main Electric Pump", value: "DOL or Star/Delta (15–100+ HP) with locked-rotor / manual run" },
        { label: "Alarm & Monitoring", value: "Pump Run, Phase Failure, Low Pressure & System Fault indicators" },
        { label: "Enclosure Finish", value: "RAL 3000 Fire Red IP54/IP55 steel cabinet with heavy-duty lock" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Siemens) or Tier 2 (LS / CHINT)" },
        { label: "Documentation", value: "Full As-Built schematic, terminal schedule & 1-year warranty" },
      ],
      configurations: [
        {
          title: "Jockey + Main Electric Pump Panel",
          capacity: "Jockey 2–5.5 HP + Main 15–75 HP",
          description: "Combined or dual-bay fire pump controller with dedicated pressure switch inputs, Auto/Manual selectors, and FACP dry contacts.",
        },
        {
          title: "Full Fire Pump Room Suite (Jockey + Electric + Diesel Interface)",
          capacity: "Custom kW · Floor-Standing RAL 3000",
          description: "Separate interlocked compartments with remote monitoring contacts, battery charger interface, and high-visibility pilot lamps.",
        },
      ],
      safetyStandards: [
        "Phase-sequence/failure monitoring and dedicated manual emergency start capability.",
        "Torque-checked copper power wiring and heat-numbered control ferrules.",
        "Complete sequence & pressure-switch simulation test prior to delivery.",
      ],
      faqs: [
        {
          q: "What details do you need to quote a firefighting pump panel?",
          a: "Jockey pump HP/kW, Main Electric pump HP/kW, starting method (DOL or Star/Delta), whether a Diesel pump monitoring interface is needed, and preferred brand tier.",
        },
        {
          q: "Do your firefighting panels include dry contacts for the building FACP / BMS?",
          a: "Yes — Pump Running, Phase Failure, and Common Fault dry-contact terminals are standard for fire alarm and BMS tie-in.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تتحكم لوحات مكافحة الحريق في طلمبة الجوكي (Jockey) للحفاظ على ضغط الشبكة، والطلمبة الكهربائية الرئيسية (DOL أو ستار/دلتا)، وواجهة مراقبة وإنذار الطلمبة الديزل داخل كابينة حمراء RAL 3000.",
        "يتفاوت السعر وفق قدرة الطلمبة الرئيسية بالحصان، وقدرة طلمبة الجوكي، وعدد مفاتيح الضغط والإشارات، واختيار الفئة الأولى أو الثانية.",
      ],
      technicalSpecs: [
        { label: "تحكم طلمبة الجوكي", value: "تشغيل مباشر DOL مع سلكتر Auto/Off/Manual ومدخل مفتاح ضغط" },
        { label: "الطلمبة الكهربائية الرئيسية", value: "DOL أو ستار/دلتا (15 إلى 100+ حصان) مع تشغيل يدوي طارئ" },
        { label: "الإنذار والمراقبة", value: "لمبات ومخارج جافة لحالة التشغيل وسقوط الفاز والعطل العام" },
        { label: "الصندوق", value: "صاج مدهون أحمر RAL 3000 بدرجة حماية IP54/IP55" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Siemens) أو فئة 2 (LS / CHINT)" },
        { label: "التسليم", value: "مخطط As-Built + جدول أطراف الربط + ضمان تجميع لسنة" },
      ],
      configurations: [
        {
          title: "لوحة طلمبة جوكي + طلمبة كهرباء رئيسية",
          capacity: "جوكي 2–5.5 حصان + رئيسية 15–75 حصان",
          description: "تحكم مستقل لكل طلمبة مع مداخل مفاتيح الضغط ومخارج ربط جافة بلوحة إنذار الحريق.",
        },
        {
          title: "منظومة غرفة طلمبات كاملة (جوكي + كهرباء + واجهة ديزل)",
          capacity: "قدرات مخصصة · كابينة أرضية RAL 3000",
          description: "أبواب وخلايا مستقلة مع مراقبة شاملة، وأطراف ربط BMS/FACP، ولمبات بيان عالية الوضوح.",
        },
      ],
      safetyStandards: [
        "مراقبة مستمرة للفازات والجهد مع إمكانية التشغيل اليدوي المباشر عند الطوارئ.",
        "أسلاك باور وبسبارات محسوبة مع فيرولات مرقّمة على كل نهاية.",
        "محاكاة كاملة لإشارات مفاتيح الضغط وتشغيل الطلمبات قبل الشحن.",
      ],
      faqs: [
        {
          q: "ما البيانات المطلوبة لتسعير لوحة طلمبات مكافحة الحريق؟",
          a: "قدرة طلمبة الجوكي، وقدرة الطلمبة الكهربائية الرئيسية، وطريقة البدء (DOL أو ستار/دلتا)، وهل يوجد ربط لطلمبة ديزل، وفئة الماركات.",
        },
        {
          q: "هل تحتوي اللوحة على نقاط جافة للربط مع لوحة إنذار الحريق أو BMS؟",
          a: "نعم، نوفر نقاط تلامس جافة قياسية لإشارات التشغيل والأعطال وسقوط الفازات للربط المباشر.",
        },
      ],
    },
  },
  pfc: {
    en: {
      overviewParagraphs: [
        "Power Factor Correction (PFC) capacitor bank panels eliminate reactive-power utility surcharges on Egyptian industrial electricity bills while freeing transformer capacity. Total price is driven by total kVAR rating (25 to 300+ kVAR), number of switching steps, detuned reactors (when VFDs/harmonics are present), and capacitor/contactor brand.",
        "Every SH PFC cabinet uses capacitor-duty contactors (with pre-charge damping resistors), smart 6- to 12-step PFC regulators, HRC fuse/MCB protection per step, and forced cooling fans.",
      ],
      technicalSpecs: [
        { label: "Bank Capacity", value: "25, 50, 75, 100, 150, 200, 300+ kVAR (400V / 440V)" },
        { label: "Switching Steps", value: "4, 6, 8, or 12 automated stages via digital PFC controller" },
        { label: "Step Contactors", value: "Dedicated capacitor-duty contactors with damping resistors" },
        { label: "Protection & Cooling", value: "Per-step HRC fuse/MCCB + thermostat-controlled exhaust fans" },
        { label: "Harmonic Option", value: "7% or 14% detuned reactors for VFD / nonlinear plant loads" },
        { label: "Brand Tiers", value: "Tier 1 (Schneider / ABB / Lovato) or Tier 2 (LS / CHINT / Tense)" },
      ],
      configurations: [
        {
          title: "Standard Automatic PFC Bank (25 – 100 kVAR)",
          capacity: "4 – 8 Steps · Wall or Floor",
          description: "Ideal for workshops, garment factories, and medium plants with inductive motor loads and minimal VFD harmonics.",
        },
        {
          title: "Detuned Harmonic PFC Cabinet (100 – 300+ kVAR)",
          capacity: "8 – 12 Steps · 7% Detuned Reactors",
          description: "Designed for plants running heavy VFD, DC drive, or welding loads to prevent capacitor resonance and premature bulging.",
        },
      ],
      safetyStandards: [
        "3-minute discharge delay programmed in the PFC regulator prevents closing into charged cans.",
        "High-temperature wiring, spacing between capacitor cans, and forced airflow management.",
        "Step-by-step controller relay test and Megger verification before dispatch.",
      ],
      faqs: [
        {
          q: "How do I know how many kVAR my factory needs?",
          a: "Send us a clear photo of your recent electricity utility bill (showing kWh, kVARh, or current Power Factor) or your transformer kVA, and we calculate the required kVAR bank.",
        },
        {
          q: "When do I need detuned reactors in a PFC panel?",
          a: "If more than 20–25% of your factory load comes from VFDs, UPS systems, or welding/rectifier equipment, 7% detuned reactors protect capacitors from harmonic overheating.",
        },
      ],
    },
    ar: {
      overviewParagraphs: [
        "تلغي لوحة تحسين معامل القدرة (PFC / بنوك المكثفات) غرامات القدرة غير الفعالة في فواتير كهرباء المصانع بمصر وتخفف الحمل عن المحولات والكابلات. يتحدد السعر بإجمالي القدرة بالـ kVAR (من 25 إلى 300+ kVAR)، وعدد المراحل، وإضافة ملفات خانقة للحماية من التوافقيات، وماركة المكثفات.",
        "نستخدم في SH كونتاكتورات مكثفات مخصصة بمقاومات إخماد، ومنظم رقمي 6 إلى 12 مرحلة، وحماية فيوزات/قواطع لكل مرحلة، ومراوح تبريد إجباري.",
      ],
      technicalSpecs: [
        { label: "قدرة البنك", value: "25، 50، 75، 100، 150، 200، 300+ kVAR (جهد 400/440 فولت)" },
        { label: "عدد المراحل", value: "4 أو 6 أو 8 أو 12 مرحلة تلقائية عبر منظم PFC رقمي" },
        { label: "كونتاكتورات المكثفات", value: "كونتاكتورات مخصصة للمكثفات بمقاومات تقليل تيار الشحن" },
        { label: "الحماية والتهوية", value: "فيوز HRC أو قاطع لكل مرحلة + مراوح سحب بثرموستات" },
        { label: "خيار التوافقيات", value: "ملفات خانقة Detuned 7% أو 14% للمصانع التي بها إنفرترات" },
        { label: "فئات المكونات", value: "فئة 1 (Schneider / ABB / Lovato) أو فئة 2 (LS / CHINT / Tense)" },
      ],
      configurations: [
        {
          title: "بنك مكثفات أوتوماتيك قياسي (25–100 kVAR)",
          capacity: "4 – 8 مراحل · حائطي أو أرضي",
          description: "مناسب للورش ومصانع الملابس والمصانع المتوسطة ذات أحمال المحركات القياسية.",
        },
        {
          title: "بنك مكثفات محمي بملفات توافقيات (100–300+ kVAR)",
          capacity: "8 – 12 مرحلة · ملفات Detuned 7%",
          description: "مصمم للمصانع المعتمدة على الإنفرترات (VFD) أو ماكينات اللحام لمنع رنين التوافقيات وتلف المكثفات.",
        },
      ],
      safetyStandards: [
        "زمن انتظار تفريغ مبرمج في المنظم لمنع إعادة التوصيل قبل تفريغ شحنة المكثف.",
        "تباعد مدروس بين المكثفات وتدفق هواء فعال وأسلاك عالية التحمل.",
        "اختبار تتابع المراحل والعزل قبل التسليم مع مخطط As-Built.",
      ],
      faqs: [
        {
          q: "كيف أعرف سعة الـ kVAR التي يحتاجها مصنعي؟",
          a: "أرسل لنا صورة من فاتورة الكهرباء الأخيرة أو قدرة المحول ومعامل القدرة الحالي، ونحسب لك السعة المطلوبة بدقة.",
        },
        {
          q: "متى أحتاج لإضافة ملفات خانقة (Detuned Reactors) في لوحة المكثفات؟",
          a: "عندما يمثل حمل الإنفرترات أو اللحام أو الـ UPS نسبة مؤثرة من أحمال المصنع لحماية المكثفات من السخونة والانتفاخ.",
        },
      ],
    },
  },
};
