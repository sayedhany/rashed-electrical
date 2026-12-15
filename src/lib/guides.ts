import type { Locale } from "./i18n";
import type { ServiceSlug } from "./services";

export const guideSlugs = [
  "star-delta-vs-soft-starter-vs-vfd",
  "ats-panel-sizing-guide",
  "power-factor-correction-egypt",
  "garment-factory-steam-boiler-guide",
  "tier-1-vs-tier-2-switchgear",
  "mdb-sdb-distribution-board-guide",
  "deep-well-pump-vfd-panel-guide",
  "plc-hmi-automation-panel-guide",
  "bms-and-firefighting-panels-guide",
  "electrical-panel-quality-checklist",
] as const;

export type GuideSlug = (typeof guideSlugs)[number];

export type GuideTable = {
  caption?: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  table?: GuideTable;
};

export type GuideLocaleCopy = {
  category: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  intro: string;
  keyTakeaways: readonly string[];
  sections: readonly GuideSection[];
  faqs: readonly { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
};

export type GuideDef = {
  slug: GuideSlug;
  image: string;
  readingMinutes: number;
  publishedDate: string;
  relatedServices: readonly ServiceSlug[];
  relatedProducts: readonly string[];
  en: GuideLocaleCopy;
  ar: GuideLocaleCopy;
};

export const guides: GuideDef[] = [
  {
    slug: "star-delta-vs-soft-starter-vs-vfd",
    image: "/products/star-delta.jpg",
    readingMinutes: 6,
    publishedDate: "2026-12-15",
    relatedServices: ["motor-panels", "vfd"],
    relatedProducts: ["dol", "star-delta", "soft-starter", "vfd"],
    en: {
      category: "Motor & Pump Starting",
      title: "Star/Delta vs Soft Starter vs VFD: Choosing the Right Motor Panel in Egypt",
      metaTitle: "Star/Delta vs Soft Starter vs VFD Guide | SH Electrical Egypt",
      metaDescription:
        "Practical engineering comparison of DOL, Star/Delta, Soft Starter & VFD panels in Egypt: starting current, water hammer, generator sizing & cost.",
      excerpt:
        "Compare inrush current, torque curves, water hammer protection, generator compatibility, and total panel cost before sizing your next pump or factory motor.",
      intro:
        "Selecting the wrong starter for a 15–100 HP pump or factory motor either blows your initial panel budget or triggers breaker trips, water hammer, and generator stalls on site. Here is how our Gesr El Suez workshop helps Egyptian contractors choose between DOL, Star/Delta, Soft Starter, and VFD panels.",
      keyTakeaways: [
        "DOL fits motors up to 10 HP (7.5 kW) on strong utility feeds where full-voltage inrush is acceptable.",
        "Star/Delta cuts starting current to ~33% at low cost, but creates a mechanical transition spike and requires 6 motor leads.",
        "Soft Starters give smooth voltage ramping and soft-stop to eliminate pump water hammer without changing running speed.",
        "VFDs provide full speed control, maximum energy savings on variable-flow pumps, and the lowest generator starting kVA.",
      ],
      sections: [
        {
          id: "comparison",
          heading: "1. Side-by-side electrical and mechanical comparison",
          paragraphs: [
            "Every starting method trades upfront switchgear cost against starting current, mechanical shock, and speed flexibility. The matrix below summarizes typical Egyptian 380V 50Hz industrial applications.",
          ],
          table: {
            headers: ["Parameter", "DOL", "Star / Delta", "Soft Starter", "VFD (Inverter)"],
            rows: [
              ["Typical Motor Range", "1 – 10 HP", "10 – 100 HP", "15 – 150 HP+", "2 – 160 kW+"],
              ["Starting Current", "600% – 800% FLA", "~200% – 270% FLA", "200% – 400% (adjustable)", "100% – 150% FLA"],
              ["Motor Leads Required", "3 leads", "6 leads (Delta motor)", "3 leads", "3 leads"],
              ["Soft-Stop (Water Hammer)", "No", "No", "Yes (built-in ramp)", "Yes (controlled decel)"],
              ["Speed Control", "Fixed 50 Hz", "Fixed 50 Hz", "Fixed 50 Hz", "Variable (0–50+ Hz)"],
              ["Relative Panel Budget", "Lowest", "Low – Moderate", "Moderate", "Moderate – High"],
            ],
          },
        },
        {
          id: "when-star-delta",
          heading: "2. When Star/Delta is still the smartest industrial choice",
          paragraphs: [
            "For standard 15–75 HP air compressors, centrifugal blowers, and constant-flow factory machines running on solid utility transformers, Star/Delta remains unbeatable on upfront EGP cost and field repairability. Any site electrician can test three contactors and a Star/Delta timer.",
            "However, Star/Delta requires a 6-terminal motor rated for 380V/400V in Delta connection. Always inspect the motor terminal box before ordering.",
          ],
          bullets: [
            "Ensure mechanical and electrical interlocking between Star and Delta contactors.",
            "Use a Star/Delta timer with 50–100 ms changeover dead time to prevent phase-to-phase shorting.",
            "Set the thermal overload relay to 0.58 × nameplate FLA if installed inside the Delta branch.",
          ],
        },
        {
          id: "when-soft-vs-vfd",
          heading: "3. Soft Starter vs VFD for pumps, deep wells, and generators",
          paragraphs: [
            "If your motor drives a vertical submersible pump or long rising main, sudden stop causes violent check-valve slam (water hammer). A Soft Starter solves both start shock and soft-stop at roughly half the cost of a large VFD — and requires only 3 motor leads.",
            "Choose a VFD panel when flow or pressure varies throughout the day (booster sets, chilled-water pumps, irrigation pivots, extruders), or when running off a diesel generator where keeping starting current near 100–130% FLA prevents genset stalling.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can SH quote both Star/Delta and Soft Starter or VFD for the same motor?",
          a: "Yes. Share your motor HP/kW and application in our quote form, and we can price Economic and Premium tiers or compare Star/Delta vs. Soft Starter / VFD side by side.",
        },
        {
          q: "Does a VFD save electricity on deep-well pumps?",
          a: "Only when you actually reduce speed/flow during part-load hours or regulate constant pressure. At continuous 50 Hz full speed, a VFD adds minor inverter losses (~2–3%), though it dramatically protects the pump and generator at start.",
        },
        {
          q: "Can a 3-lead submersible pump use a Star/Delta panel?",
          a: "No — unless the pump drops 6 leads to the surface. 3-lead submersible pumps must use DOL (small HP), Soft Starter, or VFD.",
        },
      ],
      ctaTitle: "Need a side-by-side quote for your motor or pump?",
      ctaBody: "Send motor HP/kW and site supply details to compare Economic and Premium starter options.",
    },
    ar: {
      category: "تشغيل المحركات والطلمبات",
      title: "الفرق بين ستار/دلتا والسوفت ستارتر والـ VFD: كيف تختار لوحة المحرك الأنسب في مصر؟",
      metaTitle: "مقارنة ستار دلتا وسوفت ستارتر وVFD | دليل هندسي — SH",
      metaDescription:
        "مقارنة عملية بين لوحات DOL وستار/دلتا وسوفت ستارتر وVFD في مصر: تيار البدء، المطرقة المائية، المولدات، والتكلفة.",
      excerpt:
        "قارن تيار الإقلاع، حماية المواسير من المطرقة المائية، التوافق مع مولدات الديزل، والتكلفة الإجمالية قبل طلب لوحة المحرك أو الطلمبة.",
      intro:
        "اختيار طريقة التشغيل غير المناسبة لمحرك 15 إلى 100 حصان إما يرفع ميزانية المشروع دون داعٍ أو يسبب سقوط القواطع وتلف المواسير وتوقف المولد عند البدء. في هذا الدليل نلخص معايير الاختيار التي نعتمدها في ورشة SH بجسر السويس.",
      keyTakeaways: [
        "التشغيل المباشر DOL مناسب حتى 10 حصان على تغذية شبكة قوية.",
        "لوحة ستار/دلتا تخفض تيار البدء لنحو الثلث بأقل تكلفة لكنها تتطلب محرك 6 أطراف.",
        "السوفت ستارتر يوفر إقلاعاً وإيقافاً ناعماً يمنع المطرقة المائية في الطلمبات دون تغيير السرعة.",
        "الإنفرتر VFD يوفر تحكماً كاملاً بالسرعة والضغط، وتوفيراً للطاقة في الأحمال المتغيرة، وأقل سحب تيار عند المولد.",
      ],
      sections: [
        {
          id: "comparison",
          heading: "1. مقارنة فنية واقتصادية بين طرق التشغيل الأربع",
          paragraphs: [
            "يوضح الجدول التالي الفروق الأساسية عند جهد 380 فولت / 50 هرتز في المصانع ومحطات المياه بمصر:",
          ],
          table: {
            headers: ["المعيار", "DOL مباشر", "ستار / دلتا", "سوفت ستارتر", "إنفرتر VFD"],
            rows: [
              ["نطاق القدرة المعتاد", "1 – 10 حصان", "10 – 100 حصان", "15 – 150+ حصان", "2 – 160+ كيلووات"],
              ["تيار البدء", "600% – 800%", "~200% – 270%", "200% – 400% قابل للضبط", "100% – 150%"],
              ["عدد كابلات المحرك", "3 أطراف", "6 أطراف (دلتا 380V)", "3 أطراف", "3 أطراف"],
              ["إيقاف ناعم (Water Hammer)", "لا", "لا", "نعم", "نعم"],
              ["التحكم في السرعة", "ثابتة 50Hz", "ثابتة 50Hz", "ثابتة 50Hz", "متغيرة (0–50+ Hz)"],
              ["الميزانية النسبية", "الأقل", "اقتصادية", "متوسطة", "متوسطة – أعلى"],
            ],
          },
        },
        {
          id: "when-star-delta",
          heading: "2. متى تكون لوحة ستار/دلتا هي الخيار العملي الأفضل؟",
          paragraphs: [
            "في الضواغط والمراوح والماكينات ذات العزم الثابت من 15 إلى 75 حصان على شبكة كهرباء مستقرة، تظل لوحة ستار/دلتا الأكثر توفيراً وسهولة في الصيانة، حيث يتعامل معها أي فني كهرباء بسهولة.",
            "يجب التأكد دائماً من أن المحرك يدعم التوصيل دلتا على 380 فولت وأن له 6 أطراف في الروزيتة.",
          ],
          bullets: [
            "تطبيق إنترلوك ميكانيكي وكهربائي بين كونتاكتور الستار والدلتا.",
            "ضبط زمن الانتقال في التايمر (50–100 مللي ثانية) لتلافي القصر اللحظي.",
            "ضبط الأوفرلود على 0.58 من أمبير المحرك إذا رُكّب في فرع الدلتا.",
          ],
        },
        {
          id: "when-soft-vs-vfd",
          heading: "3. متى تختار السوفت ستارتر ومتى تختار VFD؟",
          paragraphs: [
            "في طلمبات الآبار العميقة وخطوط الطرد الرأسية، يسبب التوقف المفاجئ ضربة مائية تكسر المواسير أو صمامات عدم الرجوع. يعالج السوفت ستارتر هذه المشكلة بميزة الإيقاف الناعم وتوصيل 3 كابلات فقط.",
            "أما الـ VFD فيُفضّل عندما يتغير الاحتياج للتدفق أو الضغط (محطات البوستر، الري الحديث، التكييف) أو عند التغذية من مولد ديزل محدود القدرة لتفادي هبوط الجهد لحظة الإقلاع.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن الحصول على عرض سعر مقارنة بين ستار/دلتا والسوفت ستارتر لنفس المحرك؟",
          a: "نعم، اذكر قدرة المحرك ونوع الطلمبة أو الماكينة في طلب المقايسة ونرسل لك الخيارات المتاحة بفئتين (اقتصادي وممتاز).",
        },
        {
          q: "هل يوفر الـ VFD كهرباء إذا كانت الطلمبة تعمل بسرعة كاملة طوال الوقت؟",
          a: "التوفير الحقيقي يتحقق عند خفض السرعة في أوقات قلة السحب أو العمل بضغط ثابت PID؛ أما عند 50 هرتز كاملة ففائدة الـ VFD الأساسية هي حماية المحرك والمولد والتشغيل الناعم.",
        },
        {
          q: "هل تعمل طلمبة الغاطس ذات الـ 3 أطراف على لوحة ستار/دلتا؟",
          a: "لا، الطلمبات ذات الكابل الثلاثي فقط تعمل بـ DOL للقدرات الصغيرة أو سوفت ستارتر أو إنفرتر VFD.",
        },
      ],
      ctaTitle: "هل تريد مقارنة أسعار لوحات المحركات لمشروعك؟",
      ctaBody: "أرسل قدرة المحرك ونوع التغذية لنجهز لك مقايسة اقتصادية وممتازة.",
    },
  },
  {
    slug: "ats-panel-sizing-guide",
    image: "/products/ats.jpg",
    readingMinutes: 6,
    publishedDate: "2026-12-15",
    relatedServices: ["ats", "distribution"],
    relatedProducts: ["ats", "distribution-mdb"],
    en: {
      category: "Generator & Backup Power",
      title: "How to Size an ATS Panel in Egypt (63A–800A+, 4-Pole vs 3-Pole, Interlocks)",
      metaTitle: "ATS Panel Sizing Guide Egypt | Generator Transfer — SH",
      metaDescription:
        "Complete engineering guide to sizing ATS automatic transfer switch panels from generator kVA, 3P vs 4P switching & dual interlocks in Egypt.",
      excerpt:
        "Convert generator kVA to panel Amps, decide between interlocked contactors and motorized changeover breakers, and avoid dangerous back-feed errors.",
      intro:
        "An undersized or poorly interlocked Automatic Transfer Switch (ATS) can weld contacts under load or back-feed generator power into the utility transformer. Use this workshop guide to size your ATS panel accurately before requesting a quote.",
      keyTakeaways: [
        "At 380V 3-phase, full-load generator Amps ≈ kVA × 1.44 (or match your main utility breaker rating).",
        "Always use 4-Pole switching when generator and utility neutrals must remain isolated (e.g., RCD/earth-fault schemes).",
        "Contactor ATS fits 63A–250A compact builds; motorized changeover switches excel at 250A–800A+.",
        "Mechanical + electrical interlocking plus warm-up/cool-down timers are mandatory for reliable diesel generator operation.",
      ],
      sections: [
        {
          id: "kva-to-amps",
          heading: "1. Converting generator kVA to ATS ampere frame size",
          paragraphs: [
            "Because utility power and diesel generators alternate on the same busbar, your ATS switching frame must handle the larger of either your utility main breaker or the generator rated output current.",
          ],
          table: {
            headers: ["Generator Rating (kVA)", "Full Load Amps @ 380V", "Recommended ATS Frame", "Typical Topology"],
            rows: [
              ["30 – 45 kVA", "43 – 65 A", "63 A / 100 A", "Interlocked 4P Contactors"],
              ["60 – 100 kVA", "86 – 144 A", "125 A / 160 A", "4P Contactors or Changeover"],
              ["125 – 160 kVA", "180 – 230 A", "250 A", "4P Contactors or Motorized Switch"],
              ["200 – 250 kVA", "288 – 360 A", "400 A", "Motorized 4P Changeover Switch"],
              ["300 – 400 kVA", "433 – 577 A", "630 A", "Motorized 4P Changeover / MCCBs"],
              ["500 kVA+", "721 A+", "800 A – 1250 A+", "Motorized MCCB / ACB ATS"],
            ],
          },
        },
        {
          id: "contactor-vs-motorized",
          heading: "2. Interlocked contactors vs motorized changeover switches",
          paragraphs: [
            "Below 250A, dual 4-pole AC-3/AC-1 contactors with mechanical interlock kits offer fast transfer times and cost-effective spare parts availability in Cairo.",
            "From 250A upward, a dedicated 4-pole motorized changeover switch (or motorized interlocked MCCBs) reduces continuous coil power consumption, stays latched mechanically even during zero-voltage blackouts, and includes a manual emergency handle.",
          ],
          bullets: [
            "Zero coil hold power in motorized changeover switches prevents coil hum and heat inside closed rooms.",
            "Every SH ATS panel includes phase-failure & under/over-voltage sensing on both Mains and Generator inputs.",
            "Include a 12V or 24V float battery charger inside the ATS to keep the generator cranking battery healthy.",
          ],
        },
        {
          id: "3p-vs-4p",
          heading: "3. 3-Pole vs 4-Pole ATS switching",
          paragraphs: [
            "In Egypt, 4-pole ATS switching (L1, L2, L3 + Neutral) is best practice whenever your main distribution board uses earth-leakage protection (RCCB/RCBO) or when local utility rules forbid paralleling utility and generator neutrals.",
          ],
        },
      ],
      faqs: [
        {
          q: "What happens if the utility phase reverses or drops one phase?",
          a: "Our ATS controller monitors all 3 phases for voltage limits, phase loss, and phase sequence. If Mains goes out of tolerance, the ATS starts the generator automatically after a short confirmation delay.",
        },
        {
          q: "Can SH build ATS panels for existing diesel generator dealers?",
          a: "Yes — we supply repeatable 63A–800A+ ATS builds for generator dealers and rental fleets with standardized terminal blocks and As-Built drawings.",
        },
      ],
      ctaTitle: "Sizing an ATS panel for your site or generator?",
      ctaBody: "Share your generator kVA or main breaker amps for Economic and Premium ATS pricing.",
    },
    ar: {
      category: "المولدات والطاقة الاحتياطية",
      title: "دليل حساب واختيار لوحة التحويل التلقائي ATS في مصر (63–800+ أمبير)",
      metaTitle: "دليل حساب واختيار لوحة ATS للمولدات في مصر — SH",
      metaDescription:
        "طريقة حساب أمبير لوحة ATS من قدرة المولد بالـ kVA، والفرق بين الكونتاكتورات والمفتاح الموتوريزد، و3 بول مقابل 4 بول في مصر.",
      excerpt:
        "تعرّف على جدول تحويل قدرة المولد بالـ kVA إلى أمبير اللوحة، ومتى تستخدم الكونتاكتورات أو مفتاح التحول الموتوريزد 4 بول بأمان.",
      intro:
        "اختيار لوحة ATS بأمبير أقل من المطلوب أو بدون إنترلوك محكم يعرّض نقاط التلامس للالتحام أو تداخل مصدر المولد مع شبكة الكهرباء. يوضح هذا الدليل القواعد الهندسية التي نعتمدها عند تصميم لوحات ATS في ورشة SH.",
      keyTakeaways: [
        "عند جهد 380 فولت 3 فاز: أمبير المولد ≈ القدرة بالـ kVA × 1.44 (مع مراعاة سعة قاطع الشبكة الرئيسي).",
        "يفضل التبديل رباعي الأقطاب (4-Pole) لعزل النيوترال ومنع تداخل دوائر التسريب الأرضي.",
        "الكونتاكتورات عملية حتى 250 أمبير؛ ومن 250 إلى 800+ أمبير يفضل المفتاح الموتوريزد.",
        "الإنترلوك الميكانيكي والكهربائي وتايمر تسخين وتبريد المولد عناصر أساسية للسلامة.",
      ],
      sections: [
        {
          id: "kva-to-amps",
          heading: "1. جدول تحويل قدرة المولد (kVA) إلى أمبير لوحة ATS",
          paragraphs: [
            "يجب أن تتحمل لوحة الـ ATS تيار القاطع الرئيسي للشبكة أو تيار المولد الكامل (أيهما أكبر):",
          ],
          table: {
            headers: ["قدرة المولد (kVA)", "التيار عند 380 فولت", "سعة لوحة ATS المقترحة", "الآلية المناسبة"],
            rows: [
              ["30 – 45 kVA", "43 – 65 أمبير", "63 / 100 أمبير", "كونتاكتورات 4 بول بإنترلوك"],
              ["60 – 100 kVA", "86 – 144 أمبير", "125 / 160 أمبير", "كونتاكتورات 4 بول أو موتوريزد"],
              ["125 – 160 kVA", "180 – 230 أمبير", "250 أمبير", "كونتاكتورات أو مفتاح موتوريزد"],
              ["200 – 250 kVA", "288 – 360 أمبير", "400 أمبير", "مفتاح تحول موتوريزد 4 بول"],
              ["300 – 400 kVA", "433 – 577 أمبير", "630 أمبير", "موتوريزد 4 بول / قواطع MCCB"],
              ["500 kVA فأعلى", "721+ أمبير", "800 – 1250+ أمبير", "قواطع MCCB / ACB موتوريزد"],
            ],
          },
        },
        {
          id: "contactor-vs-motorized",
          heading: "2. الكونتاكتورات المترابطة أم المفتاح الموتوريزد؟",
          paragraphs: [
            "حتى 250 أمبير تقدم الكونتاكتورات الرباعية المزودة بإنترلوك ميكانيكي حلاً سريعاً واقتصادياً بقطع غيار متوفرة في السوق المصري.",
            "بدءاً من 250 أمبير فأعلى، يتميز المفتاح الموتوريزد (Motorized Changeover) بثبات ميكانيكي دون سحب تيار مستمر في البوبينة، مع ذراع تشغيل يدوي في حالات الطوارئ.",
          ],
          bullets: [
            "حماية مزدوجة للفازات وانخفاض/ارتفاع الجهد على خطي الشبكة والمولد.",
            "إضافة شاحن بطارية 12/24 فولت داخل اللوحة للحفاظ على جاهزية بطارية المولد.",
            "مؤقتات تسخين المولد قبل التحميل وتبريده بعد عودة الكهرباء.",
          ],
        },
        {
          id: "3p-vs-4p",
          heading: "3. أهمية التبديل رباعي الأقطاب (4-Pole)",
          paragraphs: [
            "فصل النيوترال مع الفازات الثلاث يمنع تيارات المسار المعاكس ويحمي قواطع التسريب الأرضي (RCCB) داخل المباني والمصانع.",
          ],
        },
      ],
      faqs: [
        {
          q: "ماذا يحدث عند سقوط فازة واحدة من شبكة الكهرباء؟",
          a: "يرصد كنترولر الـ ATS جهد وتتابع الفازات الثلاث باستمرار، وعند خروج أي فازة عن النطاق المسموح يبدأ تشغيل المولد وينقل الحمل أوتوماتيكياً.",
        },
        {
          q: "هل توفرون لوحات ATS قياسية لتجار وموزعي مولدات الديزل؟",
          a: "نعم، نجهز لوحات ATS من 63 إلى 800+ أمبير لتجار المولدات بأسلاك مرقّمة وروزيتات واضحة ومخطط As-Built.",
        },
      ],
      ctaTitle: "هل تجهّز موقعاً أو مولد ديزل جديداً؟",
      ctaBody: "أرسل قدرة المولد أو الأمبير المطلوب لنرد عليك بمقايسة ATS اقتصادية وممتازة.",
    },
  },
  {
    slug: "power-factor-correction-egypt",
    image: "/products/pfc.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["pfc", "distribution"],
    relatedProducts: ["pfc", "distribution-mdb"],
    en: {
      category: "Energy Efficiency & Power Quality",
      title: "Power Factor Correction (PFC) in Egypt: Eliminating Factory Utility Penalties",
      metaTitle: "Power Factor Correction (PFC) Guide Egypt | SH Electrical",
      metaDescription:
        "How Egyptian factories eliminate power factor utility penalties with automatic PFC capacitor banks, kVAR sizing & 7% detuned harmonic reactors.",
      excerpt:
        "Understand how reactive power surcharges appear on Egyptian electricity bills, how to size a kVAR capacitor bank, and when detuned reactors are mandatory.",
      intro:
        "Factories running induction motors, compressors, and welders draw reactive power (kVAR) alongside active power (kW). When plant power factor drops below utility thresholds in Egypt, monthly electricity penalties quickly exceed the cost of a properly built capacitor bank.",
      keyTakeaways: [
        "Most Egyptian industrial tariffs penalize monthly average power factor below ~0.90–0.92.",
        "Sizing a PFC panel requires current PF, target PF (usually 0.95–0.98), and active kW demand.",
        "Plants with heavy VFD, UPS, or DC drive loads need 7% detuned reactors to prevent capacitor overheating.",
        "Always use capacitor-duty contactors with pre-charge damping resistors and forced cabinet cooling.",
      ],
      sections: [
        {
          id: "kvar-table",
          heading: "1. Typical kVAR sizing multipliers",
          paragraphs: [
            "Required bank size follows Q = P × (tan φ₁ − tan φ₂). The table below shows practical kVAR needs per 100 kW of plant load to raise power factor to 0.96.",
          ],
          table: {
            headers: ["Existing Power Factor", "Target Power Factor", "Required kVAR per 100 kW", "Recommended Step Resolution"],
            rows: [
              ["0.70", "0.96", "~73 kVAR", "6–8 Steps (10–15 kVAR/step)"],
              ["0.75", "0.96", "~59 kVAR", "6 Steps (10 kVAR/step)"],
              ["0.80", "0.96", "~46 kVAR", "4–6 Steps (5–10 kVAR/step)"],
              ["0.85", "0.96", "~33 kVAR", "4–6 Steps (5–10 kVAR/step)"],
            ],
          },
        },
        {
          id: "detuned-reactors",
          heading: "2. Standard capacitors vs 7% detuned harmonic banks",
          paragraphs: [
            "Standard 400V/440V dry cylindrical capacitors work reliably in plants dominated by DOL/Star-Delta motors. However, if VFDs, rectifiers, or welding machines exceed ~20–25% of transformer load, harmonic currents can resonate with bare capacitors and rupture them.",
            "Adding 7% detuned iron-core reactors shifts the resonant frequency safely below the 5th harmonic (250 Hz), extending capacitor life in modern factories.",
          ],
          bullets: [
            "Place the PFC current transformer (CT) upstream of both plant loads and the capacitor bank.",
            "Allow a 180-second discharge delay in the digital PFC controller before re-switching any step.",
            "Ensure thermostat-controlled exhaust fans keep internal cabinet temperatures cool.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can SH calculate our required kVAR from our electricity bill?",
          a: "Yes. Send a photo of your monthly factory bill (showing kWh, kVARh, or PF) or transformer kVA on WhatsApp and we size the bank for you.",
        },
        {
          q: "What is the typical payback period of a PFC panel in Egypt?",
          a: "For factories paying consistent reactive power surcharges, a properly sized Tier 2 or Tier 1 PFC panel often pays back within months of utility savings.",
        },
      ],
      ctaTitle: "Paying power-factor penalties on your factory bill?",
      ctaBody: "Send your transformer kVA or recent electricity bill for a dual-tier PFC quote.",
    },
    ar: {
      category: "كفاءة الطاقة وجودة الكهرباء",
      title: "تحسين معامل القدرة (PFC) في مصر: كيف تلغي غرامات الكهرباء في المصانع؟",
      metaTitle: "دليل تحسين معامل القدرة وبنوك المكثفات في مصر — SH",
      metaDescription:
        "كيف تلغي المصانع في مصر غرامات معامل القدرة عبر لوحات المكثفات PFC، وحساب الـ kVAR، ومتى تلزم ملفات التوافقيات Detuned Reactors.",
      excerpt:
        "تعرف على طريقة حساب سعة بنك المكثفات بالـ kVAR من فاتورة الكهرباء، والفرق بين المكثفات القياسية وبنوك الحماية من التوافقيات.",
      intro:
        "الأحمال الحثية مثل المحركات والكمبروسرات تسحب قدرة غير فعالة (kVAR) بجانب القدرة الفعالة (kW). وعند انخفاض معامل القدرة عن الحد المطلوب في عدادات المصانع بمصر، تُفرض غرامات شهرية متكررة تتجاوز سريعاً تكلفة لوحة تحسين معامل القدرة.",
      keyTakeaways: [
        "تنخفض الغرامات عند رفع معامل القدرة إلى 0.95 – 0.98 عبر بنك مكثفات أوتوماتيك.",
        "تُحسب السعة بالـ kVAR من القدرة الفعلية ومعامل القدرة الحالي قبل التصحيح.",
        "المصانع التي تضم إنفرترات أو ماكينات لحام بنسبة كبيرة تحتاج ملفات خانقة 7% Detuned.",
        "لا بد من استخدام كونتاكتورات مكثفات مخصصة وتبريد إجباري داخل الكابينة.",
      ],
      sections: [
        {
          id: "kvar-table",
          heading: "1. حساب سعة الـ kVAR التقريبية لكل 100 كيلووات حمل",
          paragraphs: [
            "يوضح الجدول التالي السعة التقريبية المطلوبة لرفع معامل القدرة إلى 0.96:",
          ],
          table: {
            headers: ["معامل القدرة الحالي", "المستهدف", "السعة المطلوبة لكل 100 kW", "تقسيم المراحل المقترح"],
            rows: [
              ["0.70", "0.96", "~73 kVAR", "6–8 مراحل (10–15 kVAR)"],
              ["0.75", "0.96", "~59 kVAR", "6 مراحل (10 kVAR)"],
              ["0.80", "0.96", "~46 kVAR", "4–6 مراحل (5–10 kVAR)"],
              ["0.85", "0.96", "~33 kVAR", "4–6 مراحل (5–10 kVAR)"],
            ],
          },
        },
        {
          id: "detuned-reactors",
          heading: "2. المكثفات القياسية أم المزودة بملفات توافقيات 7%؟",
          paragraphs: [
            "في المصانع المعتمدة على محركات تقليدية تكفي المكثفات الجافة القياسية (400/440 فولت). أما في المصانع الغنية بالإنفرترات (VFD) أو ماكينات اللحام والـ UPS، فتتسبب التوافقيات في سخونة وانتفاخ المكثفات العادية، وهنا تكون ملفات 7% Detuned ضرورية لحماية الاستثمار.",
          ],
          bullets: [
            "تركيب محول التيار (CT) على الخط الرئيسي قبل نقطة توصيل لوحة المكثفات.",
            "برمجة زمن تفريغ في منظم الـ PFC لا يقل عن 180 ثانية قبل إعادة توصيل المرحلة.",
            "فحص سحب مراوح التبريد وثرموستات الكابينة دورياً.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن حساب سعة بنك المكثفات من صورة فاتورة الكهرباء؟",
          a: "نعم، أرسل صورة الفاتورة أو قدرة المحول على واتساب لنحسب لك سعة الـ kVAR وعدد المراحل المناسبة.",
        },
        {
          q: "متى يعود عائد الاستثمار في لوحة تحسين معامل القدرة؟",
          a: "في المصانع الخاضعة لغرامات معامل قدرة مستمرة، تسترد اللوحة تكلفتها غالباً خلال أشهر قليلة من وفر الفاتورة.",
        },
      ],
      ctaTitle: "هل تدفع غرامة معامل قدرة في فاتورة المصنع؟",
      ctaBody: "شاركنا صورة الفاتورة أو قدرة المحول لنجهز لك عرض سعر لوحة PFC اقتصادية وممتازة.",
    },
  },
  {
    slug: "garment-factory-steam-boiler-guide",
    image: "/products/steam-iron.jpg",
    readingMinutes: 6,
    publishedDate: "2026-12-15",
    relatedServices: ["steam-iron"],
    relatedProducts: ["steam-iron"],
    en: {
      category: "Garment Factories & Laundries",
      title: "Sizing Industrial Steam Irons & Electric Boilers (2–36 kW+) for Garment Lines",
      metaTitle: "Industrial Steam Iron & Boiler Sizing Guide Egypt — SH",
      metaDescription:
        "How Egyptian garment factories and laundries size 2–36 kW+ electric steam boilers, heat-resistant control panels, and dry-fire protection.",
      excerpt:
        "Match boiler kW and 220V/380V power supply to your pressing stations, prevent heater burnout with low-water cutoffs, and wire panels for 24/7 shifts.",
      intro:
        "Finishing and pressing bottlenecks immediately stall ready-made garment packing lines. Whether equipping a new factory in 10th of Ramadan, El Obour, or 6th of October, or replacing melted wiring on an existing boiler, sizing heater kW and electrical protection properly prevents mid-shift downtime.",
      keyTakeaways: [
        "1–2 pressing irons typically require 2–6 kW; 4–12+ garment irons require 12–36 kW+ staged 380V heater banks.",
        "Low-water dry-fire cutoff interlocks are essential so immersion elements never fire in an empty tank.",
        "High-temperature silicone/fiberglass wiring near boiler manifolds eliminates brittle, melted PVC insulation.",
        "Stepped heater staging prevents peak current spikes from tripping garment-floor breakers.",
      ],
      sections: [
        {
          id: "sizing-matrix",
          heading: "1. Steam boiler kW and supply sizing by pressing count",
          paragraphs: [
            "Use the guide table below (and our interactive estimator on the Steam Irons solution page) to match iron count to heater kW and voltage.",
          ],
          table: {
            headers: ["Pressing Stations / Duty", "Recommended Heater kW", "Supply Voltage", "Control Topology"],
            rows: [
              ["1 Sample / Atelier Iron", "2 – 3.5 kW", "220V 1-Phase", "Thermostat + Pressure Switch + MCB/Contactor"],
              ["2 Continuous Garment Irons", "4.5 – 9 kW", "380V 3-Phase", "Stepped Contactors + Auto-Fill Pump + Low-Water Cutoff"],
              ["4 – 6 Finishing Irons", "12 – 18 kW", "380V 3-Phase", "2–3 Heater Stages + PID + Phase Protection"],
              ["8 – 12+ Irons / Laundry Presses", "24 – 36 kW+", "380V 3-Phase", "Floor IP54 Cabinet + Multi-Stage Heater Bank"],
            ],
          },
        },
        {
          id: "electrical-protection",
          heading: "2. Why cheap boiler control boxes fail — and how SH builds them",
          paragraphs: [
            "Many imported or locally cobbled boilers burn out within months because 3-phase heaters run through undersized relays, PVC wire jackets crack next to steam manifolds, or brass solenoid valves weld contacts.",
            "SH uses derated AC-3 contactors or SSRs, silicone high-temp conductors with numbered ferrules, dedicated conductive water-level cutoff relays, and pre-delivery Megger and pressure tests.",
          ],
          bullets: [
            "Order complete boiler + iron units OR drop-in IP54 retrofit panels for Italian, Turkish, and Chinese boilers.",
            "Available in Tier 1 (Schneider / ABB / Omron) or Tier 2 (LS / CHINT / Delta / Lovato).",
            "Every unit ships with a laminated As-Built schematic inside the cabinet door.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can SH replace just the burned electrical box on our existing garment boiler?",
          a: "Yes — drop-in IP54 retrofit panels are one of our most requested builds for 10th of Ramadan, El Obour, and Gesr El Suez garment factories.",
        },
        {
          q: "Why do heater elements keep burning out on older boilers?",
          a: "Usually because feedwater drops below the element without a working low-water cutoff interlock, or scale buildup traps heat. We wire redundant level + over-temperature cutoffs.",
        },
      ],
      ctaTitle: "Equipping a garment line or retrofitting a boiler?",
      ctaBody: "Use our interactive Steam Boiler Estimator or request a dual-tier quote now.",
    },
    ar: {
      category: "مصانع الملابس والمغاسل",
      title: "دليل اختيار وحساب غلايات ومكاوي البخار الصناعية (2–36+ كيلووات) لمصانع الملابس",
      metaTitle: "دليل حساب غلايات ومكاوي البخار لمصانع الملابس — SH",
      metaDescription:
        "كيف تحدد قدرة غلاية البخار بالكيلووات لمصانع الملابس والمغاسل في مصر، وحماية السخانات من الجفاف، وتصميم لوحة تحكم مقاومة للحرارة.",
      excerpt:
        "احسب قدرة السخانات المناسبة لعدد المكاوي، واختر بين 220 و380 فولت، واحمِ الغلاية من احتراق السخانات في الورديات الطويلة.",
      intro:
        "توقف خط الكي والتشطيب يوقف تسليم الطلبيات في مصانع الملابس الجاهزة. سواء كنت تؤسس مصنعاً جديداً في العاشر من رمضان أو العبور أو 6 أكتوبر أو تحدث لوحة كهرباء غلاية قائمة، فإن اختيار قدرة السخان والحماية الحرارية الصحيحة يمنع الأعطال المتكررة.",
      keyTakeaways: [
        "مكواة إلى مكواتين تحتاج غالباً 2–6 كيلووات؛ و4 إلى 12+ مكواة تحتاج 12–36+ كيلووات على 3 فاز.",
        "حساس انخفاض منسوب المياه (Dry-fire cutoff) أساسي لمنع احتراق السخانات عند نقص المياه.",
        "الأسلاك السيليكون/الفيبرجلاس المقاومة للحرارة تمنع تشقق وذوبان العزل بجوار الغلاية.",
        "تقسيم السخانات على مراحل يقلل صدمة التيار على القاطع الرئيسي للمصنع.",
      ],
      sections: [
        {
          id: "sizing-matrix",
          heading: "1. جدول تحديد قدرة الغلاية بالكيلووات حسب عدد المكاوي",
          paragraphs: [
            "يمكنك استخدام الجدول التالي أو حاسبة الغلايات التفاعلية داخل صفحة مكاوي البخار:",
          ],
          table: {
            headers: ["عدد محطات الكي", "قدرة السخان المقترحة", "التغذية الكهربائية", "تجهيز لوحة التحكم"],
            rows: [
              ["مكواة واحدة (عينات / أتيليه)", "2 – 3.5 كيلووات", "220 فولت (1 فاز)", "ثيرموستات + مفتاح ضغط + قاطع وكونتاكتور"],
              ["مكواتان لخط إنتاج مستمر", "4.5 – 9 كيلووات", "380 فولت (3 فاز)", "مراحل تسخين + طلمبة أوتوماتيك + حماية منسوب"],
              ["4 – 6 مكاوي تشطيب", "12 – 18 كيلووات", "380 فولت (3 فاز)", "2–3 مراحل تسخين + PID + حماية فازات"],
              ["8 – 12+ مكواة أو مكابس مغسلة", "24 – 36+ كيلووات", "380 فولت (3 فاز)", "كابينة IP54 أرضية بمراحل متدرجة"],
            ],
          },
        },
        {
          id: "electrical-protection",
          heading: "2. لماذا تتلف لوحات الغلايات التقليدية وكيف نبنيها في SH؟",
          paragraphs: [
            "تتعطل أغلب لوحات الغلايات التجارية بسبب ريليهات أضعف من تيار السخانات أو استخدام أسلاك PVC عادية تتأثر بحرارة البخار. في ورشة SH نجمع اللوحات بكونتاكتورات AC-3 مناسبة، وأسلاك سيليكون مرقّمة بفيرولات، وريلاي مستوى مياه يحمي السخانات، مع اختبار ميجر وضغط قبل التسليم.",
          ],
          bullets: [
            "توريد وحدات غلايات ومكاوي كاملة أو لوحات بديلة جاهزة للغلايات الإيطالي والتركي والصيني.",
            "خيارات الفئة الأولى (Schneider / ABB / Omron) أو الثانية (LS / CHINT / Delta / Lovato).",
            "مخطط توصيل As-Built داخل باب اللوحة وضمان تجميع لسنة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تنفذون لوحة الكهرباء البديلة فقط لغلاية قديمة في المصنع؟",
          a: "نعم، تجهيز لوحات IP54 بديلة للغلايات القائمة من أكثر طلبات مصانع الملابس في العاشر من رمضان والعبور وجسر السويس.",
        },
        {
          q: "لماذا تحترق سخانات الغلاية بشكل متكرر؟",
          a: "غالباً بسبب غياب أو تعطل حساس منسوب المياه أو تراكم الأملاح؛ لذلك نربط حساس المنسوب على التوالي مع بوبينة الكونتاكتور لفصل التسخين فوراً عند انخفاض المياه.",
        },
      ],
      ctaTitle: "هل تجهّز خط كي جديداً أو تحدث غلاية قائمة؟",
      ctaBody: "جرّب حاسبة الغلايات على صفحة مكاوي البخار أو اطلب مقايسة بفئتين الآن.",
    },
  },
  {
    slug: "tier-1-vs-tier-2-switchgear",
    image: "/workshop/switchgear.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["distribution", "ats", "motor-panels", "vfd"],
    relatedProducts: ["distribution-mdb", "ats", "star-delta", "vfd-abb"],
    en: {
      category: "Procurement & Quoting",
      title: "Tier 1 vs Tier 2 Switchgear in Egypt: Schneider & ABB vs LS, CHINT & Delta",
      metaTitle: "Tier 1 vs Tier 2 Switchgear Comparison Egypt | SH Electrical",
      metaDescription:
        "Honest engineering guide comparing Tier 1 (Schneider, ABB, Siemens, Omron) vs Tier 2 (LS, CHINT, Delta, Lovato, Tense) in Egyptian panels.",
      excerpt:
        "See how SH structures dual-tier quotations so contractors and plant owners choose genuine Tier 1 or Tier 2 components with zero wiring compromise.",
      intro:
        "One of the most common questions from Egyptian contractors and factory buyers is whether to specify European/Tier 1 switchgear or cost-effective industrial Tier 2 brands. The honest answer depends on duty cycle, consultant specifications, and budget — never on cutting corners in wiring.",
      keyTakeaways: [
        "Tier 1 (Schneider Electric, ABB, Siemens, Omron) suits critical 24/7 plants, consultant submittals, and high fault levels.",
        "Tier 2 (LS Electric, CHINT, Delta, Lovato, Tense, Mean Well) provides reliable genuine industrial hardware at a lower EGP price.",
        "SH applies identical wire numbering, insulated ferrules, copper sizing, and Megger testing to both tiers.",
        "Dual-tier quotes let buyers compare both options side by side for the exact same motor or panel duty.",
      ],
      sections: [
        {
          id: "tier-comparison",
          heading: "1. What is inside Tier 1 vs Tier 2 SH panels",
          paragraphs: [
            "Component selection affects equipment budget and spare-part preferences, while enclosure fabrication and wiring workmanship stay identical.",
          ],
          table: {
            headers: ["Criterion", "Tier 1 (Premium)", "Tier 2 (Economic Industrial)"],
            rows: [
              ["Core Brands", "Schneider Electric, ABB, Siemens, Omron", "LS Electric, CHINT, Delta, Lovato, Tense, Mean Well"],
              ["Cables & Copper", "Elsewedy Cables & electrolytic copper busbars", "Elsewedy Cables & electrolytic copper busbars"],
              ["Best Fit", "24/7 factories, HVAC chillers, consultant tenders", "Workshops, farms, OEMs, cost-sensitive projects"],
              ["Wiring & Ferrules", "Numbered ducts + insulated ferrules", "Identical SH shop standard"],
              ["Handover Docs", "As-Built CAD + Megger test + 1-year warranty", "As-Built CAD + Megger test + 1-year warranty"],
            ],
          },
        },
        {
          id: "hybrid-builds",
          heading: "2. Smart hybrid combinations contractors use",
          paragraphs: [
            "Not every panel has to be 100% one brand. For example, many machine builders pair a Schneider or LS main MCCB and contactors with a Delta PLC/HMI or VFD, Lovato relays, and Mean Well 24V DC power supplies.",
            "Note: SH installs genuine OEM components in both tiers — we never claim official distributor status unless specifically authorized.",
          ],
        },
      ],
      faqs: [
        {
          q: "Does Economic (Tier 2) mean low-quality wiring or smaller cables?",
          a: "Never. Economic refers solely to selecting genuine Tier 2 brands (LS, CHINT, Delta, Lovato, Tense) instead of Tier 1. Cable gauge, ferrules, wire numbering, and testing stay identical.",
        },
        {
          q: "Can I ask for both Tier 1 and Tier 2 quotes on the same inquiry?",
          a: "Yes — 'Both (Compare Economic + Premium)' is the default selection in our quote form.",
        },
      ],
      ctaTitle: "Compare Economic and Premium prices on your project",
      ctaBody: "Submit one brief and get two clear, transparent quotations side by side.",
    },
    ar: {
      category: "المشتريات والمقايسات",
      title: "مقارنة الفئة الأولى والثانية في مصر: Schneider وABB أم LS وCHINT وDelta؟",
      metaTitle: "مقارنة مكونات الفئة الأولى والثانية في اللوحات الكهربائية — SH",
      metaDescription:
        "مقارنة هندسية صادقة بين الفئة الأولى (Schneider, ABB, Siemens, Omron) والفئة الثانية (LS, CHINT, Delta, Lovato, Tense) في لوحات الكهرباء بمصر.",
      excerpt:
        "كيف تساعدك المقايسة بفئتين من SH على الموازنة بين الميزانية وعمر التشغيل دون التنازل عن جودة الأسلاك والاختبار.",
      intro:
        "يتكرر سؤال المقاولين وأصحاب المصانع حول الاختيار بين ماركات الفئة الأولى الأوروبية والفئة الثانية الاقتصادية. الاختيار الصحيح يعتمد على ساعات التشغيل اليومية، ومتطلبات الاستشاري، والميزانية — وليس على تقليل مقاس الأسلاك أو جودة التقفيل.",
      keyTakeaways: [
        "الفئة الأولى (Schneider / ABB / Siemens / Omron) مثالية للعمل 24 ساعة ومشاريع الاعتمادات الاستشارية.",
        "الفئة الثانية (LS / CHINT / Delta / Lovato / Tense / Mean Well) تقدم أداءً صناعياً موثوقاً بسعر اقتصادي.",
        "نطبّق نفس معيار التجميع (أسلاك مرقّمة، فيرولات، اختبار ميجر، مخطط As-Built) في الفئتين.",
        "توفر لك SH تسعيرة مزدوجة للمقارنة المباشرة قبل اعتماد التنفيذ.",
      ],
      sections: [
        {
          id: "tier-comparison",
          heading: "1. الفروق الفعلية بين مسار الفئة الأولى والثانية في SH",
          paragraphs: [
            "يوضح الجدول الفروق في المكونات مع ثبات جودة الورشة والكابلات في المسارين:",
          ],
          table: {
            headers: ["المعيار", "الفئة الأولى (ممتاز)", "الفئة الثانية (اقتصادي صناعي)"],
            rows: [
              ["الماركات المعتمدة", "Schneider Electric, ABB, Siemens, Omron", "LS, CHINT, Delta, Lovato, Tense, Mean Well"],
              ["الكابلات والنحاس", "كابلات السويدي وبارات نحاس إلكتروليتي", "كابلات السويدي وبارات نحاس إلكتروليتي"],
              ["الاستخدام الأنسب", "مصانع 24/7 ومشاريع استشارية ومباني كبرى", "الورش والمزارع والماكينات والميزانيات المحكومة"],
              ["جودة التجميع", "ترقيم ومجاري وفيرولات معزولة", "نفس معيار ورشة SH دون تغيير"],
              ["الضمان والمخططات", "As-Built + فحص عزل + ضمان سنة", "As-Built + فحص عزل + ضمان سنة"],
            ],
          },
        },
        {
          id: "hybrid-builds",
          heading: "2. الدمج الهندسي الذكي بين المكونات",
          paragraphs: [
            "يمكن أيضاً الدمج حسب الحاجة؛ مثل استخدام قواطع وكونتاكتورات Schneider أو LS مع شاشة وPLC أو إنفرتر Delta وريليهات حماية Tense أو Lovato وباور سبلاي Mean Well.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل الفئة الاقتصادية تعني أسلاكاً أرفع أو تقفيلاً أقل جودة؟",
          a: "لا إطلاقاً. الفئة الاقتصادية تعني استخدام ماركات الفئة الثانية الأصلية (مثل LS وCHINT وDelta) بدلاً من الأوروبية، مع التزام كامل بنفس مقاسات الأسلاك والفيرولات والترقيم والاختبار.",
        },
        {
          q: "هل يمكن طلب السعرين معاً في مقايسة واحدة؟",
          a: "نعم، خيار مقارنة الاقتصادي والممتاز هو الخيار الافتراضي في نموذج المقايسة.",
        },
      ],
      ctaTitle: "قارن العرض الاقتصادي والممتاز لمشروعك",
      ctaBody: "أرسل مواصفات اللوحة واحصل على تسعيرتين واضحتين جنباً إلى جنب.",
    },
  },
  {
    slug: "mdb-sdb-distribution-board-guide",
    image: "/products/wiring.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["distribution", "pfc"],
    relatedProducts: ["distribution-mdb", "distribution-sdb"],
    en: {
      category: "Power Distribution",
      title: "MDB, SDB & DB Distribution Boards: Copper Busbars, IP Ratings & SLD Checklist",
      metaTitle: "MDB & SDB Distribution Board Design Guide Egypt — SH",
      metaDescription:
        "Practical guide to specifying MDB, SDB, and DB electrical distribution boards in Egypt: copper busbar sizing, IP42/IP54/IP55, and SLD checklist.",
      excerpt:
        "Learn what belongs in your Single-Line Diagram (SLD), how to choose IP42 vs IP54/IP55 enclosures, and how copper busbars are sized and sleeved.",
      intro:
        "Main Distribution Boards (MDB) and Sub-Distribution Boards (SDB / DB) form the backbone of every factory floor and commercial building. Clear feeder specs and proper copper sizing prevent hot joints, nuisance tripping, and expansion headaches.",
      keyTakeaways: [
        "MDBs handle 250A–1600A+ incoming supplies with MCCB/ACB incomers and sleeved electrolytic copper busbars.",
        "SDBs and final DBs organize 63A–250A lighting, socket, and machine feeders with balanced L1/L2/L3 phasing.",
        "Use IP42 for clean electrical rooms and IP54/IP55 gasketed cabinets for factory floors or outdoor shelters.",
        "Every distribution board should include 15–20% spare ways or busbar space for future machines.",
      ],
      sections: [
        {
          id: "mdb-vs-sdb",
          heading: "1. Comparing MDB, SDB, and final DB roles",
          paragraphs: [
            "Separating main incoming protection from sub-area distribution simplifies maintenance and fault isolation across a plant.",
          ],
          table: {
            headers: ["Board Level", "Typical Incomer", "Enclosure Type", "Primary Function"],
            rows: [
              ["MDB (Main)", "250 A – 1600 A+ (MCCB/ACB)", "Floor-standing 2 mm steel", "Main supply intake, metering, large feeders"],
              ["SDB (Sub-Main)", "100 A – 250 A (MCCB)", "Large wall or compact floor", "Zone/floor power & heavy machine feeders"],
              ["DB (Final)", "63 A – 100 A (Isolator/RCCB)", "Flush/surface wall box", "Lighting, sockets, split AC & small outlets"],
            ],
          },
        },
        {
          id: "sld-checklist",
          heading: "2. What to send SH for an accurate distribution board quote",
          paragraphs: [
            "Sending complete feeder information ensures your Economic and Premium quote matches site requirements on day one:",
          ],
          bullets: [
            "Incoming breaker ampacity and fault-level kA (or transformer kVA).",
            "List of outgoing feeders with amp rating and pole count (1P, 3P, or 4P).",
            "Required metering (digital power analyzer, CTs) or surge protection (SPD).",
            "Installation environment (indoor air-conditioned room vs. dusty factory floor for IP42 vs. IP54).",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you supply painted steel enclosures with copper busbars or only control panels?",
          a: "We build full electrical distribution boards (MDB, SDB, DB) alongside control panels — with sleeved electrolytic copper busbars, phase barriers, and As-Built schedules.",
        },
        {
          q: "Should we add RCCB/RCBO protection on lighting and socket DBs?",
          a: "Yes — 30 mA RCCB/RCBO protection on socket circuits and 300 mA fire-protection options on sub-mains are strongly recommended for safety.",
        },
      ],
      ctaTitle: "Have a Single-Line Diagram or panel schedule ready?",
      ctaBody: "Send your SLD on WhatsApp or via our quote form for Economic and Premium MDB/SDB pricing.",
    },
    ar: {
      category: "توزيع القوى الكهربائية",
      title: "دليل لوحات التوزيع الرئيسية MDB والفرعية SDB وDB: البارات النحاس ودرجات الحماية",
      metaTitle: "دليل تصميم لوحات التوزيع MDB وSDB في مصر — SH",
      metaDescription:
        "كيف تحدد مواصفات لوحات التوزيع الرئيسية MDB والفرعية SDB وDB في مصر: بارات النحاس، درجات الحماية IP42/IP54، وقائمة بيانات المخطط الأحادي.",
      excerpt:
        "تعرّف على الفروق بين MDB وSDB وDB، واختيار درجة الحماية IP42 أو IP54، والبيانات المطلوبة في المخطط الأحادي SLD قبل التسعير.",
      intro:
        "تُشكل لوحات التوزيع الرئيسية والفرعية العمود الفقري لكهرباء المصنع أو المبنى. ضبط مقاطع بارات النحاس وترتيب المغذيات والفصل الواضح يمنع سخونة الوصلات ويسهّل الصيانة والتوسعات.",
      keyTakeaways: [
        "الـ MDB تستقبل التغذية الرئيسية (250 إلى 1600+ أمبير) ببارات نحاس معزولة وقواطع MCCB/ACB.",
        "لوحات SDB وDB تنظم تغذية العنابر والإنارة والبرايز (63–250 أمبير) مع اتزان الفازات.",
        "درجة حماية IP42 للغرف المكيفة النظيفة وIP54/IP55 لصالات المصانع والأجواء المتربة.",
        "يُفضّل ترك 15–20% فراغاً أو مخارج احتياطية للتوسعات المستقبلية.",
      ],
      sections: [
        {
          id: "mdb-vs-sdb",
          heading: "1. الفرق بين لوحات MDB وSDB وDB النهائية",
          paragraphs: [
            "يوضح الجدول التدرج القياسي للتوزيع داخل المصانع والمباني:",
          ],
          table: {
            headers: ["نوع اللوحة", "سعة القاطع الرئيسي", "الهيكل المعتاد", "الوظيفة الأساسية"],
            rows: [
              ["MDB رئيسية", "250 – 1600+ أمبير", "كابينة أرضية صاج 2 مم", "استقبال المحول/ATS، القياس، المغذيات الكبرى"],
              ["SDB فرعية", "100 – 250 أمبير", "حائطية كبيرة أو أرضية", "تغذية عنابر أو أدوار وماكينات متوسطة"],
              ["DB نهائية", "63 – 100 أمبير", "حائطية غاطس أو بارز", "دوائر الإنارة والبرايز والتكييفات الفردية"],
            ],
          },
        },
        {
          id: "sld-checklist",
          heading: "2. البيانات المطلوبة لتسعير لوحة توزيع بدقة",
          paragraphs: [
            "إرسال هذه النقاط يضمن مطابقة المقايسة لاحتياج الموقع تماماً:",
          ],
          bullets: [
            "أمبير القاطع الرئيسي وقدرة القطع (kA) أو قدرة المحول.",
            "جدول قواطع الخرج (عدد الأقطاب 1P / 3P / 4P والأمبير لكل مخرج).",
            "متطلبات القياس (محلل طاقة رقمي + محولات تيار) أو حماية الصواعق SPD.",
            "بيئة التركيب لتحديد درجة الحماية المطلوبة (IP42 أو IP54).",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تبني SH لوحات توزيع قوى وإنارة أم لوحات كنترول فقط؟",
          a: "نبني لوحات التوزيع الرئيسية MDB والفرعية SDB/DB كاملةً ببارات نحاس إلكتروليتي ومخططات As-Built بنفس انضباط لوحات التحكم.",
        },
        {
          q: "هل تنصحون بإضافة قواطع تسريب أرضي RCCB في اللوحات الفرعية؟",
          a: "نعم، نوصي بقوة بحماية 30mA لدوائر البرايز و300mA للحماية من الحريق في اللوحات الفرعية.",
        },
      ],
      ctaTitle: "هل لديك مخطط أحادي SLD أو جدول أحمال جاهز؟",
      ctaBody: "أرسله عبر واتساب أو نموذج المقايسة لتحصل على عرضي سعر اقتصادي وممتاز.",
    },
  },
  {
    slug: "deep-well-pump-vfd-panel-guide",
    image: "/products/vfd.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["vfd", "motor-panels"],
    relatedProducts: ["vfd", "vfd-abb", "soft-starter"],
    en: {
      category: "Water Wells & Agriculture",
      title: "Deep-Well Submersible Pump & VFD Panels in Egypt: Protection & Heat Management",
      metaTitle: "Deep-Well Pump & VFD Panel Guide Egypt | SH Electrical",
      metaDescription:
        "Engineering guide for Egyptian water-well drilling contractors: dry-run protection, VFD cooling in desert heat, output reactors & phase protection.",
      excerpt:
        "Protect submersible pump motors in Ismailia Desert Road, Wadi El Natrun, and Upper Egypt farms from dry-run, voltage swings, and cabinet overheating.",
      intro:
        "Deep-well submersible pumps operate miles from service workshops, often under harsh desert summer temperatures and fluctuating utility or diesel-generator voltages. A well-engineered VFD or starter panel pays for itself the first time it saves a submerged motor from burning out.",
      keyTakeaways: [
        "Dry-run protection (water-level probes or VFD under-load current trip) prevents running the pump dry.",
        "IP54 cabinets need filtered intake louvers and thermostat-controlled fans sized for 45°C+ ambient air.",
        "Long submersible drop cables (>50–80 m) benefit from output dV/dt chokes on VFD panels.",
        "Add surge protection (SPD) and phase-loss/voltage relays for exposed farm power lines.",
      ],
      sections: [
        {
          id: "pump-protection",
          heading: "1. Essential protections inside every SH well panel",
          paragraphs: [
            "Whether running a 20 HP Star/Delta well starter or a 75 kW VFD booster system, these safeguards keep submerged pumps healthy:",
          ],
          table: {
            headers: ["Risk on Site", "Failure Mode", "SH Panel Safeguard"],
            rows: [
              ["Falling Well Water Level", "Pump runs dry, bearings & motor overheat", "Level probe relay + VFD under-current dry-run trip"],
              ["Sand / Impeller Lock", "Extreme overcurrent burns windings", "Electronic/thermal overload + jam protection"],
              ["Farm Line Voltage Swings", "Undervoltage overheats motor; phase reversal", "Phase sequence/under-over-voltage protection relay"],
              ["Long Cable Reflections", "VFD PWM spikes stress motor insulation", "Output motor choke / dV/dt filter on long wells"],
            ],
          },
        },
        {
          id: "thermal-design",
          heading: "2. Thermal management for desert & pump-house environments",
          paragraphs: [
            "Standard indoor drive enclosures overheat rapidly inside uncooled pump rooms. We oversize cabinet volume around the VFD heatsink clearances, fit washable dust filters on intake louvers, and wire door exhaust fans through cabinet thermostats.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do you build repeatable panels for water-well drilling and pump contractors?",
          a: "Yes — we supply standardized DOL, Star/Delta, Soft Starter, and VFD well panels with labeled terminal strips ready for fast field hookup.",
        },
        {
          q: "Can a VFD panel connect to a pressure sensor for center-pivot or drip irrigation?",
          a: "Yes — we wire 4–20 mA pressure transducers and pre-program the PID loop to maintain constant irrigation header pressure automatically.",
        },
      ],
      ctaTitle: "Quoting a water-well or farm irrigation pump panel?",
      ctaBody: "Send pump HP/kW, depth/cable length, and supply type (grid or generator) for a dual-tier quote.",
    },
    ar: {
      category: "آبار المياه والزراعة الحديثة",
      title: "لوحات طلمبات الآبار العميقة والغاطس (VFD) في مصر: الحماية من الجفاف والحرارة",
      metaTitle: "دليل لوحات طلمبات الآبار والغاطس VFD في مصر — SH",
      metaDescription:
        "دليل هندسي لمقاولي آبار المياه والمزارع في مصر: حماية التشغيل الجاف، تبريد لوحات الـ VFD في الأجواء الحارة، وملفات حماية الكابلات الطويلة.",
      excerpt:
        "كيف تحمي موتور الطلمبة الغاطس في المزارع والصحراء من انخفاض منسوب البئر، وتذبذب الجهد، وارتفاع حرارة لوحة الإنفرتر.",
      intro:
        "تعمل طلمبات الآبار العميقة في مناطق بعيدة مثل طريق الإسماعيلية الصحراوي ووادي النطرون والصعيد وسط درجات حرارة صيفية مرتفعة وتذبذب في جهد الشبكة أو المولدات. بناء لوحة تحكم محصنة يوفر تكلفة سحب وإصلاح الغاطس.",
      keyTakeaways: [
        "حماية الجفاف عبر حساسات المنسوب أو برمجة انخفاض التيار تمنع دوران الطلمبة بدون مياه.",
        "كابينات IP54 في المزارع تحتاج فلاتر غبار قابلة للتنظيف ومراوح تبريد بثرموستات.",
        "أطوال كابلات الغاطس الكبيرة تستفيد من ملف خرج (Output Choke) مع لوحة الـ VFD.",
        "حماية الفازات ومفرغ الشحنات (SPD) تحمي اللوحة على خطوط الكهرباء الزراعية المكشوفة.",
      ],
      sections: [
        {
          id: "pump-protection",
          heading: "1. منظومة الحماية الأساسية في لوحات الآبار من SH",
          paragraphs: [
            "يلخص الجدول التالي الأعطال الميدانية الشائعة وطريقة الحماية داخل اللوحة:",
          ],
          table: {
            headers: ["الخطر بالموقع", "التأثير على الغاطس", "الحل داخل لوحة SH"],
            rows: [
              ["انخفاض منسوب مياه البئر", "دوران جاف واحتراق الجلب والموتور", "حساس منسوب + حماية انخفاض الأمبير في الـ VFD"],
              ["انسداد رمال أو قفش المروحة", "ارتفاع مفاجئ للتيار", "أوفرلود إلكتروني/حراري مضبوط بدقة"],
              ["تذبذب الجهد وانعكاس الفاز", "سخونة الملفات أو دوران عكسي", "ريلاي حماية تتابع وفقد وارتفاع/انخفاض الجهد"],
              ["طول كابل البئر مع الـ VFD", "إجهاد عزل الموتور", "إضافة ملف خرج dV/dt أو Output Choke عند اللزوم"],
            ],
          },
        },
        {
          id: "thermal-design",
          heading: "2. تبريد لوحات الـ VFD في غرف الطلمبات الحارة",
          paragraphs: [
            "نختار مقاس صندوق أكبر من الحد الأدنى لتوفير مسارات تهوية حول مشتت حرارة الإنفرتر، مع تركيب فلاتر غبار ومراوح سحب محكومة بثرموستات داخل الباب.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تجهزون لوحات قياسية متكررة لمقاولي حفر الآبار وتوريد الطلمبات؟",
          a: "نعم، نوفر لوحات DOL وستار/دلتا وسوفت ستارتر وVFD جاهزة للتوصيل السريع بالموقع مع روزيتات مرقمة.",
        },
        {
          q: "هل يمكن ربط اللوحة بحساس ضغط لشبكات الري بالتنقيط أو البيفوت؟",
          a: "نعم، نركب ونبرمج حساس الضغط (4–20mA) على دائرة PID للحفاظ على ضغط الشبكة ثابتاً وتوفير استهلاك الكهرباء أو الديزل.",
        },
      ],
      ctaTitle: "هل تجهز بئر مياه أو شبكة ري زراعي؟",
      ctaBody: "أرسل قدرة الطلمبة وطول الكابل ونوع التغذية (شبكة أم مولد) لطلب مقايسة بفئتين.",
    },
  },
  {
    slug: "plc-hmi-automation-panel-guide",
    image: "/products/plc.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["plc", "vfd"],
    relatedProducts: ["plc", "vfd"],
    en: {
      category: "Industrial Automation",
      title: "PLC & HMI Automation Panels: Upgrading Classic Relay Control to Automated Lines",
      metaTitle: "PLC & HMI Automation Panel Guide Egypt | SH Electrical",
      metaDescription:
        "How Egyptian factories and machine builders design PLC & HMI control panels: I/O sizing, Siemens vs Delta/Omron, 24V DC separation & HMI diagnostics.",
      excerpt:
        "Know when to replace hardwired timers and relays with a PLC + touchscreen HMI, how to prepare your sequence brief, and how SH separates 24V DC and AC wiring.",
      intro:
        "When a packaging machine, mixer, or multi-valve irrigation manifold grows beyond a handful of timers and relays, troubleshooting hardwired logic becomes slow and error-prone. A structured PLC + HMI cabinet turns fault finding into clear touchscreen messages.",
      keyTakeaways: [
        "Upgrade to PLC when sequences exceed ~8–10 interlocking steps, recipes, counters, or analog loops.",
        "Tier 2 (Delta DVP/AS) and Tier 1 (Siemens S7-1200, Schneider Modicon, Omron) cover almost all OEM & plant budgets.",
        "Always isolate 24V DC PLC I/O in separate ducts from 220/380V AC power contactors.",
        "Receive full commented logic backups, I/O tag tables, and As-Built drawings on handover.",
      ],
      sections: [
        {
          id: "classic-vs-plc",
          heading: "1. Classic control vs PLC + HMI automation",
          paragraphs: [
            "Compare maintainability and flexibility before locking your machine electrical design:",
          ],
          table: {
            headers: ["Factor", "Classic Relay / Timer Panel", "PLC + HMI Panel"],
            rows: [
              ["Sequence Changes", "Requires physical rewiring", "Software update in minutes"],
              ["Fault Diagnostics", "Manual multimeter tracing", "Clear alarm screen + I/O LEDs"],
              ["Recipes / Batching", "Limited to fixed timers", "Multiple saved product recipes on HMI"],
              ["VFD / Temp Integration", "Discrete wires only", "Modbus RS-485 / Ethernet + PID"],
            ],
          },
        },
        {
          id: "brief-prep",
          heading: "2. How to write a fast PLC automation brief",
          paragraphs: [
            "You do not need a formal CAD packet to get started. Send us a simple list covering:",
          ],
          bullets: [
            "Digital inputs: start/stop buttons, limit switches, proximity/photo sensors, float switches.",
            "Digital outputs: motors, solenoid valves, pneumatic cylinders, heaters, alarm sirens.",
            "Analog signals: pressure transmitters, load cells, PT100 temperature probes, VFD speed references.",
            "Step-by-step description of normal sequence, interlocks, and emergency stop behavior.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do I keep access to the PLC and HMI project source files?",
          a: "Yes — SH delivers clean, commented source files and As-Built I/O schematics so your maintenance team is never locked out.",
        },
        {
          q: "Can SH build the cabinet only if my engineer already wrote the PLC code?",
          a: "Yes. Send your I/O list and hardware BOM, and we assemble, wire, ferrule, and bench-test the complete cabinet.",
        },
      ],
      ctaTitle: "Automating a production line, OEM machine, or irrigation system?",
      ctaBody: "Share your I/O list or process steps to get Economic (Delta) and Premium (Siemens/Omron/Schneider) quotes.",
    },
    ar: {
      category: "الأتمتة الصناعية",
      title: "لوحات الأتمتة بالـ PLC وشاشات HMI: متى تنتقل من الكنترول الكلاسيك إلى البرمجة؟",
      metaTitle: "دليل تصميم لوحات PLC وHMI للأتمتة الصناعية في مصر — SH",
      metaDescription:
        "متى تتحول من الكنترول الكلاسيك إلى لوحة PLC وHMI في مصانع مصر، وكيفية حصر نقاط الدخل والخرج I/O وفصل دوائر 24VDC والبرمجة.",
      excerpt:
        "اعرف متى تصبح لوحة PLC + HMI أوفر وأسهل في الصيانة من الريليهات والتايمرات، وكيف تجهز ملخص خط الإنتاج للتسعير السريع.",
      intro:
        "عندما يزداد عدد التايمرات والريليهات في خط تعبئة أو خلاطة أو محطة ري، يصبح تتبع الأعطال بالكنترول الكلاسيك بطيئاً ومكلفاً. توفر لوحة الـ PLC وشاشة الـ HMI تشخيصاً فورياً للأعطال وتعديلاً مرناً لخطوات التشغيل.",
      keyTakeaways: [
        "يناسب الـ PLC العمليات التي تزيد عن 8–10 خطوات مترابطة أو تحتاج وصفات إنتاج وحساسات تماثلية.",
        "نوفر منصات اقتصادية (Delta) وممتازة (Siemens S7-1200 / Schneider / Omron).",
        "نفصل مسارات 24 فولت DC الحساسة عن خطوط الكونتاكتورات 220/380 فولت.",
        "نُسلم نسخة المشروع البرمجي مع جدول عناوين الـ I/O ومخطط As-Built.",
      ],
      sections: [
        {
          id: "classic-vs-plc",
          heading: "1. الكنترول الكلاسيك مقابل PLC + HMI",
          paragraphs: [
            "يوضح الجدول متى يظهر فارق الاعتمادية وسرعة الصيانة:",
          ],
          table: {
            headers: ["المقارنة", "لوحة كلاسيك (ريلاي وتايمر)", "لوحة PLC + شاشة HMI"],
            rows: [
              ["تعديل التسلسل", "يتطلب إعادة توصيل أسلاك", "تعديل برمجي سريع"],
              ["اكتشاف الأعطال", "تتبع يدوي بالأفوميتر", "رسالة عطل واضحة على الشاشة"],
              ["وصفات الإنتاج", "محدودة بتايمرات ثابتة", "حفظ عدة وصفات وتشغيلها بضغطة"],
              ["الربط بالإنفرترات", "إشارات منفصلة فقط", "ربط شبكي Modbus / Ethernet"],
            ],
          },
        },
        {
          id: "brief-prep",
          heading: "2. كيف تجهز ملخص مشروع الأتمتة بسهولة؟",
          paragraphs: [
            "يكفي إرسال قائمة بسيطة تحتوي على:",
          ],
          bullets: [
            "المداخل الرقمية: أزرار التشغيل، حساسات التقارب والليمت سويتش والعوامات.",
            "المخارج: المواتير، الصمامات الكهربائية (سولينويد)، السخانات، سرينة الإنذار.",
            "المداخل التماثلية: حساسات الحرارة PT100، حساسات الضغط، خلايا الوزن.",
            "وصف تسلسل التشغيل والأعطال وحالة الإيقاف الطارئ.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل أحصل على ملف البرنامج الأصلي للـ PLC والشاشة؟",
          a: "نعم، نسلم نسخة البرنامج مشروحة مع جدول I/O ومخطط As-Built لضمان حرية الصيانة للمصنع.",
        },
        {
          q: "هل تنفذون التجميع فقط إذا كان برنامج الـ PLC جاهزاً لدينا؟",
          a: "نعم، أرسل قائمة الـ I/O والمكونات وسننفذ التجميع والترقيم والاختبار بالورشة بالكامل.",
        },
      ],
      ctaTitle: "هل تخطط لأتمتة ماكينة أو خط إنتاج أو شبكة ري؟",
      ctaBody: "أرسل قائمة النقاط أو خطوات العمل للحصول على مقايسة PLC/HMI اقتصادية وممتازة.",
    },
  },
  {
    slug: "bms-and-firefighting-panels-guide",
    image: "/products/firefighting.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["bms", "fire", "vfd"],
    relatedProducts: ["bms", "fire-alarm", "firefighting"],
    en: {
      category: "MEP, HVAC & Fire Contractors",
      title: "BMS Cabinets & Firefighting Pump / Alarm Panels for MEP Contractors in Egypt",
      metaTitle: "BMS & Firefighting Panels Guide for MEP Contractors Egypt — SH",
      metaDescription:
        "How Egyptian HVAC, BMS, and firefighting contractors specify DDC marshalling cabinets, HVAC shutdown relays, and Jockey/Electric pump panels.",
      excerpt:
        "Streamline MEP site handover with pre-wired DDC BMS cabinets, RAL 3000 fire-alarm interface panels, and Jockey + Main Electric firefighting pump controllers.",
      intro:
        "MEP contractors lose critical handover time when field DDC points, fire alarm shutdown contacts, and pump-room signals are wired ad-hoc on site. Pre-built, point-labeled BMS and firefighting panels turn multi-day field wiring into simple plug-and-test terminations.",
      keyTakeaways: [
        "BMS marshalling panels organize 24V AC/DC power, coupling relays, and point-tagged I/O strips around your DDC controller.",
        "Fire alarm interface cabinets cleanly isolate 24V DC FACP dry contacts from 220/380V HVAC and damper shutdowns.",
        "Firefighting pump panels coordinate Jockey pressure maintenance, Main Electric pump start, and Diesel monitoring in RAL 3000 red steel enclosures.",
        "Full point schedules and As-Built drawings speed up consultant inspection and site commissioning.",
      ],
      sections: [
        {
          id: "contractor-packages",
          heading: "1. Coordinating BMS, HVAC, and fire panels on one project",
          paragraphs: [
            "Having one workshop build your AHU/Chiller BMS cabinets, VFD drives, fire alarm shutdown interfaces, and firefighting pump panels guarantees consistent terminal numbering across your entire MEP scope:",
          ],
          table: {
            headers: ["Panel Type", "Key Subsystems", "Standard Handover Signals"],
            rows: [
              ["BMS DDC Cabinet", "24V AC/DC PSU, coupling relays, DIN I/O", "AI/AO/DI/DO point numbers + RS-485 bus"],
              ["Fire Alarm Interface", "24V relay matrix, RAL 3000/7035 box", "AHU trip, smoke damper, elevator recall"],
              ["Firefighting Pump Panel", "Jockey DOL + Main DOL/Star-Delta", "Pump Run, Phase Fail & Fault dry contacts"],
            ],
          },
        },
        {
          id: "handover-discipline",
          heading: "2. Workshop assembly from contractor-supplied controllers",
          paragraphs: [
            "Already purchased your DDC controllers or addressable relay modules? Deliver them to our Gesr El Suez workshop with your point list and wiring matrix — we mount, power, ferrule, label, and bench-test every point before site delivery.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can SH match consultant color codes and terminal numbering standards?",
          a: "Yes — provide your project spec or point schedule and we print matching wire markers and terminal tags across every BMS and fire cabinet.",
        },
        {
          q: "Do firefighting pump panels include dry contacts for the building FACP and BMS?",
          a: "Yes — Pump Running, Common Fault, and Phase Loss dry contacts are included as standard.",
        },
      ],
      ctaTitle: "Preparing an HVAC, BMS, or firefighting contractor package?",
      ctaBody: "Send your point schedule or pump HP ratings for fast dual-tier contractor pricing.",
    },
    ar: {
      category: "مقاولو الـ MEP والتكييف والحريق",
      title: "لوحات إدارة المباني BMS ولوحات إنذار ومكافحة الحريق لمقاولي الـ MEP في مصر",
      metaTitle: "دليل لوحات BMS ومكافحة الحريق لمقاولي الـ MEP في مصر — SH",
      metaDescription:
        "كيف يجهز مقاول التكييف والـ BMS ومكافحة الحريق في مصر كابينات DDC وربط إنذار الحريق ولوحات طلمبات الجوكي والكهرباء.",
      excerpt:
        "اختصر وقت التسليم الاستشاري في الموقع عبر كابينات BMS مرقّمة النقاط، ولوحات ربط إنذار الحريق RAL 3000، ولوحات طلمبات الحريق.",
      intro:
        "يضيع الكثير من وقت مقاولي الكهروميكانيك أثناء التشغيل الميداني بسبب عشوائية توصيل نقاط الـ DDC أو تداخل إشارات فصل التكييف عند الحريق. تجميع هذه اللوحات مسبقاً في الورشة بترقيم نقاط كامل يجعل التوصيل بالموقع سريعاً ومضبوطاً.",
      keyTakeaways: [
        "كابينات BMS تنظم تغذية 24V AC/DC والريليهات وروزيتات الـ I/O حول وحدة الـ DDC.",
        "لوحات واجهة الحريق تعزل إشارات 24VDC للإنذار عن دوائر فصل التكييف والمخمدات 220/380 فولت.",
        "لوحات طلمبات الحريق تجمع طلمبة الجوكي والطلمبة الكهربائية الرئيسية وواجهة الديزل في كابينة حمراء RAL 3000.",
        "مخطط As-Built وجدول النقاط يسرعان استلام الاستشاري في المشروع.",
      ],
      sections: [
        {
          id: "contractor-packages",
          heading: "1. تكامل لوحات التكييف وBMS والحريق في حزمة واحدة",
          paragraphs: [
            "تنفيذ لوحات المشروع في ورشة واحدة يضمن توحيد الترقيم وسهولة الربط بين الأنظمة:",
          ],
          table: {
            headers: ["نوع اللوحة", "المحتوى الأساسي", "نقاط الربط والتسليم"],
            rows: [
              ["لوحة BMS DDC", "تغذية 24VAC/DC + ريليهات + روزيتات I/O", "ترقيم مطابق لجدول النقاط + شبكة RS-485"],
              ["واجهة إنذار الحريق", "مصفوفة ريليهات 24V + كابينة RAL 3000", "فصل AHU، مخمدات الدخان، استدعاء المصاعد"],
              ["لوحة طلمبات الحريق", "جوكي DOL + رئيسية DOL/ستار دلتا", "نقاط جافة لحالة التشغيل والأعطال لـ FACP/BMS"],
            ],
          },
        },
        {
          id: "handover-discipline",
          heading: "2. تجميع وحدات الـ DDC الموردة من المقاول",
          paragraphs: [
            "إذا كنت قد وفرت وحدات الـ DDC أو موديولات الإنذار بالفعل، نستلمها في ورشتنا بجسر السويس مع جدول النقاط لنقوم بالتركيب والتقفيل والترقيم والاختبار قبل الشحن للموقع.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل تلتزمون بنظام ترقيم النقاط وألوان الأسلاك المطلوب من الاستشاري؟",
          a: "نعم، أرسل جدول النقاط ومواصفات المشروع ونطبع علامات الأسلاك والروزيتات مطابقة تماماً.",
        },
        {
          q: "هل تشمل لوحة طلمبات الحريق نقاط ربط جافة مع لوحة الإنذار والـ BMS؟",
          a: "نعم، تتوفر مخارج جافة لحالة التشغيل والعطل العام وسقوط الفازات بشكل قياسي.",
        },
      ],
      ctaTitle: "هل تنفذ حزمة مقاولات تكييف أو BMS أو مكافحة حريق؟",
      ctaBody: "أرسل جدول النقاط أو قدرات الطلمبات للحصول على تسعيرة مقاولين بفئتين.",
    },
  },
  {
    slug: "electrical-panel-quality-checklist",
    image: "/workshop/wiring-detail.jpg",
    readingMinutes: 5,
    publishedDate: "2026-12-15",
    relatedServices: ["distribution", "ats", "motor-panels", "plc"],
    relatedProducts: ["distribution-mdb", "ats", "star-delta", "plc"],
    en: {
      category: "Workshop Quality & FAT",
      title: "10-Point Electrical Panel Inspection Checklist Before Accepting Site Delivery",
      metaTitle: "10-Point Electrical Panel Quality & FAT Checklist — SH Egypt",
      metaDescription:
        "Engineering FAT inspection checklist for Egyptian contractors: wire numbering, insulated ferrules, copper torque, Megger testing & As-Built CAD.",
      excerpt:
        "Know exactly what separates a maintainable industrial control or distribution panel from messy wiring before you approve factory handover.",
      intro:
        "Two control panels can list the same breaker brands on paper yet behave completely differently after six months in a dusty factory. Use this 10-point inspection checklist — the exact shop standard SH follows before any panel leaves Gesr El Suez.",
      keyTakeaways: [
        "Every stranded control wire must terminate in an insulated crimp ferrule — never bare twisted copper under a screw.",
        "Every wire should carry matching numbered markers at both ends tied directly to the As-Built schematic.",
        "Power and control/analog ducts should stay separated with strict phase and 24V DC color coding.",
        "Pre-delivery Megger insulation, continuity, and functional simulation tests catch errors in the shop instead of on site.",
      ],
      sections: [
        {
          id: "checklist-table",
          heading: "1. The 10-point workshop inspection standard",
          paragraphs: [
            "Inspect these ten items on any panel you receive from a panel builder:",
          ],
          table: {
            headers: ["#", "Inspection Item", "What Good Looks Like"],
            rows: [
              ["01", "Slotted Wiring Ducts", "Wires routed cleanly in slotted ducts with 25–30% spare fill room"],
              ["02", "Insulated Ferrules & Lugs", "Properly crimped ferrules on control wires; hydraulic lugs on power cables"],
              ["03", "Two-End Wire Numbering", "Printed sleeves at both ends of every wire matching the schematic"],
              ["04", "Color Coding", "Consistent phase sleeves (L1/L2/L3/N/PE) and 24V DC vs AC distinction"],
              ["05", "Copper Busbar Spacing", "Insulated phase barriers, clean bends, and torque-checked bolts"],
              ["06", "Overload & Breaker Sizing", "Matched accurately to motor FLA, heater kW, or cable ampacity"],
              ["07", "Door Earthing & Hinges", "Dedicated braided/green-yellow earth strap linking door to body"],
              ["08", "Megger Insulation Test", "Verified phase-to-phase and phase-to-earth insulation resistance"],
              ["09", "Functional Simulation", "Contactors, interlocks, timers, and E-stop tested under control power"],
              ["10", "As-Built CAD in Door Pocket", "Laminated or printed final schematic reflecting every change on the bench"],
            ],
          },
        },
        {
          id: "warranty",
          heading: "2. Documentation & 1-year assembly warranty",
          paragraphs: [
            "When maintenance staff open a panel a year later, an accurate As-Built CAD diagram inside the door pocket cuts diagnostic time from hours to minutes. Every SH panel includes this handover package plus a 1-year assembly workmanship warranty.",
          ],
        },
      ],
      faqs: [
        {
          q: "Can we attend Factory Acceptance Testing (FAT) at your Gesr El Suez workshop?",
          a: "Yes — contractors and plant engineers are welcome to inspect and test-run panels on our workshop bench before dispatch.",
        },
        {
          q: "What does the 1-year SH warranty cover?",
          a: "It covers all workshop assembly workmanship, wiring terminations, and panel fabrication for 12 months (while OEM component warranties follow each manufacturer).",
        },
      ],
      ctaTitle: "Want panels built to a verifiable shop standard?",
      ctaBody: "Request a dual-tier quote with full wire numbering, ferrules, testing, and As-Built drawings included.",
    },
    ar: {
      category: "جودة التجميع والاختبار",
      title: "قائمة فحص اللوحات الكهربائية من 10 نقاط قبل استلامها من الورشة",
      metaTitle: "قائمة فحص جودة اللوحات الكهربائية قبل الاستلام — SH مصر",
      metaDescription:
        "10 نقاط هندسية لفحص جودة اللوحات الكهربائية ولوحات التحكم في مصر: ترقيم الأسلاك، الفيرولات المعزولة، اختبار الميجر، ومخطط As-Built.",
      excerpt:
        "تعرف على المعايير العملية التي تميز اللوحة الصناعية المنضبطة القابلة للصيانة عن التجميع العشوائي قبل اعتماد الاستلام.",
      intro:
        "قد تتطابق فاتورة مكونات لوحتين على الورق، لكن إحداهما تسبب أعطالاً مستمرة بعد شهور بسبب سوء التقفيل. تلخص هذه القائمة المعايير العشرة التي نلتزم بها ونختبرها في ورشة SH قبل خروج أي لوحة.",
      keyTakeaways: [
        "كبس فيرولات معزولة (Ferrules) على كل سلك كنترول شعري بدلاً من لفه تحت المسمار.",
        "ترقيم الأسلاك من الطرفين بأرقام مطابقة تماماً للمخطط التنفيذي As-Built.",
        "فصل مجاري أسلاك القوى عن مجاري الكنترول والـ 24 فولت مع توحيد الألوان.",
        "إجراء اختبار عزل Megger ومحاكاة تشغيل كاملة في الورشة قبل التسليم.",
      ],
      sections: [
        {
          id: "checklist-table",
          heading: "1. نقاط الفحص العشر قبل تسليم اللوحة",
          paragraphs: [
            "راجع هذه البنود عند استلام أي لوحة توزيع أو تحكم:",
          ],
          table: {
            headers: ["م", "بند الفحص", "المعيار الهندسي السليم"],
            rows: [
              ["01", "مجاري الكابلات", "توزيع منظم داخل داكت مفرغ مع مساحة احتياطية للتمدد"],
              ["02", "الفيرولات والعراوي", "فيرولات مكبوسة على الكنترول وترامل نحاس معزولة للباور"],
              ["03", "ترقيم الأسلاك", "علامات مرقمة على طرفي كل سلك مطابقة للرسم"],
              ["04", "ترميز الألوان", "تمييز ألوان الفازات والأرضي والنيوترال ودوائر DC"],
              ["05", "بارات النحاس", "عوازل بين الفازات وشد مسامير محكم بعزم مناسب"],
              ["06", "ملاءمة القواطع والأوفرلود", "مضبوطة على أمبير المحرك أو السخان ومقطع الكابل"],
              ["07", "تأريض باب اللوحة", "وصلة تأريض مخصصة بين جسم اللوحة والباب"],
              ["08", "اختبار العزل Megger", "فحص مقاومة العزل بين الفازات والأرضي"],
              ["09", "محاكاة التشغيل", "اختبار الإنترلوك والتايمرات وإيقاف الطوارئ عملياً"],
              ["10", "مخطط As-Built بالباب", "مخطط مطبوع محدّث في جيب الباب يطابق التنفيذ الفعلي"],
            ],
          },
        },
        {
          id: "warranty",
          heading: "2. التوثيق وضمان التجميع لمدة سنة",
          paragraphs: [
            "وجود مخطط As-Built في جيب الباب يوفر على مهندس الصيانة ساعات طويلة في تتبع الأعطال مستقبلاً. كل لوحة من SH تشمل هذا الملف مع ضمان تجميع لسنة.",
          ],
        },
      ],
      faqs: [
        {
          q: "هل يمكن حضور اختبار الاستلام (FAT) في ورشتكم بجسر السويس؟",
          a: "نعم، نرحب بحضور المهندسين والمقاولين لمراجعة اللوحة واختبارها عملياً على البنش قبل الشحن.",
        },
        {
          q: "ماذا يشمل ضمان التجميع لمدة سنة؟",
          a: "يشمل جودة التجميع والربط والأسلاك ودوائر الكنترول لمدة 12 شهراً (بينما تتبع ضمانات المكونات سياسة كل شركة مصنّعة).",
        },
      ],
      ctaTitle: "هل تبحث عن ورشة تلتزم بهذه المعايير في كل لوحة؟",
      ctaBody: "اطلب مقايسة بفئتين الآن مع ضمان تجميع لسنة ومخطط As-Built مع كل لوحة.",
    },
  },
];

export function isGuideSlug(value: string): value is GuideSlug {
  return (guideSlugs as readonly string[]).includes(value);
}

export function getGuide(slug: string): GuideDef | undefined {
  return guides.find((g) => g.slug === slug);
}

export function guideCopy(guide: GuideDef, locale: Locale): GuideLocaleCopy {
  return locale === "ar" ? guide.ar : guide.en;
}

export function guidePath(locale: Locale, slug: GuideSlug): string {
  return `/${locale}/guides/${slug}/`;
}

export function getGuidesForService(serviceSlug: ServiceSlug): GuideDef[] {
  return guides.filter((g) => g.relatedServices.includes(serviceSlug));
}

export function getGuidesForProduct(productId: string): GuideDef[] {
  return guides.filter((g) => g.relatedProducts.includes(productId));
}
