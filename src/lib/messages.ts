import type { Locale } from "./i18n";

const en = {
  brand: "SH Electrical & Control Systems",
  brandShort: "SH",
  tagline: "Electrical Panels · Control · ATS · BMS · Steam Irons",
  nav: {
    home: "Home",
    about: "About us",
    solutions: "Solutions",
    steamIron: "Steam Irons",
    products: "Products",
    guides: "Guides",
    process: "Process",
    industries: "Industries",
    coverage: "Coverage",
    workshop: "Workshop",
    quote: "Quote",
    whatsapp: "WhatsApp",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    headline:
      "Electrical panels & industrial steam boilers — built neat, quoted two ways.",
    support:
      "Distribution boards, industrial steam irons & 2–36 kW+ boilers, motor/ATS/VFD/PLC control, BMS, and fire panels across Greater Cairo.",
    cta: "Request a Quote",
    whatsapp: "WhatsApp",
  },
  about: {
    eyebrow: "About SH",
    title: "An electrical panel & steam-boiler shop for factories and contractors who need maintainable wiring",
    body: "SH Electrical & Control Systems designs, assembles, tests, and commissions electrical panels and industrial steam-iron / boiler control units — from distribution boards, motor/ATS/VFD/PLC, BMS, and fire packages to 2–36 kW+ garment-factory and laundry steam systems across Greater Cairo.",
    body2:
      "We work from Gesr El Suez with delivery into El Obour, 10th of Ramadan, 6th of October, El Salam, and Ismailia Desert Road. Every quote can show Economic and Premium tiers so you match site duty and budget before the enclosure is built.",
    deliverablesLabel: "What ships with every panel",
    deliverables: [
      "As-built CAD schematic in the door pocket",
      "Numbered wiring with cable markers",
      "Insulated ferrules / lugs on terminations",
      "Pre-delivery insulation & continuity checks",
      "1-year assembly warranty",
    ],
    moreCta: "About us",
    whoTitle: "Who we are",
    whoBody:
      "SH is a panel-building workshop led by El-Sayed Hany. We focus on accountable shop practice — ducted wiring, genuine component lines by tier, and documentation that stays with the panel on site — not a showroom of empty promises.",
    focusTitle: "What we focus on",
    focus: [
      {
        title: "Full panel scope",
        body: "Distribution (MDB/SDB/DB), motor control, ATS, VFD, PLC/HMI, BMS, fire, PFC, and industrial steam-iron / boiler assemblies — one shop standard across the board.",
      },
      {
        title: "Dual-tier quoting",
        body: "Economic (Tier 2) and Premium (Tier 1) options for the same duty so contractors can compare before locking the order.",
      },
      {
        title: "Workshop discipline",
        body: "Markers, ferrules, color-coding, and as-built drawings so maintenance teams can work the panel without guessing.",
      },
      {
        title: "Site-ready handover",
        body: "Shop testing before delivery, with commissioning support when it is part of the agreed scope.",
      },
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
      "Full electrical panel and industrial steam-iron / boiler scope — distribution, steam boilers, control, BMS, and fire. Tell us your requirement; we return Economic and Premium options.",
    items: [
      {
        id: "distribution",
        title: "Electrical distribution",
        body: "MDB, SDB, and DB panels for lighting and power — main and sub distribution for industrial and commercial sites.",
      },
      {
        id: "steam-iron",
        title: "Industrial steam irons & boilers",
        body: "Core workshop line: complete industrial steam irons, 2–36 kW+ boiler heating units, and IP54 steam control panels for garment factories, laundries, and hotels.",
      },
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
        id: "bms",
        title: "BMS panels",
        body: "Building management cabinets for HVAC, metering, and building automation contractors who need clean I/O and clear drawings.",
      },
      {
        id: "fire",
        title: "Fire alarm & firefighting",
        body: "Fire alarm interface cabinets and firefighting pump / zone panels for contractor packages that need neat terminations.",
      },
      {
        id: "pfc",
        title: "Power factor correction",
        body: "Capacitor bank panels to cut utility penalties and stabilize industrial loads.",
      },
    ],
  },
  steamSpotlight: {
    eyebrow: "Core workshop specialty",
    title: "Industrial steam irons & boiler control assemblies",
    support:
      "Not an afterthought — we engineer, assemble, wire, and bench-test complete industrial steam-iron units, multi-iron boilers (2–36 kW+), and drop-in replacement control cabinets for continuous 24/7 garment-line and laundry shifts.",
    priceNote: "Indicative range: 6,000 – 25,000 EGP",
    specs: [
      { label: "Capacities", value: "2–3.5 kW (1-iron 220V) up to 12–36 kW+ (multi-iron 380V)" },
      { label: "Protection", value: "Low-water dry-fire cutoff, PID/thermostat, pressure switch & brass solenoids" },
      { label: "Wiring standard", value: "Heat-resistant silicone conductors, numbered ferrules & As-Built schematic" },
      { label: "Retrofits", value: "Drop-in IP54 replacement control panels for Italian, Turkish & Chinese boilers" },
    ],
    primaryCta: "Explore steam irons & boilers",
    quoteCta: "Quote a steam-iron / boiler unit",
    whatsappCta: "WhatsApp for steam boilers",
    whatsappPrefill:
      "Hello — I need a quote for industrial steam irons / boiler control units (quantity + heater kW).",
  },
  ctaBand: {
    eyebrow: "Ready to price a panel or boiler?",
    title: "Send your panel or steam-iron brief — get Economic + Premium options.",
    support:
      "WhatsApp for a fast brief, or use the form for a structured dual-tier quote request.",
    cta: "Request a Quote",
    whatsapp: "Message on WhatsApp",
    whatsappPrefill:
      "Hello — I need a dual-tier quote for electrical panels or industrial steam irons / boilers.",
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
      "6th of October",
      "El Salam",
      "Ismailia Desert Road",
      "Greater Cairo",
    ],
    note: "Other governorates by arrangement — mention the project location in your quote request.",
  },
  stickyWhatsapp: {
    label: "WhatsApp quote",
    prefill:
      "Hello from the SH website — I need a quote for electrical panels or industrial steam irons / boilers.",
  },
  products: {
    eyebrow: "Catalog",
    title: "Common products",
    support:
      "Indicative EGP ranges for typical builds — final quote after your motor size and brand tier.",
    priceLabel: "Price range",
    from: "Approx.",
    cta: "View product photos",
    downloadCatalog: "Download product catalog (PDF)",
    disclaimer:
      "Ranges are indicative starting bands (often Tier 2 / common ratings). Enclosure size, amperage, brand tier, and site options change the final price. Dual-tier quotes on request.",
  },
  industries: {
    eyebrow: "Who we build for",
    title: "Industries & partners",
    support:
      "The same shop standards — whether building industrial steam-iron boilers for garment lines, distribution boards, deep-well starters, BMS cabinets, or firefighting packages.",
    items: [
      {
        title: "Garment factories & industrial laundries",
        body: "Ready-made garment lines, finishing/pressing stations, and hotel or hospital laundries needing assembled steam-iron & boiler units, retrofits, and maintainable control panels.",
      },
      {
        title: "Water wells & pumps",
        body: "Drilling contractors and submersible pump suppliers — DOL, Star/Delta, soft starter, and VFD panels for wells and booster duty.",
      },
      {
        title: "Generators & critical power",
        body: "Dealer and site ATS panels for safe grid-to-generator transfer with interlocks and phase protection.",
      },
      {
        title: "HVAC, BMS & firefighting",
        body: "Motor, BMS, and fire alarm / firefighting panels for contractor packages that need clean terminations and clear drawings.",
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
        q: "Do you assemble industrial steam irons and boiler control panels?",
        a: "Yes — it is a core specialty at SH. We assemble complete 2–36 kW+ steam-iron boiler units for garment factories and commercial laundries, as well as drop-in IP54 replacement control panels with low-water protection and heat-resistant numbered wiring.",
      },
      {
        q: "What is Economic vs Premium?",
        a: "Both use genuine industrial brands. Premium (Tier 1) typically Schneider, ABB, Siemens, or Omron. Economic (Tier 2) uses cost-effective industrial lines such as LS, CHINT, Delta, Lovato, Tense, Mean Well, and Elsewedy cables — chosen for the same duty at a tighter budget.",
      },
      {
        q: "What do you need for a quote?",
        a: "Panel type (distribution, steam-iron / boiler, motor, ATS, VFD, PLC, BMS, fire, or PFC), motor or heater power / load notes, supply voltage (220V or 380V), preferred brand tier, and project location. A single-line diagram or datasheet speeds things up.",
      },
      {
        q: "Do you only build control panels?",
        a: "No. We build the full electrical panel scope — distribution boards (MDB/SDB/DB), industrial steam-iron / boiler assemblies, motor and ATS/VFD/PLC control, BMS cabinets, fire alarm and firefighting panels, and power-factor correction — with the same wiring and documentation standards.",
      },
      {
        q: "Are the website prices fixed?",
        a: "No. Catalog ranges are indicative starting bands. Final price depends on enclosure size, amperage or heater kW, brand tier, and site options. We confirm both Economic and Premium after your brief.",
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
        a: "Greater Cairo and industrial zones including El Obour, 10th of Ramadan, 6th of October, Gesr El Suez, El Salam, and Ismailia Desert Road. Other governorates by arrangement.",
      },
    ],
  },
  quote: {
    eyebrow: "Quick quote",
    title: "Request a dual-tier quote",
    support:
      "Share the panel type and load or motor notes — we’ll return Economic and Premium options.",
    panelType: "Panel type",
    power: "Motor / load",
    powerPlaceholder: "e.g. 15",
    powerUnit: "Unit",
    unitIrons: "Irons",
    voltage: "Supply voltage",
    voltage380: "380V · 3-Phase",
    voltage220: "220V · 1-Phase",
    brandTier: "Brand tier",
    tierBoth: "Both — Compare Economic & Premium",
    tier1: "Tier 1 — Premium",
    tier1Brands: "Schneider / ABB / Siemens / Omron",
    tier2: "Tier 2 — Economic",
    tier2Brands: "LS / CHINT / Delta / Lovato",
    name: "Name / company",
    phone: "Phone",
    location: "Project location",
    locationPlaceholder: "e.g. 10th of Ramadan, El Obour, 6th of October",
    notes: "Notes",
    notesPlaceholder:
      "Motor/heater specs, number of irons, SLD notes, or target delivery date…",
    submit: "Request a Quote",
    whatsapp: "Send via WhatsApp",
    callDirectly: "Call directly",
    success:
      "Received. We’ll follow up with Economic and Premium options.",
    whatsappFallbackHint:
      "You can also send the summary directly on WhatsApp for a faster reply.",
    successWhatsapp:
      "WhatsApp opened with your request — press Send in WhatsApp so we receive it.",
    sending: "Sending…",
    error:
      "Couldn’t send the form. Please use the WhatsApp button — your details are already filled in.",
    required: "Required",
  },
  pages: {
    serviceEyebrow: "Solution",
    applicationsLabel: "Typical applications",
    galleryLabel: "Panel photos",
    gallerySupport: "Photos for this solution family.",
    productEyebrow: "Product",
    productGalleryLabel: "Product photos",
    productGallerySupport:
      "Photos for this product only — not shared workshop fillers.",
    photoReference: "Reference photo",
    previewPhoto: "Preview",
    closePreview: "Close preview",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photoPending: "Photos of recent builds on request",
    photoPendingNote:
      "We only show real photos of each panel type. Ask on WhatsApp for photos of recent builds of this panel.",
    photoPendingCta: "Ask for photos on WhatsApp",
    quoteThis: "Quote this panel type",
    specsLabel: "Technical specifications",
    configurationsLabel: "Standard configurations & capacities",
    standardsLabel: "Workshop & safety standards",
    faqLabel: "Frequently asked questions",
    relatedTitle: "Related solutions",
    relatedProductsTitle: "Related products",
    matchingProductsTitle: "Matching products & indicative prices",
    relatedGuidesTitle: "Engineering guides",
    viewServiceSpecs: "View engineering specs & design guide",
    guidesEyebrow: "Engineering knowledge",
    guidesIndexTitle: "Engineering & sizing guides",
    guidesIndexSupport:
      "Practical technical guides for contractors, maintenance engineers, and garment factories in Egypt — panel sizing, protection standards, and dual-tier selection.",
    guidesMetaTitle:
      "Electrical Panel Engineering Guides Egypt | ATS, VFD, PFC, Steam — SH",
    guidesMetaDescription:
      "Bilingual engineering guides for Egyptian contractors and factories: Star/Delta vs Soft Starter vs VFD, ATS kVA sizing, PFC banks, MDB/SDB, and steam boilers.",
    readGuide: "Read guide →",
    minutesRead: "min read",
    keyTakeawaysLabel: "Key engineering takeaways",
    tocLabel: "In this guide",
    areasOtherTitle: "Other industrial zones we serve",
    backHome: "← Back to home",
    productsTitle: "Common products",
    productsSupport:
      "Indicative EGP ranges — open a product to see its photos, then request a dual-tier quote.",
    productsMetaTitle:
      "Electrical Panel Catalog | Prices — SH Electrical Cairo",
    productsMetaDescription:
      "Distribution boards, DOL, Star/Delta, soft starter, VFD, ATS, PLC, BMS, fire, PFC panels, and industrial steam-iron / boiler units with indicative EGP ranges. Dual-tier quotes via WhatsApp.",
    quotePageTitle: "Request a dual-tier quote",
    quotePageSupport:
      "Share panel type and load or motor notes — we return Economic and Premium options.",
    quoteMetaTitle: "Request a Quote | Dual-tier Panels — SH Electrical",
    quoteMetaDescription:
      "Request Economic and Premium quotes for distribution, ATS, VFD, motor, PLC, BMS, fire, PFC panels, and industrial steam-iron / boiler units. WhatsApp or form — Greater Cairo.",
    solutionsIndexTitle: "All solutions",
    solutionsIndexSupport:
      "Open a solution page for specs, applications, and a prefilled quote link.",
    solutionsMetaTitle:
      "Electrical Panel Solutions | Distribution ATS BMS Fire — SH",
    solutionsMetaDescription:
      "Browse distribution, ATS, VFD, motor, PLC, BMS, fire, PFC panels, and industrial steam-iron / boiler solutions. Dual-tier quotes for contractors across Greater Cairo.",
    industriesTitle: "Industries & partners",
    industriesSupport:
      "Who we build for across Greater Cairo — open a brief, then request a dual-tier quote.",
    industriesMetaTitle: "Industries | Electrical Panels — SH Cairo",
    industriesMetaDescription:
      "Water wells, generators, HVAC & BMS, factories, OEMs, and farms. Dual-tier electrical panels for Greater Cairo contractors.",
    processTitle: "From brief to commissioning",
    processSupport:
      "How SH delivers panels — brief, design, assembly, testing, and handover.",
    processMetaTitle: "Panel Process | Brief to Handover — SH Electrical",
    processMetaDescription:
      "SH Electrical delivery process: brief, design, assembly, testing, and commissioning support across Greater Cairo.",
    coverageTitle: "Greater Cairo & industrial zones",
    coverageSupport:
      "Service area and workshop location — Gesr El Suez, with delivery across Greater Cairo.",
    coverageMetaTitle: "Coverage | Greater Cairo Panel Builder — SH",
    coverageMetaDescription:
      "SH Electrical covers Greater Cairo, El Obour, 10th of Ramadan, 6th of October, Gesr El Suez, El Salam, and Ismailia Desert Road.",
    workshopTitle: "Workshop standards & gallery",
    workshopSupport:
      "Engineering discipline and real enclosure photos — then request a dual-tier quote.",
    workshopMetaTitle: "Workshop & Quality | SH Electrical Cairo",
    workshopMetaDescription:
      "Neat wiring, genuine components, as-built drawings, and workshop gallery. Dual-tier quotes via WhatsApp.",
    aboutTitle: "About SH Electrical & Control Systems",
    aboutSupport:
      "Panel building for Greater Cairo contractors — distribution, control, BMS, and fire — with dual-tier quotes and shop documentation.",
    aboutMetaTitle: "About Us | SH Electrical & Control Systems Cairo",
    aboutMetaDescription:
      "Meet SH Electrical — panel builders for distribution, ATS, VFD, PLC, BMS, and fire across Greater Cairo. Dual-tier quotes and as-built drawings.",
  },
  footer: {
    area: "Serving Greater Cairo & industrial zones",
    rights: "All rights reserved.",
    privacy: "Privacy",
    explore: "Explore",
    solutions: "Panel solutions",
    areas: "Industrial zones",
    resources: "Resources",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    metaTitle: "Privacy Policy | SH Electrical & Control Systems",
    metaDescription:
      "How SH Electrical & Control Systems handles quote requests, WhatsApp contact, and site analytics in Egypt.",
    intro:
      "SH Electrical & Control Systems (“we”) builds electrical and control panels in Greater Cairo. This page explains what we collect when you use our website or contact us for a quote.",
    contactTitle: "Contact for privacy questions",
    sections: [
      {
        title: "What we collect",
        body: "When you request a quote we may receive your name, phone number, project location, panel type, motor or load notes, brand-tier preference, and notes you type. If you message us on WhatsApp or email, we receive whatever you send on that channel. Server and advertising logs may include IP address, browser type, pages viewed, and referrer (including UTM campaign parameters).",
      },
      {
        title: "How we use it",
        body: "We use this information to respond to quote requests, prepare Economic/Premium options, arrange delivery or commissioning when scoped, and improve the website. If advertising pixels are enabled (Meta, TikTok, LinkedIn, or X), they help measure ad performance and may use cookies or similar identifiers according to each platform’s policies.",
      },
      {
        title: "Sharing",
        body: "We do not sell your contact details. We may share information with WhatsApp/Meta when you open a WhatsApp chat, with our form-delivery provider (Formspree) when you submit the quote form, with email providers when you email us, and with advertising platforms when pixels are active. Component brands listed on the site are not recipients of your form data unless you ask us to involve them.",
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
      "SH Electrical & Control Systems | Panels, Steam Irons & Boilers — Cairo",
    description:
      "Electrical panels with dual-tier quotes — distribution, ATS, VFD, motor, PLC, BMS, fire, PFC, and industrial steam-iron / boiler units. Neat wiring, as-built drawings, WhatsApp quote. Greater Cairo & industrial zones.",
  },
  introVideo: {
    eyebrow: "Company overview",
    title: "Watch who we are and what we build (1 min)",
    body: "A narrated walkthrough of our Gesr El Suez workshop — distribution boards, ATS, motor & VFD panels, PLC/BMS/fire cabinets, 2–36+ kW industrial steam irons & boilers, wiring standards, and dual-tier quoting.",
    playLabel: "Play overview video",
    duration: "01:15 · Arabic narration",
    openExternal: "Open video directly on Google Drive",
    quoteCta: "Request a Quote",
  },
} as const;

const ar = {
  brand: "SH للأنظمة الكهربائية والتحكم",
  brandShort: "SH",
  tagline: "اللوحات الكهربائية · التحكم · ATS · BMS · مكاوي البخار",
  nav: {
    home: "الرئيسية",
    about: "من نحن",
    solutions: "الحلول",
    steamIron: "مكاوي البخار",
    products: "المنتجات",
    guides: "الأدلة الهندسية",
    process: "آلية العمل",
    industries: "القطاعات",
    coverage: "التغطية",
    workshop: "الورشة",
    quote: "مقايسة",
    whatsapp: "واتساب",
    menu: "القائمة",
    close: "إغلاق",
  },
  hero: {
    headline:
      "لوحات كهربائية وغلايات مكاوي البخار — تجميع منظم ومقايسة بفئتين.",
    support:
      "لوحات التوزيع، ومكاوي البخار الصناعية والغلايات (2–36+ كيلووات)، وكنترول المحركات وATS وVFD وPLC وBMS والفاير في القاهرة الكبرى.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "واتساب",
  },
  about: {
    eyebrow: "عن SH",
    title: "ورشة لوحات كهربائية وتجميع مكاوي وغلايات بخار للمصانع والمقاولين",
    body: "SH للأنظمة الكهربائية والتحكم يصمم ويجمع ويختبر ويشغّل اللوحات الكهربائية ووحدات مكاوي البخار الصناعية والغلايات — من لوحات التوزيع وكنترول المحركات وATS وVFD وPLC وBMS والفاير إلى غلايات ووحدات الكي (2–36+ كيلووات) لمصانع الملابس والمغاسل في القاهرة الكبرى.",
    body2:
      "نعمل من ورشتنا في جسر السويس مع التسليم إلى العبور والعاشر من رمضان و6 أكتوبر والسلام وطريق الإسماعيلية الصحراوي. تتيح كل مقايسة مقارنة الخيار الاقتصادي والممتاز لمطابقة متطلبات الموقع والميزانية قبل بدء التجميع.",
    deliverablesLabel: "ما يُسلَّم مع كل لوحة",
    deliverables: [
      "مخطط CAD كما بُني في جيب الباب",
      "أسلاك مرقّمة مع علامات كابلات",
      "فيرولات / عراوي معزولة على النهايات",
      "فحوص عزل واستمرارية قبل التسليم",
      "ضمان تجميع لمدة سنة",
    ],
    moreCta: "من نحن",
    whoTitle: "من نحن",
    whoBody:
      "SH ورشة تجميع لوحات كهربائية يقودها السيد هاني. نركز على ممارسة هندسية منضبطة — أسلاك داخل مجارٍ، خطوط مكونات أصلية حسب الفئة، وتوثيق فني يرافق اللوحة في الموقع — بعيداً عن الوعود الشكلية.",
    focusTitle: "محاور تركيزنا",
    focus: [
      {
        title: "نطاق لوحات كامل",
        body: "توزيع (MDB/SDB/DB) وكنترول محركات وATS وVFD وPLC/HMI وBMS وفاير وPFC ومكاوي بخار صناعية وغلايات — نفس معيار الورشة لكل الأنواع.",
      },
      {
        title: "مقايسة بفئتين",
        body: "خيار اقتصادي (الفئة الثانية) وممتاز (الفئة الأولى) لنفس الواجب لتمكين المقاول من المقارنة قبل اعتماد الطلب.",
      },
      {
        title: "انضباط الورشة",
        body: "ترقيم وفيرولات وترميز ألوان ومخططات As-Built ليعمل فريق الصيانة على اللوحة بوضوح تام دون تخمين.",
      },
      {
        title: "تسليم جاهز للموقع",
        body: "اختبار في الورشة قبل التسليم، مع دعم تشغيل لما يكون ضمن الاتفاق.",
      },
    ],
  },
  why: {
    eyebrow: "لماذا يختار المقاولون SH",
    title: "مقايسة شفافة. لوحات قابلة للصيانة. مخططات واضحة.",
    support:
      "للمشترين الذين يقارنون الخيار الاقتصادي بالممتاز قبل اعتماد الطلب — لا بعد استلام لوحة غير منظمة.",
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
      "نطاق كامل للوحات الكهربائية وتجميع مكاوي البخار الصناعية والغلايات — توزيع، غلايات بخار، كنترول، BMS، وفاير. أرسل طلبك ونرد بمقايسة اقتصادي وممتاز.",
    items: [
      {
        id: "distribution",
        title: "لوحات التوزيع الكهربائية",
        body: "لوحات MDB وSDB وDB للإضاءة والقوى — توزيع رئيسي وفرعي للمواقع الصناعية والتجارية.",
      },
      {
        id: "steam-iron",
        title: "مكاوي البخار الصناعية والغلايات",
        body: "تخصص أساسي بالورشة: تجميع مكاوي البخار الصناعية ووحدات الغلايات (2–36+ كيلووات) ولوحات التحكم IP54 لمصانع الملابس والمغاسل والفنادق.",
      },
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
        id: "bms",
        title: "لوحات BMS",
        body: "كابينات إدارة المباني للتكييف والعدادات ومقاولي أتمتة المباني الذين يحتاجون I/O مرتب ومخططات واضحة.",
      },
      {
        id: "fire",
        title: "إنذار ومكافحة الحريق",
        body: "كابينات إنذار حريق ولوحات طلمبات / مناطق مكافحة حريق لحزم المقاولين التي تحتاج نهايات مرتبة.",
      },
      {
        id: "pfc",
        title: "تحسين معامل القدرة",
        body: "بنوك مكثفات لتقليل غرامات الشبكة واستقرار الأحمال الصناعية.",
      },
    ],
  },
  steamSpotlight: {
    eyebrow: "تخصص أساسي في ورشة SH",
    title: "تجميع مكاوي البخار الصناعية ووحدات التحكم للغلايات",
    support:
      "تخصص أساسي وليس خدمة جانبية — نصمّم ونُجمّع ونُوصل ونختبر وحدات مكاوي البخار الصناعية الكاملة، وغلايات الخطوط المتعددة (2–36+ كيلووات)، ولوحات التحكم البديلة الجاهزة للتركيب لتشغيل مصانع الملابس والمغاسل على مدار الساعة دون أعطال.",
    priceNote: "النطاق الاسترشادي: 6,000 – 25,000 جنيه",
    specs: [
      { label: "القدرات المتاحة", value: "من 2–3.5 كيلووات (مكواة 220V) حتى 12–36+ كيلووات (متعدد 380V)" },
      { label: "الحماية والأمان", value: "حساس انخفاض المياه، PID/ثيرموستات، مفتاح ضغط وصمامات سولينويد نحاس" },
      { label: "معيار التوصيل", value: "أسلاك سيليكون مقاومة للحرارة، فيرولات مرقّمة ومخطط As-Built" },
      { label: "تحديث الغلايات", value: "لوحات IP54 بديلة جاهزة للغلايات الإيطالي والتركي والصيني القائمة" },
    ],
    primaryCta: "تفاصيل مكاوي البخار والغلايات",
    quoteCta: "اطلب مقايسة مكواة / غلاية بخار",
    whatsappCta: "واتساب لمكاوي البخار",
    whatsappPrefill:
      "مرحبًا — أحتاج مقايسة لمكاوي البخار الصناعية / وحدات الغلايات (العدد + القدرة).",
  },
  ctaBand: {
    eyebrow: "جاهز لتسعير لوحة أو غلاية بخار؟",
    title: "أرسل مواصفات اللوحة أو عدد المكاوي — واحصل على خيار اقتصادي + ممتاز.",
    support:
      "واتساب لأسرع ملخص، أو النموذج لطلب مقايسة منظم بالفئتين.",
    cta: "اطلب مقايسة الآن",
    whatsapp: "راسلنا على واتساب",
    whatsappPrefill:
      "مرحبًا — أحتاج مقايسة بفئتين للوحة كهربائية أو مكاوي بخار صناعية / غلاية.",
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
      "6 أكتوبر",
      "السلام",
      "طريق الإسماعيلية الصحراوي",
      "القاهرة الكبرى",
    ],
    note: "محافظات أخرى بالتنسيق — اذكر موقع المشروع في طلب المقايسة.",
  },
  stickyWhatsapp: {
    label: "مقايسة واتساب",
    prefill:
      "مرحبًا من موقع SH — أحتاج مقايسة لوحة كهربائية أو مكاوي بخار صناعية / غلاية.",
  },
  products: {
    eyebrow: "الكتالوج",
    title: "منتجات شائعة",
    support:
      "نطاقات سعر استرشادية بالجنيه المصري للتركيبات الشائعة — المقايسة النهائية بعد قدرة المحرك وفئة الماركات.",
    priceLabel: "نطاق السعر",
    from: "تقريبًا",
    cta: "عرض صور المنتج",
    downloadCatalog: "تحميل كتالوج المنتجات (PDF)",
    disclaimer:
      "الأسعار استرشادية لبدايات شائعة (غالبًا الفئة الثانية / قدرات معتادة). حجم الحاوية والأمبير وفئة الماركات وخيارات الموقع تغيّر السعر النهائي. نوفر مقايسة بالفئتين عند الطلب.",
  },
  industries: {
    eyebrow: "لمن نبني",
    title: "القطاعات والشركاء",
    support:
      "نفس معايير الورشة — سواء تجميع مكاوي وغلايات بخار لمصانع الملابس أو لوحات توزيع أو تشغيل آبار أو كابينات BMS أو مكافحة حريق.",
    items: [
      {
        title: "مصانع الملابس والمغاسل الصناعية",
        body: "خطوط الملابس الجاهزة ومحطات الكي والتشطيب ومغاسل الفنادق والمستشفيات التي تحتاج وحدات مكاوي وغلايات بخار مجمّعة وتحديث لوحات قابلة للصيانة.",
      },
      {
        title: "آبار المياه والطلمبات",
        body: "مقاولو الحفر ومورّدو الطلمبات الغاطسة — لوحات DOL وستار/دلتا وسوفت ستارتر وVFD للآبار ومحطات الرفع.",
      },
      {
        title: "المولدات والطاقة الحرجة",
        body: "لوحات ATS للوكلاء والمواقع لنقل آمن بين الشبكة والمولد مع إنترلوك وحماية أطوار.",
      },
      {
        title: "التكييف وBMS ومكافحة الحريق",
        body: "لوحات محركات وBMS وإنذار / مكافحة حريق لحزم المقاولين التي تحتاج نهايات نظيفة ومخططات واضحة.",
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
        q: "هل تجمعون مكاوي البخار الصناعية ولوحات تحكم الغلايات؟",
        a: "نعم — وهو تخصص أساسي في ورشة SH. نُجمّع وحدات مكاوي بخار وغلايات كاملة بقدرات 2–36+ كيلووات لمصانع الملابس والمغاسل، كما نبني لوحات تحكم IP54 بديلة وجاهزة للتركيب بحماية نقص المياه وأسلاك سيليكون مرقّمة مقاومة للحرارة.",
      },
      {
        q: "ما الفرق بين الاقتصادي والممتاز؟",
        a: "الاثنان يستخدمان ماركات صناعية أصلية. الممتاز (الفئة الأولى) عادة شنايدر أو ABB أو سيمنز أو أومرون. الاقتصادي (الفئة الثانية) يستخدم خطوطاً صناعية أوفر تكلفة مثل LS وCHINT ودلتا ولوفاتو وتنس وMean Well وكابلات السويدي — لنفس الواجب بميزانية أضيق.",
      },
      {
        q: "ماذا تحتاجون للمقايسة؟",
        a: "نوع اللوحة (توزيع أو مكاوي بخار/غلايات أو محركات أو ATS أو VFD أو PLC أو BMS أو فاير أو PFC) وقدرة المحرك أو السخان والجهد (220 أو 380 فولت) والفئة المفضلة وموقع المشروع. مخطط أحادي أو داتا شيت يسرّع العمل.",
      },
      {
        q: "هل تعملون في لوحات التحكم فقط؟",
        a: "لا. نبني نطاق اللوحات الكهربائية كامل — توزيع (MDB/SDB/DB) وتجميع مكاوي البخار الصناعية والغلايات وكنترول محركات وATS/VFD/PLC وكابينات BMS ولوحات إنذار ومكافحة حريق وتحسين معامل القدرة — بنفس معايير الأسلاك والتوثيق.",
      },
      {
        q: "هل أسعار الموقع ثابتة؟",
        a: "لا. نطاقات الكتالوج استرشادية للبداية. السعر النهائي يعتمد على حجم الكابينة والتيار أو قدرة السخان وفئة الماركات وخيارات الموقع. نؤكّد الاقتصادي والممتاز بعد ملخصك.",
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
        a: "القاهرة الكبرى والمناطق الصناعية بما فيها العبور والعاشر من رمضان و6 أكتوبر وجسر السويس والسلام وطريق الإسماعيلية الصحراوي. محافظات أخرى بالتنسيق.",
      },
    ],
  },
  quote: {
    eyebrow: "مقايسة سريعة",
    title: "اطلب مقايسة بالفئتين",
    support: "أرسل نوع اللوحة وملاحظات الحمل أو المحرك — نرد بمقايسة اقتصادي وممتاز.",
    panelType: "نوع اللوحة",
    power: "المحرك / الحمل",
    powerPlaceholder: "مثال: 15",
    powerUnit: "الوحدة",
    unitIrons: "مكواة",
    voltage: "مصدر التغذية",
    voltage380: "380 فولت · 3 فاز",
    voltage220: "220 فولت · 1 فاز",
    brandTier: "فئة الماركات",
    tierBoth: "الاثنان معاً — مقارنة الاقتصادي والممتاز",
    tier1: "الفئة الأولى — ممتاز",
    tier1Brands: "Schneider / ABB / Siemens / Omron",
    tier2: "الفئة الثانية — اقتصادي",
    tier2Brands: "LS / CHINT / Delta / Lovato",
    name: "الاسم / الشركة",
    phone: "الهاتف",
    location: "موقع المشروع",
    locationPlaceholder: "مثال: العاشر من رمضان، العبور، 6 أكتوبر",
    notes: "ملاحظات",
    notesPlaceholder:
      "قدرة المحرك أو السخان، عدد المكاوي، ملاحظات المخطط الأحادي، أو موعد التسليم المطلوب…",
    submit: "اطلب مقايسة الآن",
    whatsapp: "إرسال عبر واتساب",
    callDirectly: "اتصل مباشرة",
    success: "تم الاستلام. سنتابع معك بخياري الفئتين.",
    whatsappFallbackHint:
      "يمكنك أيضاً إرسال الملخص مباشرة عبر واتساب لرد أسرع.",
    successWhatsapp:
      "تم فتح واتساب ببيانات طلبك — اضغط «إرسال» في واتساب ليصلنا الطلب فوراً.",
    sending: "جارٍ الإرسال…",
    error:
      "تعذّر إرسال النموذج. استخدم زر واتساب — بياناتك مُعبّأة وجاهزة للإرسال.",
    required: "مطلوب",
  },
  pages: {
    serviceEyebrow: "الحل",
    applicationsLabel: "تطبيقات شائعة",
    galleryLabel: "صور اللوحات",
    gallerySupport: "صور توضيحية لهذه الفئة من الحلول.",
    productEyebrow: "منتج",
    productGalleryLabel: "صور المنتج",
    productGallerySupport:
      "صور خاصة بهذا المنتج فقط — وليست صور ورشة عامة مكررة.",
    photoReference: "صورة مرجعية",
    previewPhoto: "معاينة",
    closePreview: "إغلاق المعاينة",
    prevPhoto: "الصورة السابقة",
    nextPhoto: "الصورة التالية",
    photoPending: "صور أعمال حديثة عند الطلب",
    photoPendingNote:
      "نعرض صوراً حقيقية خاصة بكل نوع لوحة فقط. اطلب عبر واتساب صوراً لأعمال حديثة من هذا النوع.",
    photoPendingCta: "اطلب الصور على واتساب",
    quoteThis: "اطلب مقايسة لهذا النوع",
    specsLabel: "المواصفات الفنية",
    configurationsLabel: "التجهيزات والقدرات القياسية",
    standardsLabel: "معايير الأمان والتجميع بالورشة",
    faqLabel: "أسئلة شائعة",
    relatedTitle: "حلول ذات صلة",
    relatedProductsTitle: "منتجات ذات صلة",
    matchingProductsTitle: "منتجات وأسعار استرشادية مطابقة",
    relatedGuidesTitle: "أدلة هندسية ذات صلة",
    viewServiceSpecs: "عرض المواصفات الهندسية ودليل التصميم",
    guidesEyebrow: "مكتبة هندسية",
    guidesIndexTitle: "الأدلة الهندسية وحساب اللوحات",
    guidesIndexSupport:
      "أدلة فنية عملية للمقاولين ومهندسي الصيانة ومصانع الملابس في مصر — حساب السعات، معايير الحماية، والمقارنة بين الفئة الأولى والثانية.",
    guidesMetaTitle:
      "أدلة هندسية للوحات الكهربائية في مصر | ATS وVFD وPFC وغلايات — SH",
    guidesMetaDescription:
      "أدلة هندسية شاملة في مصر: الفرق بين ستار/دلتا والسوفت ستارتر وVFD، حساب لوحة ATS، تحسين معامل القدرة PFC، لوحات MDB، وغلايات البخار.",
    readGuide: "اقرأ الدليل ←",
    minutesRead: "دقائق قراءة",
    keyTakeawaysLabel: "أهم النقاط الهندسية",
    tocLabel: "محتويات الدليل",
    areasOtherTitle: "مناطق صناعية أخرى نخدمها",
    backHome: "→ العودة للرئيسية",
    productsTitle: "منتجات شائعة",
    productsSupport:
      "نطاقات سعر استرشادية بالجنيه — افتح المنتج لصوره الخاصة ثم اطلب مقايسة بفئتين.",
    productsMetaTitle: "كتالوج اللوحات الكهربائية | أسعار — SH القاهرة",
    productsMetaDescription:
      "لوحات توزيع وDOL وستار/دلتا وسوفت ستارتر وVFD وATS وPLC وBMS وفاير وPFC ومكاوي بخار صناعية وغلايات بنطاقات سعر استرشادية. مقايسة بفئتين عبر واتساب.",
    quotePageTitle: "اطلب مقايسة بالفئتين",
    quotePageSupport:
      "شارك نوع اللوحة وملاحظات الحمل أو المحرك — نرجع خياراً اقتصادياً وممتازاً.",
    quoteMetaTitle: "اطلب مقايسة | لوحات بفئتين — SH",
    quoteMetaDescription:
      "اطلب مقايسة اقتصادية وممتازة للوحات التوزيع وATS وVFD والمحركات وPLC وBMS والفاير وPFC ومكاوي البخار الصناعية والغلايات. واتساب أو نموذج — القاهرة الكبرى.",
    solutionsIndexTitle: "كل الحلول",
    solutionsIndexSupport:
      "افتح صفحة الحل للمواصفات والتطبيقات ورابط مقايسة جاهز.",
    solutionsMetaTitle: "حلول اللوحات الكهربائية | توزيع ATS BMS فاير — SH",
    solutionsMetaDescription:
      "تصفّح حلول التوزيع وATS وVFD والمحركات وPLC وBMS والفاير وPFC ومكاوي البخار الصناعية والغلايات. مقايسة بفئتين للمقاولين في القاهرة الكبرى.",
    industriesTitle: "القطاعات والشركاء",
    industriesSupport:
      "لمن نبني في القاهرة الكبرى — اقرأ الملخص ثم اطلب مقايسة بالفئتين.",
    industriesMetaTitle: "القطاعات | لوحات كهربائية — SH القاهرة",
    industriesMetaDescription:
      "آبار ومولدات وتكييف وBMS ومصانع وOEM ومزارع. لوحات كهربائية بفئتين لمقاولي القاهرة الكبرى.",
    processTitle: "من الملخص إلى التشغيل",
    processSupport:
      "كيف تسلّم SH اللوحات — ملخص وتصميم وتجميع واختبار وتسليم.",
    processMetaTitle: "آلية العمل | من الملخص للتسليم — SH",
    processMetaDescription:
      "مسار تسليم SH: ملخص وتصميم وتجميع واختبار ودعم تشغيل في القاهرة الكبرى.",
    coverageTitle: "القاهرة الكبرى والمناطق الصناعية",
    coverageSupport:
      "نطاق الخدمة وموقع الورشة — جسر السويس، مع تسليم عبر القاهرة الكبرى.",
    coverageMetaTitle: "التغطية | ورشة لوحات القاهرة الكبرى — SH",
    coverageMetaDescription:
      "SH تغطي القاهرة الكبرى والعبور والعاشر من رمضان و6 أكتوبر وجسر السويس والسلام وطريق الإسماعيلية الصحراوي.",
    workshopTitle: "معايير الورشة والمعرض",
    workshopSupport:
      "انضباط هندسي وصور كابينات حقيقية — ثم اطلب مقايسة بالفئتين.",
    workshopMetaTitle: "الورشة والجودة | SH القاهرة",
    workshopMetaDescription:
      "أسلاك مرتبة ومكونات أصلية ومخططات as-built ومعرض الورشة. مقايسة بفئتين عبر واتساب.",
    aboutTitle: "عن SH للأنظمة الكهربائية والتحكم",
    aboutSupport:
      "بناء لوحات لمقاولي القاهرة الكبرى — توزيع وكنترول وBMS وفاير — بمقايسة بفئتين وتوثيق ورشة.",
    aboutMetaTitle: "من نحن | SH للأنظمة الكهربائية والتحكم القاهرة",
    aboutMetaDescription:
      "تعرّف على SH — بناء لوحات توزيع وATS وVFD وPLC وBMS وفاير في القاهرة الكبرى. مقايسة بفئتين ومخططات as-built.",
  },
  footer: {
    area: "خدمة القاهرة الكبرى والمناطق الصناعية",
    rights: "جميع الحقوق محفوظة.",
    privacy: "الخصوصية",
    explore: "استكشف",
    solutions: "حلول اللوحات",
    areas: "المناطق الصناعية",
    resources: "الأدلة والمصادر",
  },
  privacy: {
    eyebrow: "قانوني",
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: ديسمبر 2026",
    metaTitle: "سياسة الخصوصية | SH للأنظمة الكهربائية والتحكم",
    metaDescription:
      "كيف تتعامل SH للأنظمة الكهربائية والتحكم مع طلبات المقايسة وواتساب وتحليلات الموقع في مصر.",
    intro:
      "SH للأنظمة الكهربائية والتحكم («نحن») يبني اللوحات الكهربائية ولوحات التحكم في القاهرة الكبرى. توضح هذه الصفحة ما نجمعه عند استخدام الموقع أو التواصل لطلب مقايسة.",
    contactTitle: "للتواصل بشأن الخصوصية",
    sections: [
      {
        title: "ما نجمعه",
        body: "عند طلب مقايسة قد نستلم الاسم ورقم الهاتف وموقع المشروع ونوع اللوحة وملاحظات المحرك أو الحمل وتفضيل فئة الماركات والملاحظات التي تكتبها. إذا راسلتنا عبر واتساب أو البريد نستلم ما ترسله عبر تلك القناة. سجلات الخادم والإعلانات قد تتضمن عنوان IP ونوع المتصفح والصفحات والمُحيل (بما فيها معاملات حملات UTM).",
      },
      {
        title: "كيف نستخدمه",
        body: "نستخدم هذه المعلومات للرد على طلبات المقايسة وإعداد خياري الاقتصادي والممتاز وتنسيق التسليم أو التشغيل عند الاتفاق وتحسين الموقع. عند تفعيل بكسلات الإعلان (Meta أو TikTok أو LinkedIn أو X) تساعد على قياس أداء الإعلانات وقد تستخدم ملفات تعريف أو معرفات وفق سياسات كل منصة.",
      },
      {
        title: "المشاركة",
        body: "لا نبيع بيانات التواصل. قد تُشارك المعلومات مع واتساب/Meta عند فتح محادثة واتساب، ومع مزوّد توصيل النماذج (Formspree) عند إرسال نموذج المقايسة، ومع مزوّد البريد عند مراسلتنا، ومع منصات الإعلان عند تفعيل البكسل. ماركات المكونات المعروضة في الموقع لا تستلم بيانات نموذجك إلا إذا طلبت إشراكها.",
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
      "SH للأنظمة الكهربائية والتحكم | لوحات كهربائية ومكاوي بخار صناعية — القاهرة",
    description:
      "اطلب لوحات كهربائية بمقايسة بفئتين — توزيع وATS وVFD ومحركات وPLC وBMS وفاير وPFC ومكاوي بخار صناعية وغلايات. أسلاك مرتبة ومخططات as-built وواتساب. القاهرة الكبرى والمناطق الصناعية.",
  },
  introVideo: {
    eyebrow: "فيديو تعريفي",
    title: "شاهد في دقيقة: من نحن وماذا ننفّذ في SH",
    body: "جولة سريعة بالشرح الصوتي داخل نطاق عمل ورشتنا في جسر السويس — لوحات التوزيع والتحويل التلقائي ATS والمحركات وVFD والأتمتة وBMS والفاير ومكاوي البخار والغلايات (2–36+ كيلووات)، معيار التجميع المرقّم، ونظام المقايسة بفئتين.",
    playLabel: "تشغيل الفيديو التعريفي",
    duration: "01:15 · شرح صوتي بالعربية",
    openExternal: "فتح الفيديو مباشرة على Google Drive",
    quoteCta: "اطلب مقايسة الآن",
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
