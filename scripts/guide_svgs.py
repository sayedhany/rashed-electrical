"""Crisp IEC-style SVG electrical schematics for all 14 SH products."""

from __future__ import annotations

NAVY = "#0F233C"
ORANGE = "#F26522"
BLUE = "#1D4ED8"
GREEN = "#15803D"
RED = "#DC2626"
AMBER = "#B45309"
SLATE = "#F4F6F9"
MUTED = "#5A6B7D"
LINE = "#CBD5E1"


def _wrap(inner: str, title_ar: str, subtitle_en: str, height: int = 230) -> str:
    return f"""
<div class="svg-card">
  <div class="svg-head">
    <span class="svg-title">{title_ar}</span>
    <span class="svg-sub" dir="ltr">{subtitle_en}</span>
  </div>
  <svg viewBox="0 0 760 {height}" width="100%" xmlns="http://www.w3.org/2000/svg" class="schematic-svg">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="{NAVY}"/>
      </marker>
      <marker id="arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="{ORANGE}"/>
      </marker>
    </defs>
    <rect x="1" y="1" width="758" height="{height - 2}" rx="6" fill="#FFFFFF" stroke="{LINE}" stroke-width="1"/>
    {inner}
  </svg>
</div>
"""


def _box(
    x: float,
    y: float,
    w: float,
    h: float,
    title: str,
    sub: str = "",
    fill: str = SLATE,
    stroke: str = NAVY,
    title_color: str = NAVY,
    sub_color: str = MUTED,
) -> str:
    sub_html = (
        f'<div style="font-size:7.6px;line-height:1.22;color:{sub_color};margin-top:1px;">{sub}</div>'
        if sub
        else ""
    )
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" '
        f'fill="{fill}" stroke="{stroke}" stroke-width="1.4"/>'
        f'<foreignObject x="{x + 2}" y="{y + 1}" width="{w - 4}" height="{h - 2}">'
        f'<div xmlns="http://www.w3.org/1999/xhtml" dir="rtl" '
        f'style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;'
        f'align-items:center;text-align:center;font-family:SHArabic,SHLatin,sans-serif;padding:0 3px;overflow:hidden;">'
        f'<div style="font-size:9.3px;font-weight:700;line-height:1.2;color:{title_color};">{title}</div>'
        f'{sub_html}'
        f'</div></foreignObject>'
    )


def _wire(
    x1: float,
    y1: float,
    x2: float,
    y2: float,
    color: str = NAVY,
    w: float = 1.6,
    dash: str = "",
    arrow: bool = False,
) -> str:
    da = f' stroke-dasharray="{dash}"' if dash else ""
    mk = ' marker-end="url(#arr)"' if arrow else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{w}"{da}{mk}/>'


def _lbl(x: float, y: float, text: str, color: str = MUTED, size: int = 9, anchor: str = "middle", bold: bool = False) -> str:
    fw = "700" if bold else "400"
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}" font-weight="{fw}" fill="{color}">{text}</text>'


def _section_label(x: float, y: float, w: float, text: str, bg: str = NAVY) -> str:
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="20" rx="3" fill="{bg}"/>'
        f'<text x="{x + w/2}" y="{y + 13.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">{text}</text>'
    )


def svg_steam_iron() -> str:
    inner = ""
    # Left half: Power circuit (380V/220V -> MCB -> KM1/KM2 -> Heaters + Pump + Iron)
    inner += _section_label(14, 12, 355, "دائرة القوى (Power Circuit — 220V / 380V)", NAVY)
    inner += _box(24, 42, 95, 34, "L1 / L2 / L3 / N", "تغذية 380V أو 220V", "#EEF2FF", BLUE, BLUE)
    inner += _wire(119, 59, 145, 59, RED, 2, arrow=True)
    inner += _box(147, 42, 85, 34, "Q1 Main MCB", "قاطع رئيسي + RCD")
    inner += _wire(232, 59, 258, 59, RED, 2, arrow=True)
    inner += _box(260, 42, 100, 34, "KM1 / KM2", "كونتاكتور السخان (AC-3)", "#FFF7ED", ORANGE, NAVY)

    # Branch down to Heaters
    inner += _wire(310, 76, 310, 102, ORANGE, 2, arrow=True)
    inner += _box(242, 104, 122, 42, "سخانات الغلاية (Heaters)", "2–36 kW (سلك سيليكون)", "#FEF2F2", RED, RED)

    # Branch down to Pump + Iron from Q1
    inner += _wire(189, 76, 189, 102, NAVY, 1.5)
    inner += _wire(189, 102, 74, 102, NAVY, 1.5)
    inner += _wire(74, 102, 74, 114, NAVY, 1.5, arrow=True)
    inner += _wire(189, 102, 189, 114, NAVY, 1.5, arrow=True)
    inner += _box(22, 116, 102, 36, "طلمبة التغذية", "Q2 MCB + KM-P")
    inner += _box(134, 116, 100, 36, "سخان المكواة", "800–1200W + ثيرموستات")

    # Solenoid & Steam pipe note
    inner += _box(22, 166, 342, 46, "المسار الميكانيكي والكهربائي للبخار (Steam Path)", "الغلاية (3–5.5 bar) → صمام سولينويد نحاس (220V) ← سويتش يد المكواة → قاعدة المكواة", "#F0FDF4", GREEN, GREEN)

    # Right half: Control & Safety Interlock Chain
    inner += _section_label(390, 12, 356, "دائرة التحكم والأمان (Control & Dry-Fire Interlock)", ORANGE)
    inner += _box(400, 44, 72, 34, "Q-Ctrl 6A", "فيوز تحكم")
    inner += _wire(472, 61, 490, 61, NAVY, 1.5, arrow=True)
    inner += _box(492, 44, 72, 34, "E-Stop", "إيقاف طوارئ", "#FEF2F2", RED, RED)
    inner += _wire(564, 61, 582, 61, NAVY, 1.5, arrow=True)
    inner += _box(584, 44, 154, 34, "حساس نقص المياه (WLR)", "NC/NO — فصل فوري عند الجفاف", "#FEF2F2", RED, RED)

    # Down to Pressure switch + PID + Coil
    inner += _wire(661, 78, 661, 102, NAVY, 1.5)
    inner += _wire(661, 102, 456, 102, NAVY, 1.5)
    inner += _wire(456, 102, 456, 112, NAVY, 1.5, arrow=True)
    inner += _box(400, 114, 112, 38, "مفتاح الضغط (PS)", "فصل عند 4.5 bar", "#FFF7ED", ORANGE)
    inner += _wire(512, 133, 530, 133, NAVY, 1.5, arrow=True)
    inner += _box(532, 114, 102, 38, "PID / ثيرموستات", "حساس PT100 / K")
    inner += _wire(634, 133, 652, 133, NAVY, 1.5, arrow=True)
    inner += _box(654, 114, 84, 38, "بوبينة KM1", "A1 / A2 + N", "#EEF2FF", BLUE, BLUE)

    # Second control branch: Auto-Fill Pump & Low Water Alarm
    inner += _box(400, 168, 162, 44, "تحكم الطلمبة الأوتوماتيك", "حساس منسوب (Low/High) → KM-Pump", SLATE, NAVY)
    inner += _box(576, 168, 162, 44, "إنذار وحماية إضافية", "صمام أمان ميكانيكي + لمبة نقص مياه", "#FFF7ED", ORANGE)
    return _wrap(inner, "مخطط توصيل وحدة الغلاية والمكواة البخارية (قوى + تحكم + أمان)", "Steam Iron & Boiler Power / Control / Interlock Schematic", 226)


def svg_dol() -> str:
    inner = ""
    # Left: Power circuit
    inner += _section_label(14, 12, 310, "دائرة القوى (Power Circuit — 380V 3-Ph)", NAVY)
    inner += _box(84, 42, 170, 28, "L1 — L2 — L3 — PE (380V 50Hz)", "", "#EEF2FF", BLUE, BLUE)
    inner += _wire(169, 70, 169, 86, RED, 2, arrow=True)
    inner += _box(94, 88, 150, 28, "Q1 (MCB / MPCB)", "حماية القصر — 3P")
    inner += _wire(169, 116, 169, 130, RED, 2, arrow=True)
    inner += _box(94, 132, 150, 28, "KM1 (Contactor AC-3)", "1-3-5 دخل / 2-4-6 خرج", "#FFF7ED", ORANGE)
    inner += _wire(169, 160, 169, 174, RED, 2, arrow=True)
    inner += _box(94, 176, 150, 26, "F1 Thermal Overload", "ضبط على FLA المحرك")
    inner += _wire(169, 202, 169, 214, NAVY, 2, arrow=True)
    inner += _lbl(169, 224, "M (3~ Motor — U1 / V1 / W1 + PE)", GREEN, 10, bold=True)

    # Right: Control circuit with Latching
    inner += _section_label(344, 12, 402, "دائرة التحكم مع نقطة التعويض (Control + Latching 13-14)", ORANGE)
    inner += _box(356, 44, 62, 32, "Q2 2A", "فيوز تحكم")
    inner += _wire(418, 60, 434, 60, NAVY, 1.5, arrow=True)
    inner += _box(436, 44, 72, 32, "OL 95-96", "نقطة NC أوفرلود", "#FEF2F2", RED, RED)
    inner += _wire(508, 60, 524, 60, NAVY, 1.5, arrow=True)
    inner += _box(526, 44, 72, 32, "STOP (NC)", "زر إيقاف + طوارئ", "#FEF2F2", RED, RED)
    inner += _wire(598, 60, 616, 60, NAVY, 1.5, arrow=True)
    inner += _box(618, 44, 118, 32, "START (NO) 3-4", "زر تشغيل لحظي", "#F0FDF4", GREEN, GREEN)

    # Latch parallel under START
    inner += _wire(608, 60, 608, 104, ORANGE, 1.6)
    inner += _wire(608, 104, 618, 104, ORANGE, 1.6)
    inner += _box(618, 88, 118, 32, "KM1 (13-14 NO)", "نقطة التعويض (Latch)", "#FFF7ED", ORANGE, ORANGE)
    inner += _wire(736, 60, 744, 60, NAVY, 1.5)
    inner += _wire(736, 104, 744, 104, ORANGE, 1.5)
    inner += _wire(744, 60, 744, 148, NAVY, 1.5)
    inner += _wire(744, 148, 696, 148, NAVY, 1.5, arrow=True)

    # Coil & Indicators
    inner += _box(572, 132, 122, 34, "KM1 Coil (A1 / A2)", "تغذية البوبينة → N", "#EEF2FF", BLUE, BLUE)
    inner += _box(356, 132, 198, 34, "لمبات البيان (Indicators)", "خضراء RUN (13-14) · صفراء TRIP (97-98)")
    inner += _box(356, 178, 380, 38, "مبدأ عمل الـ Latching", "عند الضغط على START تمر الكهرباء لبوبينة KM1 فتغلق النقطة المساعدة (13-14) وتحفظ الاستمرارية حتى ضغط STOP أو فصل الأوفرلود 95-96.", SLATE, LINE, NAVY, MUTED)
    return _wrap(inner, "مخطط دائرة القوى والتحكم — لوحة التشغيل المباشر (DOL)", "Direct-On-Line (DOL) Power & Control Schematic", 232)


def svg_star_delta() -> str:
    inner = ""
    inner += _section_label(14, 12, 360, "دائرة القوى — 3 كونتاكتورات ومحرك 6 أطراف", NAVY)
    inner += _box(26, 40, 336, 26, "L1 — L2 — L3 → Q1 MCCB (قاطع رئيسي 3P)", "", "#EEF2FF", BLUE, BLUE)
    # Main KM1, Delta KM2, Star KM3
    inner += _wire(82, 66, 82, 82, RED, 1.8, arrow=True)
    inner += _wire(194, 66, 194, 82, RED, 1.8, arrow=True)
    inner += _box(26, 84, 112, 36, "KM1 Main", "0.58 × FLA")
    inner += _box(144, 84, 102, 36, "KM2 Delta", "0.58 × FLA", "#FFF7ED", ORANGE)
    inner += _box(252, 84, 110, 36, "KM3 Star", "0.33 × FLA (قفل علوي)", "#F0FDF4", GREEN)
    # Mechanical interlock line between KM2 and KM3
    inner += _wire(246, 102, 252, 102, RED, 2.5)
    inner += _lbl(249, 130, "إنترلوك ميكانيكي", RED, 8, bold=True)

    inner += _wire(82, 120, 82, 138, NAVY, 1.6, arrow=True)
    inner += _box(26, 140, 112, 30, "F1 Overload", "ضبط 0.58 × FLA")
    inner += _wire(82, 170, 82, 188, NAVY, 1.6, arrow=True)
    inner += _wire(194, 120, 194, 188, ORANGE, 1.6, arrow=True)
    inner += _wire(307, 120, 307, 175, GREEN, 1.6)
    inner += _wire(307, 175, 224, 175, GREEN, 1.6)
    inner += _wire(224, 175, 224, 188, GREEN, 1.6, arrow=True)
    inner += _box(26, 190, 336, 30, "المحرك 6 أطراف: U1-V1-W1 (من KM1+OL)  |  U2-V2-W2 (من KM2 و KM3)", "", SLATE, NAVY)

    # Right: Control timing sequence
    inner += _section_label(390, 12, 356, "تسلسل دائرة التحكم (Star-Delta Timer + Interlock)", ORANGE)
    inner += _box(400, 44, 105, 34, "OL 95-96 + STOP", "دائرة الحماية والإيقاف", "#FEF2F2", RED, RED)
    inner += _wire(505, 61, 520, 61, NAVY, 1.5, arrow=True)
    inner += _box(522, 44, 102, 34, "START + KM1 Latch", "تشغيل KM1 + تايمر KT")
    inner += _wire(624, 61, 638, 61, NAVY, 1.5, arrow=True)
    inner += _box(640, 44, 98, 34, "تايمر ستار/دلتا", "زمن 5–10 ثوانٍ + وقفة 50ms", "#FFF7ED", ORANGE)

    inner += _wire(689, 78, 689, 98, NAVY, 1.5)
    inner += _wire(485, 98, 689, 98, NAVY, 1.5)
    inner += _wire(485, 98, 485, 110, GREEN, 1.6, arrow=True)
    inner += _wire(650, 98, 650, 110, ORANGE, 1.6, arrow=True)

    inner += _box(400, 112, 165, 42, "المرحلة 1: KM3 Star", "تمر عبر KM2 (NC) إنترلوك كهربائي", "#F0FDF4", GREEN, GREEN)
    inner += _box(576, 112, 162, 42, "المرحلة 2: KM2 Delta", "تمر عبر KM3 (NC) بعد انتهاء KT", "#FFF7ED", ORANGE, ORANGE)

    inner += _box(400, 168, 338, 50, "قاعدة ذهبية لمنع الشورت (Short Circuit)", "لا يجوز أبداً دخول KM2 و KM3 معاً: استخدم تايمر ستار/دلتا بزمن انتقال 50–100ms + إنترلوك ميكانيكي + إنترلوك كهربائي NC متبادل.", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "مخطط دائرة القوى والتحكم — لوحة ستار/دلتا (Star/Delta)", "Star / Delta 6-Lead Motor Starter Schematic", 232)


def svg_soft_starter() -> str:
    inner = ""
    inner += _section_label(14, 12, 355, "دائرة القوى (Soft Starter + External/Internal Bypass)", NAVY)
    inner += _box(24, 42, 100, 34, "L1-L2-L3", "380V 3-Phase", "#EEF2FF", BLUE, BLUE)
    inner += _wire(124, 59, 142, 59, RED, 1.8, arrow=True)
    inner += _box(144, 42, 95, 34, "Q1 MCCB", "قاطع + فيوز سريع")
    inner += _wire(239, 59, 258, 59, RED, 1.8, arrow=True)
    inner += _box(260, 42, 100, 34, "KM1 Main", "كونتاكتور خط اختياري")

    inner += _wire(310, 76, 310, 98, RED, 1.8, arrow=True)
    inner += _box(195, 100, 165, 44, "جهاز السوفت ستارتر (SS)", "ثايرستورات SCR (تدرج الجهد)", "#FFF7ED", ORANGE, NAVY)
    inner += _box(24, 100, 150, 44, "KM-Bypass (تجاوز)", "يدخل عند 100% سرعة لتقليل الحرارة", "#F0FDF4", GREEN, GREEN)
    inner += _wire(174, 122, 195, 122, GREEN, 1.6, dash="4,2")

    inner += _wire(277, 144, 277, 174, NAVY, 2, arrow=True)
    inner += _wire(99, 144, 99, 162, GREEN, 1.6)
    inner += _wire(99, 162, 277, 162, GREEN, 1.6)
    inner += _box(60, 176, 260, 36, "المحرك / الطلمبة (M 3~)", "تسارع ناعم (Ramp-Up) وإيقاف ناعم (Soft-Stop) بلا مطرقة مائية", SLATE, NAVY)

    inner += _section_label(390, 12, 356, "دائرة التحكم والبارامترات الأساسية", ORANGE)
    inner += _box(400, 44, 165, 44, "تغذية الكنترول A1/A2", "220VAC أو 24VDC + حماية فاز")
    inner += _box(578, 44, 160, 44, "مداخل التشغيل DI", "START/STOP + عوامة / مفتاح ضغط")
    inner += _box(400, 102, 165, 48, "مخارج الريليه (Relays)", "RUN / TOR (تشغيل Bypass) + FAULT", "#EEF2FF", BLUE, BLUE)
    inner += _box(578, 102, 160, 48, "الضبط الأساسي (Settings)", "Initial V: 40% · Ramp Up: 10–15s · Soft Stop: 10s", "#FFF7ED", ORANGE)
    inner += _box(400, 164, 338, 48, "التبريد والمسافات داخل اللوحة", "ترك مسافة تهوية 10 سم أعلى وأسفل الجهاز + مروحة طرد بفلتر + ضبط تيار المحرك FLA داخل إعدادات السوفت ستارتر.", SLATE, LINE)
    return _wrap(inner, "مخطط توصيل لوحة السوفت ستارتر (Soft Starter + Bypass)", "Electronic Soft Starter Power & Control Architecture", 226)


def svg_vfd() -> str:
    inner = ""
    inner += _section_label(14, 12, 355, "دائرة القوى — فصل تام عن أسلاك الإشارة (EMC)", NAVY)
    inner += _box(24, 42, 85, 34, "380V 3-Ph", "L1-L2-L3 + PE", "#EEF2FF", BLUE, BLUE)
    inner += _wire(109, 59, 126, 59, RED, 1.8, arrow=True)
    inner += _box(128, 42, 92, 34, "Q1 MCCB", "قاطع دخول مناسب")
    inner += _wire(220, 59, 238, 59, RED, 1.8, arrow=True)
    inner += _box(240, 42, 120, 34, "ملف خنق (اختياري)", "Line Reactor / Filter")

    inner += _wire(300, 76, 300, 96, RED, 1.8, arrow=True)
    inner += _box(120, 98, 240, 48, "محول التردد (VFD / Inverter)", "مدخل R-S-T  →  مخرج U-V-W + PE (تأريض)", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(240, 146, 240, 174, ORANGE, 2.2, arrow=True)
    inner += _box(24, 176, 336, 36, "المحرك / طلمبة البئر (U-V-W) — كابل شيلد معزول عن الكنترول", "ممنوع وضع كونتاكتور بين الـ VFD والمحرك أثناء التشغيل!", "#F0FDF4", GREEN, GREEN)

    # Right: Control, Analog PID & Cooling
    inner += _section_label(390, 12, 356, "إشارات التحكم والـ PID والتهوية (Control & Sensors)", ORANGE)
    inner += _box(400, 44, 165, 44, "مداخل رقمية (DI1 / DI2)", "مفتاح تشغيل Auto/Man + حماية جفاف البئر", SLATE, NAVY)
    inner += _box(578, 44, 160, 44, "دخل تماثلي (AI1 / AI2)", "حساس ضغط 4–20mA أو مقاومة 0–10V", "#EEF2FF", BLUE, BLUE)
    inner += _box(400, 102, 165, 44, "مخارج حالة (RO1 / RO2)", "لمبة RUN + لمبة FAULT / إشارة BMS")
    inner += _box(578, 102, 160, 44, "اتصال RS-485 / Modbus", "ربط مع PLC أو شاشة HMI")
    inner += _box(400, 160, 338, 52, "قواعد التبريد والـ EMC الإلزامية", "مجرى خاص لكابلات القوى ومجرى منفصل لإشارات 4–20mA · مروحة طرد علوية + فلتر سفلي + ثيرموستات لوحة عند 35°C.", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "مخطط توصيل لوحة محول التردد (VFD / Inverter + PID)", "VFD Power, EMC Shielding & PID Pressure Control", 226)


def svg_vfd_tier1() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "معمارية لوحة VFD الفئة الأولى (ABB / Schneider / Siemens) مع دائرة طوارئ Bypass", NAVY)
    inner += _box(24, 44, 110, 36, "Q1 Main MCCB", "تغذية 380V 3-Ph", "#EEF2FF", BLUE, BLUE)
    inner += _wire(134, 62, 164, 62, RED, 2, arrow=True)

    # Split to Drive Path (top) and Bypass Path (bottom)
    inner += _wire(164, 62, 164, 148, RED, 1.8)
    inner += _wire(164, 62, 194, 62, RED, 1.8, arrow=True)
    inner += _wire(164, 148, 194, 148, GREEN, 1.8, arrow=True)

    # Top path: Drive
    inner += _box(196, 44, 110, 36, "Line Choke + EMC", "حماية التوافقيات")
    inner += _wire(306, 62, 326, 62, RED, 1.8, arrow=True)
    inner += _box(328, 44, 148, 36, "Tier 1 Drive (ABB/Sch.)", "ACQ580 / ATV630 / G120", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(476, 62, 496, 62, ORANGE, 1.8, arrow=True)
    inner += _box(498, 44, 108, 36, "KM-Drive", "إنترلوك مع Bypass")

    # Bottom path: Bypass
    inner += _box(196, 130, 145, 36, "مسار الطوارئ (Bypass)", "DOL أو Star/Delta احتياطي", "#F0FDF4", GREEN, GREEN)
    inner += _wire(341, 148, 366, 148, GREEN, 1.8, arrow=True)
    inner += _box(368, 130, 110, 36, "F1 Overload", "حماية المحرك في Bypass")
    inner += _wire(478, 148, 498, 148, GREEN, 1.8, arrow=True)
    inner += _box(498, 130, 108, 36, "KM-Bypass", "إنترلوك ميكانيكي+كهربائي", "#FEF2F2", RED, RED)

    # Interlock vertical line
    inner += _wire(552, 80, 552, 130, RED, 2.2, dash="3,2")
    inner += _lbl(586, 108, "إنترلوك إلزامي", RED, 8.5, bold=True)

    # Merge to Motor
    inner += _wire(606, 62, 628, 62, ORANGE, 1.8)
    inner += _wire(606, 148, 628, 148, GREEN, 1.8)
    inner += _wire(628, 62, 628, 148, NAVY, 2)
    inner += _wire(628, 105, 646, 105, NAVY, 2, arrow=True)
    inner += _box(648, 84, 96, 42, "المحرك (M 3~)", "استمرارية 24/7", "#EEF2FF", BLUE, BLUE)

    inner += _box(24, 180, 720, 34, "تحذير هندسي حاسم في دائرة الـ Bypass", "يُمنع منعاً باتاً دخول KM-Bypass بينما KM-Drive مغلق؛ لأن رجوع 380V على مخارج U-V-W يدمر ترانزستورات IGBT للإنفرتر فوراً!", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "مخطط لوحة VFD الفئة الأولى مع مسار طوارئ (VFD + Interlocked Bypass)", "Tier 1 VFD Panel with Mechanically & Electrically Interlocked Bypass", 226)


def svg_ats() -> str:
    inner = ""
    inner += _section_label(14, 12, 375, "دائرة القوى — نقل آمن بين الشبكة والمولد (4-Pole)", NAVY)
    inner += _box(24, 42, 155, 34, "مصدر 1: الشبكة (Mains)", "L1-L2-L3-N → Q1 MCCB", "#EEF2FF", BLUE, BLUE)
    inner += _box(218, 42, 160, 34, "مصدر 2: المولد (Generator)", "L1-L2-L3-N → Q2 MCCB", "#FFF7ED", ORANGE, NAVY)

    inner += _wire(101, 76, 101, 96, BLUE, 2, arrow=True)
    inner += _wire(298, 76, 298, 96, ORANGE, 2, arrow=True)

    inner += _box(24, 98, 155, 38, "KM-Mains (4P)", "كونتاكتور الشبكة / Motorized")
    inner += _box(218, 98, 160, 38, "KM-Gen (4P)", "كونتاكتور المولد / Motorized")
    inner += _wire(179, 117, 218, 117, RED, 2.6)
    inner += _lbl(198, 111, "إنترلوك", RED, 8, bold=True)
    inner += _lbl(198, 130, "ميكانيكي", RED, 8, bold=True)

    # Common Load Busbar
    inner += _wire(101, 136, 101, 162, NAVY, 2)
    inner += _wire(298, 136, 298, 162, NAVY, 2)
    inner += _wire(101, 162, 298, 162, NAVY, 3)
    inner += _wire(200, 162, 200, 178, NAVY, 2.2, arrow=True)
    inner += _box(72, 180, 256, 32, "بارات الأحمال المشتركة (Common Load Busbar)", "تغذية المصنع / المبنى (100–400A+)", "#F0FDF4", GREEN, GREEN)

    # Right: ATS Controller & Logic
    inner += _section_label(405, 12, 341, "متحكم الـ ATS والتسلسل الزمني والتشغيل", ORANGE)
    inner += _box(415, 42, 320, 44, "متحكم ATS رقمي (Lovato / DSE / Tense)", "قياس 3 فاز شبكة + 3 فاز مولد · أوضاع Auto / Manual / Test", "#FFF7ED", ORANGE, NAVY)
    inner += _box(415, 98, 154, 44, "إشارة Remote Start", "نقطة جافة (Dry Contact) لتشغيل المولد", SLATE, NAVY)
    inner += _box(581, 98, 154, 44, "شاحن بطارية 12/24V", "Float Charger + فيوزات قياس 2A", SLATE, NAVY)
    inner += _box(415, 154, 320, 58, "التسلسل الآمن للتحويل (Changeover Sequence)", "1) انقطاع/خلل الشبكة → 2) فتح KM-Mains → 3) تشغيل المولد + تسخين 15ث → 4) غلق KM-Gen → 5) عودة الشبكة → استقرار 30ث → فصل المولد وغلق الشبكة + تبريد المولد.", "#EEF2FF", BLUE, NAVY, MUTED)
    return _wrap(inner, "مخطط دائرة القوى والتحكم — لوحة التحويل التلقائي (ATS)", "Automatic Transfer Switch (Grid ↔ Generator) Schematic", 226)


def svg_plc() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "معمارية لوحة PLC / HMI الصناعية (فصل 24VDC عن 220/380VAC)", NAVY)
    # Power Supply block
    inner += _box(24, 44, 130, 42, "220VAC → SMPS", "Mean Well 24VDC (5–10A)", "#EEF2FF", BLUE, BLUE)
    inner += _wire(154, 65, 178, 65, BLUE, 1.8, arrow=True)
    inner += _box(180, 44, 120, 42, "فيوزات توزيع 24V", "حماية PLC + HMI + I/O")

    # CPU + HMI
    inner += _wire(300, 65, 324, 65, BLUE, 1.8, arrow=True)
    inner += _box(326, 44, 180, 54, "وحدة الـ PLC المركزية", "Siemens S7-1200 / Delta DVP / Omron", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(506, 71, 548, 71, ORANGE, 1.8, dash="4,2", arrow=True)
    inner += _box(550, 44, 186, 54, "شاشة التشغيل (HMI)", "Ethernet / RS-485 · واجهة عربي/إنجليزي", "#F0FDF4", GREEN, GREEN)

    # Bottom: Inputs -> PLC -> Interposing Relays -> Field
    inner += _box(24, 118, 215, 50, "مداخل رقمية وتماثلية (DI / AI)", "حساسات Proximity · Limit Switches · 4–20mA · أزرار تشغيل", SLATE, NAVY)
    inner += _wire(239, 143, 355, 143, NAVY, 1.6)
    inner += _wire(355, 143, 355, 98, NAVY, 1.6, arrow=True)

    inner += _wire(455, 98, 455, 143, ORANGE, 1.6)
    inner += _wire(455, 143, 495, 143, ORANGE, 1.6, arrow=True)
    inner += _box(497, 118, 239, 50, "مخارج عبر ريليهات ربط (Interposing Relays)", "عزل مخارج الـ PLC عن الكونتاكتورات وصمامات 220V/24V", "#FFF7ED", ORANGE, NAVY)

    inner += _box(24, 180, 712, 34, "دائرة إيقاف الطوارئ السلكية (Hardwired E-Stop)", "زر الطوارئ يقطع تغذية مخارج الكونتاكتورات سلكياً (Safety Relay / Master Control Relay) بشكل مستقل تماماً عن برنامج الـ PLC.", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "معمارية توصيل لوحة الأتمتة (PLC / HMI / 24VDC Architecture)", "Industrial PLC & HMI Control Cabinet Architecture", 226)


def svg_mdb() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "المخطط الأحادي (Single-Line Diagram) — لوحة التوزيع الرئيسية MDB", NAVY)
    inner += _box(280, 40, 200, 32, "تغذية المحول / المصدر الرئيسي", "400V 3-Ph + N + PE (250–1600A+)", "#EEF2FF", BLUE, BLUE)
    inner += _wire(380, 72, 380, 88, RED, 2.5, arrow=True)
    inner += _box(270, 90, 220, 34, "القاطع الرئيسي (ACB / MCCB 3P or 4P)", "قدرة قطع 36–65 kA + محولات تيار CTs", "#FFF7ED", ORANGE, NAVY)

    # Metering & SPD side branches
    inner += _wire(490, 107, 548, 107, BLUE, 1.4, dash="3,2", arrow=True)
    inner += _box(550, 86, 190, 42, "محلل الطاقة الرقمي (Analyzer)", "V / A / kW / PF + لمبات R-S-T + SPD", SLATE, BLUE)

    # Main Copper Busbar
    inner += _wire(380, 124, 380, 142, RED, 3)
    inner += _wire(54, 142, 706, 142, ORANGE, 5)
    inner += _lbl(380, 138, "بارات النحاس الإلكتروليتي الرئيسية (Main Copper Busbars — L1 / L2 / L3 + N + PE)", NAVY, 9, bold=True)

    # 4 Outgoing Feeders
    xs = [100, 270, 440, 610]
    labels = [
        ("مغذي 1 (MCCB)", "لوحة SDB الإنتاج"),
        ("مغذي 2 (MCCB)", "لوحة المحركات / VFD"),
        ("مغذي 3 (MCCB)", "لوحة تحسين معامل القدرة"),
        ("مغذي 4 (Spare)", "توسعات مستقبلية 20%"),
    ]
    for x, (t, s) in zip(xs, labels):
        inner += _wire(x, 142, x, 166, NAVY, 2, arrow=True)
        inner += _box(x - 72, 168, 144, 42, t, s, SLATE, NAVY)

    return _wrap(inner, "المخطط الأحادي للوحة التوزيع الرئيسية (MDB Single-Line Diagram)", "Main Distribution Board (MDB) Busbar & Feeder SLD", 224)


def svg_sdb() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "توزيع الدوائر وموازنة الفازات — لوحة التوزيع الفرعية (SDB / DB)", NAVY)
    inner += _box(24, 46, 145, 40, "كابل التغذية من MDB", "380/220V (3Ph+N+PE)", "#EEF2FF", BLUE, BLUE)
    inner += _wire(169, 66, 192, 66, RED, 2, arrow=True)
    inner += _box(194, 46, 145, 40, "القاطع الرئيسي (4P)", "MCCB / Isolator 63–250A", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(339, 66, 366, 66, RED, 2, arrow=True)
    inner += _box(368, 46, 160, 40, "قواطع التسريب (RCCB)", "حماية 30mA للبرايز / 300mA للقوى", "#FEF2F2", RED, RED)
    inner += _wire(528, 66, 554, 66, NAVY, 2, arrow=True)
    inner += _box(556, 46, 180, 40, "بارات التوزيع (Comb Busbar)", "موازنة الأحمال بين L1 / L2 / L3", SLATE, NAVY)

    # Outgoing circuit groups
    inner += _box(24, 110, 222, 54, "مجموعة الإضاءة (Lighting)", "قواطع MCB 10A / 16A (Type B/C) · سلك 1.5–2.5 mm²", "#F0FDF4", GREEN, GREEN)
    inner += _box(264, 110, 222, 54, "مجموعة البرايز والمكاتب (Sockets)", "قواطع MCB 16A / 20A + RCCB 30mA · سلك 2.5–4 mm²", "#EEF2FF", BLUE, BLUE)
    inner += _box(504, 110, 232, 54, "مجموعة التكييف والقوى (AC / Power)", "قواطع MCB 25A–63A (1P/3P) · سلك 4–16 mm²", "#FFF7ED", ORANGE, NAVY)

    inner += _box(24, 178, 712, 34, "بارات النيوترال (N) والأرضي (PE) المستقلة", "بارة النيوترال معزولة تماماً عن جسم اللوحة (أزرق) · بارة الأرضي مربوطة بجسم اللوحة الصاج والباب (أخضر/أصفر) + جدول دوائر ملصق داخل الباب.", SLATE, LINE)
    return _wrap(inner, "مخطط تنظيم لوحة التوزيع الفرعية (SDB / DB Circuit Architecture)", "Sub-Distribution Board (SDB/DB) Protection & Load Balancing", 224)


def svg_bms() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "معمارية لوحة إدارة المباني (BMS / DDC Interface Cabinet)", NAVY)
    inner += _box(24, 44, 152, 42, "تغذية 230VAC → محول عزل", "24VAC (للمحابس والدمبرات) + 24VDC", "#EEF2FF", BLUE, BLUE)
    inner += _wire(176, 65, 200, 65, BLUE, 1.8, arrow=True)
    inner += _box(202, 44, 186, 42, "متحكم الـ DDC / BACnet", "Honeywell / Siemens / Schneider", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(388, 65, 414, 65, ORANGE, 1.8, dash="4,2", arrow=True)
    inner += _box(416, 44, 152, 42, "اتصال الشبكة (Comms)", "BACnet IP / Modbus RS-485", "#F0FDF4", GREEN, GREEN)
    inner += _box(580, 44, 156, 42, "مفاتيح الباب (HOA)", "Hand - Off - Auto + لمبات بيان")

    # Terminal block strips
    strips = [
        ("DI (مداخل رقمية)", "حالة طلمبات / فلاتر / سريان", "#EEF2FF", BLUE),
        ("DO (مخارج رقمية)", "عبر ريليهات 24V (أوامر تشغيل)", "#FFF7ED", ORANGE),
        ("AI (مداخل تماثلية)", "حساسات حرارة NTC / ضغط 0–10V", "#F0FDF4", GREEN),
        ("AO (مخارج تماثلية)", "تحكم محابس 0–10V / سرعة VFD", SLATE, NAVY),
    ]
    for i, (t, s, fl, st) in enumerate(strips):
        x = 24 + i * 181
        inner += _wire(x + 84, 86, x + 84, 108, st, 1.5, arrow=True)
        inner += _box(x, 110, 169, 52, t, s, fl, st, NAVY)

    inner += _box(24, 178, 712, 34, "قاعدة الترقيم والفصل في لوحات BMS", "كل روزتة وسلك يُرقّم مطابقاً لجدول النقاط (Point Schedule) — فصل فيزيائي تام بين مجاري 230VAC ومجاري إشارات 24V والشبكة.", SLATE, LINE)
    return _wrap(inner, "مخطط توصيل لوحة إدارة المباني (BMS / DDC Panel Layout)", "BMS DDC Controller, HOA & Multi-Tier Terminal Architecture", 224)


def svg_fire_alarm() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "مصفوفة ربط إنذار الحريق (Fire Alarm Interface & HVAC Shutdown Matrix)", RED)
    inner += _box(24, 46, 178, 52, "لوحة إنذار الحريق (FACP)", "مخرج 24VDC / نقاط جافة عند الحريق", "#FEF2F2", RED, RED)
    inner += _wire(202, 72, 236, 72, RED, 2, arrow=True)
    inner += _box(238, 46, 200, 52, "مصفوفة ريليهات الربط (24VDC)", "ريليهات معزولة بلمبات LED ومراقبة", "#FFF7ED", ORANGE, NAVY)

    # 4 Cause & Effect outputs
    outputs = [
        ("فصل وحدات التكييف (AHU)", "نقطة NC تفصل دائرة كنترول التكييف"),
        ("تشغيل مراوح سحب الدخان", "نقطة NO ترسل أمر تشغيل فوري"),
        ("دمبرات الحريق والدخان", "غلق/فتح دمبرات مجاري الهواء"),
        ("إنزال المصاعد (Recall)", "إشارة نزول تلقائي للدور الأرضي"),
    ]
    for i, (t, s) in enumerate(outputs):
        y = 118 + (i // 2) * 50
        x = 24 + (i % 2) * 366
        inner += _box(x, y, 346, 40, t, s, SLATE, NAVY)

    inner += _box(462, 46, 274, 52, "التغذية الاحتياطية والمراقبة", "باور سبلاي 24VDC + بطاريات Backup + لمبات حالة (Normal / Fire / Fault)", "#EEF2FF", BLUE, BLUE)
    return _wrap(inner, "مخطط ربط لوحة واجهة إنذار الحريق (Cause & Effect Interface)", "Fire Alarm Interface & Cause-and-Effect Relay Cabinet", 226)


def svg_firefighting() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "منظومة لوحات غرفة طلمبات مكافحة الحريق (Jockey + Main Electric + Diesel)", RED)
    inner += _box(24, 44, 224, 56, "1. لوحة طلمبة الجوكي (Jockey)", "DOL صغير · تعوض التسريب (تعمل مثلاً عند 8 bar وتفصل 9 bar)", "#EEF2FF", BLUE, BLUE)
    inner += _box(268, 44, 224, 56, "2. الطلمبة الكهربائية الرئيسية", "DOL / Star-Delta / Soft Start · تعمل عند هبوط الضغط (7 bar) ولا تفصل إلا يدوياً", "#FEF2F2", RED, RED)
    inner += _box(512, 44, 224, 56, "3. واجهة طلمبة الديزل (Diesel)", "بطاريتان 12/24V + شاحن مزدوج · تعمل عند 6 bar أو انقطاع الكهرباء", "#FFF7ED", ORANGE, NAVY)

    # Pressure switch bus
    inner += _wire(136, 100, 136, 122, BLUE, 1.8)
    inner += _wire(380, 100, 380, 122, RED, 1.8)
    inner += _wire(624, 100, 624, 122, ORANGE, 1.8)
    inner += _box(24, 124, 712, 38, "مفاتيح الضغط على خط الطرد (Pressure Switches) + مراقبة الفازات", "تدرج الضغوط: الجوكي أولاً → الرئيسية الكهربائية ثانياً → الديزل ثالثاً (احتياطي كامل)", SLATE, NAVY)

    inner += _box(24, 174, 712, 38, "بيانات الباب الإلزامية وإشارات الـ BMS / الإنذار", "لمبات: Power Available · Pump Running · Phase Failure · Low Pressure · سارينة إنذار + مفتاح Test/Auto/Manual · دهان أحمر RAL 3000.", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "مخطط منظومة التحكم في طلمبات مكافحة الحريق", "Firefighting Pump Room Control Sequence (Jockey / Main / Diesel)", 226)


def svg_pfc() -> str:
    inner = ""
    inner += _section_label(14, 12, 732, "مخطط لوحة تحسين معامل القدرة (Automatic PFC Capacitor Bank)", NAVY)
    # Main factory line + CT
    inner += _box(24, 42, 225, 34, "الخط الرئيسي للمصنع (قبل الحمل)", "تركيب محول تيار CT على فازة L1 (S1-S2)", "#EEF2FF", BLUE, BLUE)
    inner += _wire(249, 59, 286, 59, BLUE, 1.6, dash="4,2", arrow=True)
    inner += _box(288, 42, 220, 34, "منظم معامل القدرة (PF Regulator)", "Lovato / Tense · هدف cos φ = 0.96", "#FFF7ED", ORANGE, NAVY)
    inner += _wire(508, 59, 540, 59, NAVY, 1.5, arrow=True)
    inner += _box(542, 42, 194, 34, "التبريد الحراري (Cooling)", "ثيرموستات 35°C → مروحة طرد + فلتر", "#F0FDF4", GREEN, GREEN)

    # Power Bus for Capacitor Steps
    inner += _box(24, 92, 110, 42, "Q0 Main MCCB", "تغذية لوحة المكثفات", SLATE, NAVY)
    inner += _wire(134, 113, 710, 113, ORANGE, 3)

    steps = [("مرحلة 1", "10 kVAR"), ("مرحلة 2", "15 kVAR"), ("مرحلة 3", "25 kVAR"), ("مرحلة 4", "25 kVAR")]
    for i, (st_name, kvar) in enumerate(steps):
        x = 180 + i * 140
        inner += _wire(x + 48, 113, x + 48, 128, NAVY, 1.6, arrow=True)
        inner += _box(x, 130, 120, 46, f"{st_name}: فيوز + KM-Cap", f"مقاومات تخميد → {kvar}", SLATE, NAVY)

    inner += _box(24, 188, 712, 28, "تنبيهات الأمان والحسابات", "استخدم كونتاكتورات مكثفات خاصة فقط · مقاومات تفريغ إلزامية (انتظار 5 دقائق قبل اللمس) · ملفات خنق 7% إذا كانت أحمال VFD > 20%.", "#FEF2F2", RED, RED, NAVY)
    return _wrap(inner, "مخطط دائرة القوى والتحكم — لوحة تحسين معامل القدرة (PFC)", "Automatic Multi-Step Power Factor Correction (PFC) Schematic", 226)


SCHEMATIC_BY_ID = {
    "steam-iron": svg_steam_iron,
    "dol": svg_dol,
    "star-delta": svg_star_delta,
    "soft-starter": svg_soft_starter,
    "vfd": svg_vfd,
    "vfd-abb": svg_vfd_tier1,
    "ats": svg_ats,
    "plc": svg_plc,
    "distribution-mdb": svg_mdb,
    "distribution-sdb": svg_sdb,
    "bms": svg_bms,
    "fire-alarm": svg_fire_alarm,
    "firefighting": svg_firefighting,
    "pfc": svg_pfc,
}
