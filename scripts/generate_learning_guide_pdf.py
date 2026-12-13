#!/usr/bin/env python3
"""Generate the comprehensive 38-page Arabic Engineering, Products, Wiring & Business Guide PDF for SH Electrical & Control Systems."""

from __future__ import annotations

import html
import subprocess
import tempfile
from pathlib import Path

from guide_data import PRODUCTS_DATA
from guide_svgs import SCHEMATIC_BY_ID

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = Path(__file__).resolve().parent / "fonts"
OUT_PDF = ROOT / "SH-Products-Engineering-Learning-Guide-AR.pdf"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

TOTAL_PAGES = 38


def uri(path: Path) -> str:
    return path.resolve().as_uri()


def pub_uri(rel: str) -> str:
    return uri(PUBLIC / rel)


def esc(s: str) -> str:
    return html.escape(s)


def page_header(section_label: str, page_num: int) -> str:
    return f"""
<header class="p-header">
  <div class="p-header-brand">
    <span class="sh-pill">SH</span>
    <span>SH للأنظمة الكهربائية والتحكم</span>
  </div>
  <div class="p-header-meta">{esc(section_label)}</div>
</header>
"""


def page_footer(left_note: str, page_num: int) -> str:
    return f"""
<footer class="p-footer">
  <span>{esc(left_note)}</span>
  <span class="p-num" dir="ltr">Page {page_num} / {TOTAL_PAGES}</span>
</footer>
"""


def build_cover() -> str:
    hero_img = pub_uri("workshop/assembly.jpg")
    return f"""
<section class="page cover-page">
  <div class="accent-bar-rtl"></div>
  <div class="cover-inner">
    <div class="cover-top-row">
      <div class="cover-logo">
        <div class="cover-mark">SH</div>
        <div>
          <div class="cover-brand-en" dir="ltr">SH Electrical &amp; Control Systems</div>
          <div class="cover-brand-ar">SH للأنظمة الكهربائية والتحكم</div>
        </div>
      </div>
      <div class="cover-badge">الدليل الهندسي والتعليمي الشامل · 2026</div>
    </div>

    <div class="cover-hero-text">
      <div class="cover-eyebrow">موسوعة المنتجات · المواصفات · المكونات · التوصيل · تأسيس المشروع</div>
      <h1 class="cover-title">الدليل العملي الكامل لتجميع<br/>اللوحات الكهربائية ومكاوي البخار الصناعية</h1>
      <p class="cover-sub">
        مرجع هندسي وتطبيقي شامل لجميع منتجات المشروع الـ 14 (مكاوي البخار والغلايات، لوحات DOL، ستار/دلتا، السوفت ستارتر، محولات التردد VFD، التحويل التلقائي ATS، أتمتة PLC/HMI، التوزيع MDB/SDB، إدارة المباني BMS، الحريق، وتحسين معامل القدرة PFC) — بالصور الحقيقية، جداول المكونات، حسابات المقاسات، مخططات التوصيل، خطوات التجميع والاختبار، وخطة تحويلها لمشروع تجاري ناجح.
      </p>
      <div class="cover-stats">
        <div class="stat-box"><strong dir="ltr">14</strong><span>منتجاً ولوحة بالتفصيل</span></div>
        <div class="stat-box"><strong dir="ltr">14</strong><span>مخطط توصيل هندسي SVG</span></div>
        <div class="stat-box"><strong dir="ltr">90</strong><span>يوماً خطة تعلّم عملية</span></div>
        <div class="stat-box"><strong dir="ltr">2</strong><span>فئة تسعير (اقتصادي / ممتاز)</span></div>
      </div>
    </div>

    <div class="cover-photo-wrap">
      <img src="{hero_img}" alt="ورشة تجميع لوحات SH الكهربائية" />
      <div class="cover-photo-caption">تجميع واختبار اللوحات الكهربائية والتحكم الصناعي — معيار التوصيل المنظم (Zero-Clutter Engineering)</div>
    </div>

    <div class="cover-footer-bar">
      <div><strong>الموقع الرسمي:</strong> <span dir="ltr">https://sayedhany.github.io/rashed-electrical/ar/</span></div>
      <div><strong>واتساب ومقايسات:</strong> <span dir="ltr">+20 115 580 4733</span></div>
      <div><strong>الورشة:</strong> جسر السويس — القاهرة الكبرى</div>
    </div>
  </div>
</section>
"""


def build_toc() -> str:
    prod_rows = ""
    for idx, p in enumerate(PRODUCTS_DATA):
        pg_start = 7 + idx * 2
        prod_rows += f"""
        <tr>
          <td class="c-num" dir="ltr">{p['num']}</td>
          <td><strong>{esc(p['title_ar'])}</strong><div class="td-sub" dir="ltr">{esc(p['title_en'])}</div></td>
          <td>{esc(p['difficulty'])}</td>
          <td class="c-price" dir="ltr">{esc(p['price'])}</td>
          <td class="c-pg" dir="ltr">{pg_start} – {pg_start + 1}</td>
        </tr>
        """
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("الفهرس الشامل وخريطة الدليل", 2)}
  <div class="content">
    <div class="sec-kicker">TABLE OF CONTENTS · الفهرس الكامل</div>
    <h2 class="sec-title">خريطة الدليل: من الأساسيات الكهربائية حتى تأسيس مشروعك</h2>
    <p class="lead">
      صُمّم هذا المرجع ليكون دليلك العملي الميداني؛ يبدأ بتأسيسك في الكهرباء الصناعية وأدوات الورشة، ثم يشرح كل منتج من المنتجات الـ 14 في صفحتين متكاملتين (صفحة للمواصفات والصور والمكونات والحسابات، وصفحة لمخطط التوصيل والخطوات والاختبار والأعطال)، ويختتم بخطة تعلّم 90 يوماً ومعادلة التسعير والبيع.
    </p>

    <div class="toc-grid-top">
      <div class="toc-block">
        <div class="toc-block-title">القسم 1 — الأساسيات والجداول الذهبية</div>
        <ul>
          <li><span>أساسيات الكهرباء الصناعية والكلاسيك كنترول (220V/380V، NO/NC، Latching)</span><strong dir="ltr">ص 3</strong></li>
          <li><span>قاموس المكونات الأساسية بالرموز (16 مكوّناً صناعياً)</span><strong dir="ltr">ص 4</strong></li>
          <li><span>الجداول الذهبية للحسابات والمقاسات وكود الألوان ومعيار الورشة</span><strong dir="ltr">ص 5</strong></li>
        </ul>
      </div>
      <div class="toc-block">
        <div class="toc-block-title">القسم 2 و 4 — الورشة وبناء المشروع</div>
        <ul>
          <li><span>تجهيز الورشة: العُدد، أجهزة القياس، طاولة الاختبار، والسلامة</span><strong dir="ltr">ص 6</strong></li>
          <li><span>خطة التعلّم العملية في 90 يوماً (من الأسهل للأصعب)</span><strong dir="ltr">ص 35</strong></li>
          <li><span>بزنس اللوحات: التسعير بالفئتين، الماركات المعتمدة، وجلب العملاء</span><strong dir="ltr">ص 36</strong></li>
          <li><span>قائمة فحص التسليم النهائي (FAT Checklist) والضمان والختام</span><strong dir="ltr">ص 37 – 38</strong></li>
        </ul>
      </div>
    </div>

    <div class="sub-heading">القسم 3 — الموسوعة العملية للمنتجات الـ 14 (صفحتان لكل منتج)</div>
    <table class="data-table compact-table">
      <thead>
        <tr>
          <th style="width:7%">#</th>
          <th style="width:41%">المنتج / اللوحة</th>
          <th style="width:24%">مستوى التعلّم</th>
          <th style="width:18%">السعر الاسترشادي</th>
          <th style="width:10%">الصفحات</th>
        </tr>
      </thead>
      <tbody>
        {prod_rows}
      </tbody>
    </table>
  </div>
  {page_footer("دليل المنتجات والتجميع الهندسي — SH للأنظمة الكهربائية والتحكم", 2)}
</section>
"""


def build_fundamentals_page() -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — أساسيات الكهرباء الصناعية والكلاسيك كنترول", 3)}
  <div class="content">
    <div class="sec-kicker">SECTION 01 · ELECTRICAL FUNDAMENTALS</div>
    <h2 class="sec-title">أساسيات يجب إتقانها قبل تجميع أول لوحة كهربائية</h2>
    <p class="lead">
      كل لوحة كهربائية — مهما بدت معقدة من الداخل — تتكون في الحقيقة من نظامين بسيطين ومنفصلين: <strong>دائرة القوى (Power Circuit)</strong> التي تحمل التيار العالي للمحرك أو السخان، و<strong>دائرة التحكم (Control Circuit)</strong> التي تحمل تياراً صغيراً لإعطاء أوامر التشغيل والفصل والحماية.
    </p>

    <div class="two-col">
      <div class="info-card">
        <h3>1. الفرق بين 220V (1 فاز) و 380V (3 فاز)</h3>
        <ul>
          <li><strong>أحادي الطور (220V 1-Phase):</strong> سلك فازة (L) + نيوترال (N) + أرضي (PE). يُستخدم في الإضاءة والبرايز ومكاوي البخار الصغيرة (حتى 3.5 kW) ودوائر الكنترول.</li>
          <li><strong>ثلاثي الطور (380V/400V 3-Phase):</strong> ثلاث فازات (L1, L2, L3) الجهد بين أي فازتين 380V وبين أي فازة والنيوترال 220V. يُستخدم لكل المحركات الصناعية والغلايات الأكبر من 4 kW.</li>
          <li><strong>معادلة التيار للمحرك 3 فاز:</strong> <span dir="ltr">I ≈ P(kW) × 1.9 A</span> (تقريباً عند cos φ = 0.85).</li>
          <li><strong>معادلة التيار للسخان 3 فاز:</strong> <span dir="ltr">I ≈ P(kW) × 1.52 A</span> (لأن السخان حمل أومي cos φ = 1).</li>
          <li><strong>معادلة التيار للسخان 1 فاز (220V):</strong> <span dir="ltr">I ≈ P(kW) × 4.55 A</span>.</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>2. دائرة القوى مقابل دائرة التحكم</h3>
        <ul>
          <li><strong>دائرة القوى (Power):</strong> أسلاك سميكة (2.5 حتى 95 mm² أو بارات نحاس)، تمر عبر القاطع الرئيسي (MCCB/MCB) ثم النقاط الرئيسية للكونتاكتور (1-3-5 دخل / 2-4-6 خرج) ثم الأوفرلود ثم المحرك أو السخان.</li>
          <li><strong>دائرة التحكم (Control):</strong> أسلاك رفيعة (0.75 – 1.5 mm²) محمية بفيوز أو قاطع 2A–6A، وتعمل بجهد 220VAC أو 24VDC (في لوحات الـ PLC والـ BMS والإنذار لزيادة الأمان).</li>
          <li><strong>القاعدة الذهبية:</strong> لا تشغّل أبداً سخاناً أو محركاً مباشرة عبر ثيرموستات أو زر باب أو مخرج PLC! اجعل أداة التحكم تُشغّل <strong>بوبينة كونتاكتور</strong>، والكونتاكتور هو الذي يتحمل تيار الحمل.</li>
        </ul>
      </div>
    </div>

    <div class="two-col" style="margin-top:8px">
      <div class="info-card accent-border">
        <h3>3. فهم نقاط التلامس (NO / NC) والـ Latching</h3>
        <ul>
          <li><strong>النقطة المفتوحة (NO — Normally Open):</strong> مفتوحة في الوضع الطبيعي (لا تمرر كهرباء) وتغلق عند الضغط أو تشغيل البوبينة. أرقامها تنتهي بـ <span dir="ltr">3–4</span> (مثل <span dir="ltr">13–14</span>). مثال: زر التشغيل START.</li>
          <li><strong>النقطة المغلقة (NC — Normally Closed):</strong> مغلقة في الوضع الطبيعي (تمرر كهرباء) وتفتح عند الضغط أو العطل. أرقامها تنتهي بـ <span dir="ltr">1–2</span> (مثل <span dir="ltr">21–22</span>) أو <span dir="ltr">95–96</span> في الأوفرلود. مثال: زر الإيقاف STOP والطوارئ E-Stop.</li>
          <li><strong>نقطة التعويض (Latching / Holding):</strong> لأن زر START لحظي (يرجع عند رفع يدك)، نوصّل نقطة NO مساعدة من الكونتاكتور (13–14) على التوازي مع زر START لتظل البوبينة تعمل حتى نضغط STOP أو يفصل الأوفرلود.</li>
        </ul>
      </div>
      <div class="info-card warn-border">
        <h3>4. الإنترلوك (Interlock) — خط الدفاع الأول ضد الانفجار</h3>
        <p style="margin:0 0 6px; font-size:8.6pt; line-height:1.55;">
          في لوحات <strong>ستار/دلتا</strong> و<strong>التحويل التلقائي ATS</strong> و<strong>دوائر عكس الحركة</strong> و<strong>VFD Bypass</strong> يوجد كونتاكتوران لو عملا معاً لجزء من الثانية يحدث قصر كهربائي مدمر (Short Circuit). لذلك نُطبّق دائماً حمايتين معاً:
        </p>
        <ul>
          <li><strong>الإنترلوك الميكانيكي:</strong> قطعة بلاستيكية/معدنية تُركّب بين الكونتاكتورين تمنع انغلاق أحدهما فيزيائياً ما دام الآخر مغلقاً.</li>
          <li><strong>الإنترلوك الكهربائي:</strong> تمرير سلك بوبينة الكونتاكتور الأول عبر نقطة مغلقة (NC) من الكونتاكتور الثاني، والعكس بالعكس.</li>
        </ul>
      </div>
    </div>

    <div class="callout-navy" style="margin-top:10px">
      <div class="callout-title">كيف تقرأ أي مخطط كهربائي (Schematic) في 30 ثانية؟</div>
      <p>
        ابدأ دائماً من الأعلى (مصدر التغذية L1/L2/L3) واتجه للأسفل حتى الحمل (المحرك/السخان). في دائرة الكنترول تتبّع الخط من قاطع الكنترول (Q2) مروراً بكل نقاط الحماية الموصولة <strong>على التوالي</strong> (95-96 أوفرلود ← حماية فاز ← E-Stop ← STOP ← حساس نقص مياه)؛ أي نقطة تفتح في هذه السلسلة توقف اللوحة فوراً. ثم تأتي شروط التشغيل (START أو تايمر أو PID) التي تغذي طرف البوبينة <strong>A1</strong>، بينما يرتبط <strong>A2</strong> دائماً بالنيوترال (أو 0V).
      </p>
    </div>
  </div>
  {page_footer("القسم 1 — أساسيات الكهرباء الصناعية والكلاسيك كنترول", 3)}
</section>
"""


def build_glossary_page() -> str:
    items = [
        ("MCB", "قاطع فرعي مصغّر", "حماية الدوائر الصغيرة والكنترول من القصر والحمل الزائد (حتى 63A–125A).", "دوائر التحكم والإضاءة والغلايات الصغيرة"),
        ("MCCB", "قاطع مقولب رئيسي", "قاطع قوى صناعي يتحمل تيارات قصر عالية (36–65 kA) بمدى 63A حتى 1600A.", "مداخل لوحات MDB وATS وVFD وستار/دلتا"),
        ("MPCB", "قاطع حماية محرك", "يجمع حماية القصر والحمل الزائد معاً ومضبوط بقرص على أمبير المحرك مباشرة.", "لوحات DOL والمضخات والماكينات"),
        ("RCCB / RCBO", "قاطع تسريب أرضي", "يفصل الكهرباء خلال مللي ثوانٍ عند تسريب 30mA لحماية الإنسان من الصعق.", "لوحات SDB/DB ووحدات مكاوي البخار"),
        ("Contactor (KM)", "كونتاكتور قوى", "مفتاح كهرومغناطيسي يتحمل آلاف مرات الوصل والفصل للتيارات العالية (فئة AC-3).", "جميع لوحات المحركات والسخانات والـ ATS"),
        ("Thermal Overload", "أوفرلود حراري (F1)", "يركب أسفل الكونتاكتور ويحمي المحرك من السخونة بفضل نقطته 95-96 NC.", "لوحات DOL وستار/دلتا وBypass"),
        ("Phase Failure Relay", "جهاز حماية الفازات", "يفصل دائرة الكنترول عند سقوط فازة أو انعكاس التتابع أو ارتفاع/هبوط الجهد.", "المضخات والـ ATS والغلايات 3 فاز"),
        ("Timer (KT)", "تايمر زمني / ستار-دلتا", "يؤخر التشغيل أو الإيقاف؛ وتايمر ستار/دلتا يحتوي زمن وقفة 50ms لمنع الشورت.", "لوحات ستار/دلتا وطلمبات الجوكي"),
        ("Interposing Relay", "ريليه ربط معزول", "ريليه صغير (24V أو 220V) يعزل مخارج الـ PLC أو الـ DDC عن أحمال القوى.", "لوحات PLC وBMS وإنذار الحريق"),
        ("PID Controller", "متحكم حرارة رقمي", "يقرأ حساس الحرارة (PT100/Thermocouple) ويضبط السخان بدقة 1°C بدون تذبذب.", "غلايات مكاوي البخار وماكينات البلاستيك"),
        ("Water Level Relay", "ريليه منسوب المياه", "يقيس وجود الماء عبر 3 مجسّات ستانلس لفصل السخان عند الجفاف وتشغيل الطلمبة.", "غلايات البخار وخزانات المياه والآبار"),
        ("Solenoid Valve", "صمام سولينويد كهربائي", "محبس يُفتح ويُغلق كهربائياً بملف؛ في البخار يجب أن يكون جسمه نحاسياً وحرارياً.", "مكاوي البخار الصناعية وأنظمة الري"),
        ("Soft Starter", "جهاز بدء ناعم إلكتروني", "يرفع ويخفض الجهد تدريجياً بالثايرستورات لمنع صدمة البدء والمطرقة المائية.", "الطلمبات العميقة والسيور والكسارات"),
        ("VFD / Inverter", "محول التردد (إنفرتر)", "يتحكم بالسرعة والضغط (PID) بتغيير التردد (0–50Hz) ويوفر حتى 40% طاقة.", "طلمبات الآبار والرفع والمراوح والعمليات"),
        ("PF Regulator + Cap", "منظم معامل قدرة ومكثف", "يقرأ معامل القدرة عبر CT ويدخل مكثفات خاصة لإلغاء غرامة شركة الكهرباء.", "لوحات تحسين معامل القدرة PFC"),
        ("SMPS (24VDC)", "باور سبلاي صناعي", "يحول 220VAC إلى 24VDC نقي ومستقر لتغذية الـ PLC والـ HMI والحساسات.", "لوحات PLC وBMS وإنذار الحريق"),
    ]
    rows = ""
    for code, name, desc, usage in items:
        rows += f"""
        <tr>
          <td dir="ltr" class="code-cell">{esc(code)}</td>
          <td><strong>{esc(name)}</strong></td>
          <td>{esc(desc)}</td>
          <td>{esc(usage)}</td>
        </tr>
        """
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — قاموس المكونات الكهربائية الصناعية", 4)}
  <div class="content">
    <div class="sec-kicker">COMPONENTS DICTIONARY · قاموس المكونات الأساسية</div>
    <h2 class="sec-title">أهم 16 مكوّناً ستتعامل معها يومياً داخل الورشة</h2>
    <p class="lead">
      حفظ اسم كل قطعة ورمزها على المخطط ووظيفتها الدقيقة هو نصف طريق احتراف تجميع اللوحات. عند شراء أي مكوّن، راجع دائماً: <strong>الجهد المقنن</strong> (220V أم 380V أم 24VDC)، <strong>الأمبير وفئة التشغيل</strong> (AC-3 للمحركات، AC-1 للسخانات، Capacitor-Duty للمكثفات)، و<strong>أصلية الماركة</strong>.
    </p>
    <table class="data-table compact-table">
      <thead>
        <tr>
          <th style="width:17%">الرمز / الاسم الإنجليزي</th>
          <th style="width:20%">الاسم الفني بالعربي</th>
          <th style="width:41%">الوظيفة الأساسية داخل اللوحة</th>
          <th style="width:22%">أشهر أماكن الاستخدام</th>
        </tr>
      </thead>
      <tbody>
        {rows}
      </tbody>
    </table>
  </div>
  {page_footer("القسم 1 — قاموس المكونات الكهربائية الصناعية", 4)}
</section>
"""


def build_sizing_standards_page() -> str:
    wiring_img = pub_uri("workshop/wiring-detail.jpg")
    rows_data = [
        ("1.5 kW", "2 HP", "3.5 A", "DOL", "MPCB 4–6A", "9 A", "1.5 mm²"),
        ("3.0 kW", "4 HP", "6.5 A", "DOL", "MPCB 6–10A", "12 A", "1.5 – 2.5 mm²"),
        ("5.5 kW", "7.5 HP", "11 A", "DOL", "MPCB 10–16A", "18 A", "2.5 mm²"),
        ("7.5 kW", "10 HP", "15 A", "DOL", "MPCB 13–18A", "25 A", "4 mm²"),
        ("11 kW", "15 HP", "22 A", "DOL / Y-Δ", "MCCB 32A", "32A (DOL) / 18A×2 (Y-Δ)", "6 mm²"),
        ("15 kW", "20 HP", "29 A", "Star/Delta / VFD", "MCCB 40A", "25A×2 + 18A Star", "6 – 10 mm²"),
        ("22 kW", "30 HP", "42 A", "Star/Delta / VFD", "MCCB 63A", "32A×2 + 25A Star", "10 – 16 mm²"),
        ("30 kW", "40 HP", "57 A", "Star/Delta / SS / VFD", "MCCB 80–100A", "40A×2 + 32A Star", "16 – 25 mm²"),
        ("37 kW", "50 HP", "70 A", "Star/Delta / SS / VFD", "MCCB 100A", "50A×2 + 40A Star", "25 mm²"),
        ("55 kW", "75 HP", "102 A", "Soft Starter / VFD", "MCCB 160A", "SS/VFD 110–125A", "35 – 50 mm²"),
        ("75 kW", "100 HP", "138 A", "Soft Starter / VFD", "MCCB 200–250A", "SS/VFD 150–160A", "50 – 70 mm²"),
    ]
    rows = "".join(
        f"<tr><td dir='ltr'><strong>{a}</strong></td><td dir='ltr'>{b}</td><td dir='ltr'>{c}</td>"
        f"<td>{d}</td><td dir='ltr'>{e}</td><td dir='ltr'>{f}</td><td dir='ltr'><strong>{g}</strong></td></tr>"
        for a, b, c, d, e, f, g in rows_data
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — الجداول الذهبية للحسابات ومعيار الورشة", 5)}
  <div class="content">
    <div class="sec-kicker">GOLDEN SIZING CHEAT SHEET · جدول المقاسات الذهبية ومعايير الورشة</div>
    <h2 class="sec-title">جدول اختيار القاطع والكونتاكتور ومقطع السلك (محركات 380V — 3 فاز)</h2>

    <table class="data-table compact-table">
      <thead>
        <tr>
          <th>القدرة (kW)</th>
          <th>بالحصان (HP)</th>
          <th>تيار تقريبي (FLA)</th>
          <th>طريقة البدء الموصى بها</th>
          <th>القاطع الرئيسي</th>
          <th>الكونتاكتور / الجهاز</th>
          <th>مقطع سلك النحاس</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
    <p class="table-note">* ملاحظة هندسية: للغلايات والسخانات (حمل أومي cos φ = 1) اضرب القدرة بالكيلووات × 1.52 لجهد 380V 3 فاز، أو × 4.55 لجهد 220V 1 فاز، واستخدم أسلاك سيليكون مقاومة للحرارة بدلاً من الـ PVC العادي.</p>

    <div class="two-col" style="margin-top:8px">
      <div>
        <div class="sub-heading" style="margin-top:0">كود ألوان الأسلاك القياسي (IEC Color Coding)</div>
        <table class="data-table compact-table">
          <thead><tr><th>الدائرة / الوظيفة</th><th>اللون القياسي</th><th>المقطع المعتاد</th></tr></thead>
          <tbody>
            <tr><td>فازات القوى (L1 / L2 / L3)</td><td>بني / أسود / رمادي (أو أحمر/أصفر/أزرق)</td><td dir="ltr">2.5 – 70 mm²</td></tr>
            <tr><td>النيوترال (Neutral — N)</td><td><strong>أزرق فاتح</strong></td><td>حسب الحمل</td></tr>
            <tr><td>التأريض الوقائي (Earth — PE)</td><td><strong>أخضر × أصفر</strong></td><td dir="ltr">≥ 2.5 – 16 mm²</td></tr>
            <tr><td>دائرة التحكم (220V AC)</td><td>أحمر (فاز كنترول) + أزرق (نيوترال)</td><td dir="ltr">1.0 – 1.5 mm²</td></tr>
            <tr><td>دائرة التحكم (24V DC)</td><td>أزرق داكن (+24V) + أبيض/أزرق (0V)</td><td dir="ltr">0.75 – 1.0 mm²</td></tr>
            <tr><td>دوائر الإشارة التماثلية (4–20mA)</td><td>كابل شيلد معزول (Shielded Twisted Pair)</td><td dir="ltr">0.5 – 0.75 mm²</td></tr>
          </tbody>
        </table>
      </div>

      <div class="standards-photo-card">
        <img src="{wiring_img}" alt="معيار التوصيل المنظم داخل لوحات SH" />
        <div class="standards-box">
          <h4>معيار الورشة الخالية من الفوضى (Zero-Clutter)</h4>
          <ul>
            <li><strong>مجاري كابلات (Cable Ducts):</strong> تغطية كاملة بمساحة امتلاء لا تتجاوز 70% للتهوية والصيانة.</li>
            <li><strong>ترقيم كل سلك (Wire Markers):</strong> رقم واضح عند طرفي كل سلك مطابق لمخطط الـ As-Built.</li>
            <li><strong>فيرولات وعراوي معزولة:</strong> ممنوع تماماً ربط سلك شعر مكشوف تحت مسمار القاطع أو الكونتاكتور!</li>
            <li><strong>مخطط داخل جيب الباب:</strong> يرفع قيمة اللوحة فوراً في عين المصنع والمقاول.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  {page_footer("القسم 1 — الجداول الذهبية للحسابات ومعيار الورشة", 5)}
</section>
"""


def build_workshop_tools_page() -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — تجهيز الورشة: العُدد والأدوات والسلامة", 6)}
  <div class="content">
    <div class="sec-kicker">SECTION 02 · WORKSHOP TOOLS &amp; SAFETY</div>
    <h2 class="sec-title">ما الذي تحتاجه لتأسيس ورشة تجميع لوحات ومكاوي بخار احترافية؟</h2>
    <p class="lead">
      لا تحتاج لمصنع ضخم في البداية! يمكنك الانطلاق بورشة نظيفة مساحتها 25–40 م² (أو حتى ركن مجهّز جيداً للتدريب وأول 5 طلبات)، بشرط امتلاك عُدد كبس وقياس احترافية لأن جودة العِدة تظهر مباشرة في نظافة اللوحة وأمانها.
    </p>

    <div class="two-col">
      <div class="info-card">
        <h3>1. العُدد اليدوية الأساسية (استثمار مبدئي منخفض)</h3>
        <ul>
          <li><strong>طقم مفكات معزولة 1000V (VDE):</strong> عادة وصليبة مقاسات متعددة لربط القواطع والروزتات بدون تلف المسامير.</li>
          <li><strong>مكبس فيرولات (Ferrule Crimper):</strong> رباعي أو سداسي الأضلاع لمقاسات 0.25 حتى 16 mm² (قطعة لا غنى عنها!).</li>
          <li><strong>مكبس عراوي هيدروليك (Hydraulic Crimper):</strong> لكبس عراوي النحاس (Lugs) لمقاسات 16 حتى 240 mm² للوحات MDB وATS.</li>
          <li><strong>قشّارة أسلاك أوتوماتيك + قصّافة ومقص كابلات:</strong> تقشير سريع بدون قطع شعيرات النحاس.</li>
          <li><strong>طقم هول سو (Hole Saw / Punch) مقاس 22mm:</strong> لفتح فتحات لمبات البيان والأزرار على باب اللوحة الصاج بنظافة دون تجريح الدهان.</li>
          <li><strong>شنيور + بنط معدن + مبرد + مقص مجاري:</strong> لتثبيت سكك DIN والمجاري وبارات النحاس بدقة.</li>
          <li><strong>أرقام أسلاك (Cable Markers) أو طابعة حرارية:</strong> لترقيم كل سلك بوضوح (بداية بأرقام جاهزة ثم طابعة عند التوسع).</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>2. أجهزة القياس والاختبار (سر الاحترافية)</h3>
        <ul>
          <li><strong>أفوميتر + بنسة أمبير (True-RMS Clamp Meter):</strong> قياس الفولت AC/DC، الأوم والاستمرارية (Buzzer)، وتيار التشغيل دون قطع السلك.</li>
          <li><strong>جهاز قياس العزل (Megger — Insulation Tester):</strong> فحص العزل عند 500V/1000V DC على السخانات والبارات واللوحات قبل التسليم.</li>
          <li><strong>جهاز فحص تتابع الفازات (Phase Sequence Meter):</strong> إلزامي عند تسليم لوحات ATS والـ VFD وطلمبات الآبار.</li>
          <li><strong>مفتاح عزم (Torque Wrench):</strong> لربط مسامير بارات النحاس في لوحات الـ MDB والـ ATS بالعزم الهندسي الصحيح.</li>
          <li><strong>مولّد إشارة 4–20mA / 0–10V (اختياري لاحقاً):</strong> لاختبار لوحات الـ VFD و الـ PLC والـ BMS بدون الحاجة لحساس ضغط حقيقي!</li>
          <li><strong>طاولة اختبار الورشة (Test Bench):</strong> مصدر 220V/380V محمي بقاطع تسريب أرضي (RCD 30mA) وزر إيقاف طوارئ مركزي وموتور اختبار صغير 1.5 kW.</li>
        </ul>
      </div>
    </div>

    <div class="safety-banner" style="margin-top:10px">
      <h3>3. قواعد السلامة الكهربائية غير القابلة للتفاوض داخل الورشة</h3>
      <div class="safety-grid">
        <div><strong>1) اختبر بدون كهرباء أولاً (Cold Test):</strong> استخدم وضع الجرس (Continuity) بالأفوميتر للتحقق من عدم وجود أي قصر بين الفازات أو مع الأرضي قبل رفع أي قاطع.</div>
        <div><strong>2) قاطع RCD 30mA على طاولة التجربة:</strong> يحمي حياتك فوراً إذا حدث تلامس غير مقصود أثناء تجربة السخانات أو لوحات الكنترول.</div>
        <div><strong>3) قاعدة تفريغ المكثفات (5 دقائق):</strong> بعد فصل الكهرباء عن أي VFD أو لوحة PFC، انتظر 5 دقائق وقِس الجهد المستمر DC قبل لمس الأطراف.</div>
        <div><strong>4) التأريض والضغط في الغلايات:</strong> ممنوع تشغيل أي غلاية بخار بدون صمام أمان ميكانيكي سليم واختبار سلك التأريض PE على جسم الغلاية والمكواة.</div>
      </div>
    </div>

    <div class="callout-slate" style="margin-top:10px">
      <strong>خامات استهلاكية يجب توفرها دائماً في الورشة:</strong> سكك DIN 35mm · مجاري كابلات (25×40 و 40×60 و 60×60) · علب فيرولات ملونة (0.75 إلى 16 mm²) · عراوي نحاس · أفيز بلاستيك (Cable Ties) · قواعد تثبيت أفيز · روزتات DIN مع End Clamps · سلك سويدي مرن (شعر) بألوان الكنترول والقوى + سلك سيليكون حراري للغلايات.
    </div>
  </div>
  {page_footer("القسم 2 — تجهيز الورشة والعُدد وأجهزة القياس والسلامة", 6)}
</section>
"""


def build_product_pages(product: dict, page_a: int) -> str:
    page_b = page_a + 1
    main_img = pub_uri(product["main_img"])
    extra_html = ""
    if product["extra_imgs"]:
        shown = product["extra_imgs"][:3]
        thumbs = "".join(
            f'<img src="{pub_uri(img)}" alt="{esc(product["title_ar"])}" class="p-thumb" />'
            for img in shown
        )
        extra_html = f'<div class="p-thumbs" style="grid-template-columns: repeat({len(shown)}, 1fr);">{thumbs}</div>'

    specs_rows = "".join(
        f"<tr><td class='spec-k'>{esc(k)}</td><td>{esc(v)}</td></tr>"
        for k, v in product["specs"]
    )
    bom_rows = "".join(
        f"<tr><td><strong>{esc(c)}</strong></td><td>{esc(r)}</td><td>{esc(s)}</td></tr>"
        for c, r, s in product["bom"]
    )
    wiring_li = "".join(f"<li>{esc(step)}</li>" for step in product["wiring_steps"])
    test_li = "".join(f"<li>{esc(t)}</li>" for t in product["testing"])
    schematic_svg = SCHEMATIC_BY_ID[product["id"]]()

    # Page A: Photos + Overview + Technical Specs + Complete BOM + Sizing Formula
    html_a = f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header(f"المنتج {product['num']} — {product['title_ar']} (المواصفات والمكونات)", page_a)}
  <div class="content">
    <div class="prod-hero">
      <div class="prod-hero-text">
        <div class="prod-meta-row">
          <span class="prod-num-badge" dir="ltr">PRODUCT {product['num']}</span>
          <span class="prod-cat">{esc(product['category'])}</span>
        </div>
        <h2 class="prod-title">{esc(product['title_ar'])}</h2>
        <div class="prod-title-en" dir="ltr">{esc(product['title_en'])}</div>
        <p class="prod-overview">{esc(product['overview'])}</p>
        <div class="prod-pills">
          <div class="pill-item"><span class="pill-lbl">السعر الاسترشادي:</span> <strong class="pill-orange" dir="ltr">{esc(product['price'])}</strong></div>
          <div class="pill-item"><span class="pill-lbl">مستوى التعلّم:</span> <strong>{esc(product['difficulty'])}</strong></div>
        </div>
        <div class="buyer-line"><strong>العملاء المستهدفون:</strong> {esc(product['target_buyers'])}</div>
      </div>
      <div class="prod-hero-media">
        <img src="{main_img}" alt="{esc(product['title_ar'])}" class="p-main-img" style="height: {'41mm' if extra_html else '58mm'};" />
        {extra_html}
      </div>
    </div>

    <div class="sub-heading">1. المواصفات الفنية القياسية</div>
    <table class="data-table spec-table">
      <tbody>{specs_rows}</tbody>
    </table>

    <div class="sub-heading">2. جدول المكونات الداخلية الكامل (Bill of Materials — BOM)</div>
    <table class="data-table compact-table">
      <thead>
        <tr>
          <th style="width:28%">المكوّن</th>
          <th style="width:43%">وظيفته داخل اللوحة / الوحدة</th>
          <th style="width:29%">قاعدة الاختيار والماركات</th>
        </tr>
      </thead>
      <tbody>{bom_rows}</tbody>
    </table>

    <div class="sizing-box">
      <div class="sizing-title">3. معادلة الحساب ومثال عملي لاختيار المقاسات</div>
      <p>{esc(product['sizing'])}</p>
    </div>
  </div>
  {page_footer(f"المنتج {product['num']}: {product['title_ar']} — المواصفات وجدول المكونات", page_a)}
</section>
"""

    # Page B: Schematic SVG + Step-by-Step Wiring + Bench Testing + Troubleshooting & Sales Tip
    html_b = f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header(f"المنتج {product['num']} — {product['title_ar']} (التوصيل والاختبار)", page_b)}
  <div class="content">
    <div class="sec-kicker">WIRING &amp; ASSEMBLY GUIDE · دليل التوصيل والتجميع والاختبار</div>
    {schematic_svg}

    <div class="sub-heading" style="margin-top:8px">4. خطوات التجميع والتوصيل داخل الورشة (خطوة بخطوة)</div>
    <ol class="steps-list">
      {wiring_li}
    </ol>

    <div class="two-col" style="margin-top:8px">
      <div class="test-card">
        <h4>5. اختبارات ما قبل التسليم (Bench Test)</h4>
        <ul>{test_li}</ul>
      </div>
      <div class="trouble-card">
        <h4>6. أشهر الأعطال ونصيحة احترافية للورشة والبيع</h4>
        <p>{esc(product['troubleshooting'])}</p>
      </div>
    </div>
  </div>
  {page_footer(f"المنتج {product['num']}: {product['title_ar']} — مخطط التوصيل والاختبار والأعطال", page_b)}
</section>
"""
    return html_a + html_b


def build_learning_roadmap_page() -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 4 — خطة التعلّم العملية في 90 يوماً", 35)}
  <div class="content">
    <div class="sec-kicker">SECTION 04 · 90-DAY PRACTICAL LEARNING ROADMAP</div>
    <h2 class="sec-title">كيف تتعلّم هذه الصنعة من الصفر وتبدأ أول مبيعاتك خلال 3 أشهر؟</h2>
    <p class="lead">
      أكبر خطأ يقع فيه المبتدئون هو محاولة تعلّم كل شيء دفعة واحدة أو البقاء في الشرح النظري بدون تجميع حقيقي. اتبع هذا التدرج العملي (من الأبسط والأسرع مبيعاً إلى الأعلى ربحاً) وستكون قادراً على تجميع وبيع لوحات احترافية بثقة كاملة.
    </p>

    <div class="roadmap-col">
      <div class="phase-card">
        <div class="phase-head phase-1">
          <span class="phase-tag">الشهر الأول (أيام 1 – 30)</span>
          <strong>التأسيس السريع + أول 3 منتجات جاهزة للبيع الفوري</strong>
        </div>
        <div class="phase-body">
          <ul>
            <li><strong>الأسبوع 1 (أساسيات + أدوات):</strong> أتقن استخدام الأفوميتر، كبس الفيرولات، قراءة نقاط NO/NC، وتركيب سكة DIN ومجاري الأسلاك. نفّذ دائرة لمبة وكونتاكتور على لوح تدريب خشبي.</li>
            <li><strong>الأسبوع 2 (لوحة التوزيع SDB/DB + لوحة DOL):</strong> جمّع أول لوحة DB بموازنة 3 فاز وRCCB، ثم جمّع أول لوحة DOL كاملة (MCB + KM + Overload + Latching 13-14 + لمبات RUN/TRIP) وجرّبها عملياً.</li>
            <li><strong>الأسبوع 3–4 (مكواة البخار الصناعية وغلاية 1 فاز 2–3.5 kW):</strong> تعلّم مكونات المكواة اليدوية (السخان، الثيرموستات، الميكروسويتش، السولينويد النحاس) وجمّع لوحة تحكم غلاية صغيرة بأسلاك سيليكون وحماية نقص مياه. <em>هذا أسرع منتج يمكنك بيعه فوراً لمغاسل ومصانع الملابس الصغيرة!</em></li>
          </ul>
        </div>
      </div>

      <div class="phase-card">
        <div class="phase-head phase-2">
          <span class="phase-tag">الشهر الثاني (أيام 31 – 60)</span>
          <strong>لوحات السوق الصناعي الثقيل (ستار/دلتا · ATS · غلايات 3 فاز · PFC)</strong>
        </div>
        <div class="phase-body">
          <ul>
            <li><strong>الأسبوع 5 (لوحة ستار/دلتا):</strong> طبّق توصيل 3 كونتاكتورات بإنترلوك ميكانيكي وكهربائي وتايمر ستار/دلتا، وتدرّب على حسابات معامل 0.58 وتوصيل أطراف المحرك الـ 6 بدون أخطاء.</li>
            <li><strong>الأسبوع 6 (غلايات البخار 3 فاز 9–36 kW):</strong> أتقن تقسيم مراحل السخانات، متحكم الـ PID وحساس PT100، وطلمبة التغذية الأوتوماتيك؛ وابدأ بتقديم خدمة <em>تحديث لوحات الغلايات القائمة</em> لمصانع الملابس.</li>
            <li><strong>الأسبوع 7 (لوحة التحويل التلقائي ATS):</strong> جمّع لوحة ATS بكونتاكتورين 4P ومتحكم Lovato أو Tense وشاحن بطارية، وأتقن محاكاة انقطاع وعودة الشبكة.</li>
            <li><strong>الأسبوع 8 (لوحة تحسين معامل القدرة PFC):</strong> تعلّم حساب الـ kVAR من فاتورة الكهرباء، وقاعدة تركيب محول التيار CT قبل اللوحة، وبرمجة منظم معامل القدرة.</li>
          </ul>
        </div>
      </div>

      <div class="phase-card">
        <div class="phase-head phase-3">
          <span class="phase-tag">الشهر الثالث (أيام 61 – 90)</span>
          <strong>التحكم الإلكتروني والأتمتة ومشاريع المقاولين (VFD · Soft Starter · PLC · BMS · Fire)</strong>
        </div>
        <div class="phase-body">
          <ul>
            <li><strong>الأسبوع 9–10 (السوفت ستارتر والإنفرتر VFD):</strong> أتقن برمجة إنفرتر Delta أو LS أولاً (ثم ABB/Schneider)، وربط حساس الضغط 4–20mA لثبات ضغط الطلمبات (PID)، وقواعد التبريد والـ EMC ودائرة الـ Bypass.</li>
            <li><strong>الأسبوع 11 (التوزيع الرئيسي MDB ولوحات الحريق وBMS):</strong> تعلّم تشكيل بارات النحاس، قراءة المخطط الأحادي SLD، جدول نقاط الـ BMS، ومصفوفة ربط إنذار الحريق (Cause &amp; Effect).</li>
            <li><strong>الأسبوع 12 (مدخل الـ PLC/HMI + إطلاق المشروع):</strong> حمّل برنامج <strong>Delta ISPSoft</strong> (مجاني) أو <strong>CADE Simu</strong> (محاكي لوحات مجاني رائع لتجربة كل دوائر الكتاب قبل شراء القطع!)، وابدأ أول حملة تواصل مع مقاولي الآبار ومصانع الملابس ووكلاء المولدات.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="callout-navy" style="margin-top:8px">
      <div class="callout-title">برامج مجانية ومفيدة جداً للتدريب والرسم الهندسي</div>
      <p>
        <strong>1) CADe SIMU:</strong> أفضل برنامج محاكاة مجاني لتجربة دوائر DOL وستار/دلتا وATS والإنترلوك بالضغط الفعلي على الأزرار! &nbsp;|&nbsp;
        <strong>2) QElectroTech / AutoCAD Electrical:</strong> لرسم مخططات الـ As-Built التي تضعها داخل جيب باب كل لوحة. &nbsp;|&nbsp;
        <strong>3) Delta ISPSoft &amp; DOPSoft:</strong> برامج مجانية لتعلّم برمجة الـ PLC والـ HMI مع محاكي مدمج (Simulator).
      </p>
    </div>
  </div>
  {page_footer("القسم 4 — خارطة طريق التعلّم العملية في 90 يوماً", 35)}
</section>
"""


def build_business_pricing_page() -> str:
    tier1_brands = [
        ("Schneider Electric", "brands/schneider-electric.svg"),
        ("ABB", "brands/abb.svg"),
        ("Siemens", "brands/siemens.svg"),
        ("Omron", "brands/omron.svg"),
    ]
    tier2_brands = [
        ("LS Electric", "brands/ls-electric.svg"),
        ("CHINT", "brands/chint.png"),
        ("Delta", "brands/delta.svg"),
        ("Lovato", "brands/lovato.png"),
        ("Tense", "brands/tense.svg"),
        ("Mean Well", "brands/mean-well.svg"),
        ("Elsewedy", "brands/elsewedy.svg"),
    ]
    t1_html = "".join(
        f'<div class="brand-chip"><img src="{pub_uri(src)}" alt="{esc(name)}" /><span>{esc(name)}</span></div>'
        for name, src in tier1_brands
    )
    t2_html = "".join(
        f'<div class="brand-chip"><img src="{pub_uri(src)}" alt="{esc(name)}" /><span>{esc(name)}</span></div>'
        for name, src in tier2_brands
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 4 — تأسيس المشروع: التسعير والماركات وجلب العملاء", 36)}
  <div class="content">
    <div class="sec-kicker">BUSINESS PLAYBOOK · دليل تحويل المهارة إلى مشروع مربح</div>
    <h2 class="sec-title">كيف تسعّر اللوحات، تختار الماركات، وتجلب عملاء B2B باستمرار؟</h2>

    <div class="two-col">
      <div class="info-card accent-border">
        <h3>1. استراتيجية عرضي السعر (Dual-Tier Quoting)</h3>
        <p style="margin:0 0 6px; font-size:8.6pt; line-height:1.5;">
          السر الأقوى لإغلاق الصفقات في السوق المصري هو ألا ترسل للعميل سعراً واحداً فقط؛ أرسل دائماً <strong>عرضين واضحين</strong> بنفس معيار التجميع والترقيم والضمان:
        </p>
        <ul>
          <li><strong>العرض الاقتصادي (Tier 2 — Economic Industrial):</strong> مكونات أصلية عالية الاعتمادية بسعر منافس (LS / CHINT / Delta / Lovato / Tense). يناسب الورش والمزارع والمقاولين الحساسين للسعر.</li>
          <li><strong>العرض الممتاز (Tier 1 — Premium Heavy Duty):</strong> مكونات أوروبية/يابانية للعمل 24/7 ومشاريع الاستشاريين (Schneider / ABB / Siemens / Omron).</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>2. معادلة التسعير الهندسي الصحيحة</h3>
        <p style="margin:0 0 6px; font-size:8.5pt; line-height:1.5;">لا تسعّر أبداً بالتخمين! احسب كل بند بدقة:</p>
        <ul>
          <li><strong>أ) المكونات الأساسية:</strong> قواطع + كونتاكتورات + أوفرلود + إنفرتر/متحكم (احصل على أسعار تجار الجملة في العتبة/شارع الجمهورية والوكلاء).</li>
          <li><strong>ب) الحاوية والإكسسوارات (12–18%):</strong> علبة الصاج IP54 + لمبات + أزرار + مجاري + روزتات + أسلاك + فيرولات + بارات نحاس.</li>
          <li><strong>ج) المصنعية والاختبار والتوثيق (15–25%):</strong> ساعات التجميع والترقيم + رسم الـ As-Built + اختبار الميجر والتشغيل + النقل وضمان السنة.</li>
          <li><strong>شروط الدفع الآمنة:</strong> 50% دفعة تعاقد لشراء المكونات + 50% عند الاختبار والاستلام في الورشة (لا تموّل خامات عميل جديد من جيبك!).</li>
        </ul>
      </div>
    </div>

    <div class="brands-panel">
      <div class="brands-row-title">الفئة الأولى — ممتاز (Tier 1 · Premium / Heavy Duty)</div>
      <div class="brands-grid">{t1_html}</div>
      <div class="brands-row-title" style="margin-top:8px">الفئة الثانية — اقتصادي صناعي أصلي (Tier 2 · Cost-Effective Industrial)</div>
      <div class="brands-grid">{t2_html}</div>
    </div>

    <div class="sub-heading">3. من هم عملاؤك الأهم وكيف تصل إليهم؟ (خريطة مبيعات B2B)</div>
    <table class="data-table compact-table">
      <thead>
        <tr>
          <th style="width:24%">فئة العميل المستهدف</th>
          <th style="width:32%">المنتجات التي يطلبها بشكل متكرر</th>
          <th style="width:44%">كيف تقنعه وتكسب شغله الدائم؟</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>مصانع الملابس والمغاسل</strong></td>
          <td>مكاوي البخار والغلايات (2–36 kW) + تحديث لوحات الغلايات + PFC</td>
          <td>اعرض فحصاً سريعاً للغلايات القديمة واستبدال اللوحات المحترقة بلوحة IP54 بأسلاك سيليكون وحماية نقص مياه خلال 2–4 أيام.</td>
        </tr>
        <tr>
          <td><strong>مقاولو آبار المياه والطلمبات</strong></td>
          <td>لوحات ستار/دلتا · سوفت ستارتر · VFD لثبات الضغط · DOL</td>
          <td>المقاول يشتري عشرات اللوحات سنوياً! التزم معه بسرعة التسليم ونظافة الروزتات ومخطط التوصيل ليركّبها كهربائيه في الموقع بساعة واحدة.</td>
        </tr>
        <tr>
          <td><strong>تجار ومؤجرو مولدات الديزل</strong></td>
          <td>لوحات التحويل التلقائي ATS (63A – 800A) + MDB</td>
          <td>جهّز قائمة أسعار قياسية حسب قدرة المولد (kVA) بفئتين اقتصادي وممتاز مع اختبار محاكاة كامل قبل التسليم.</td>
        </tr>
        <tr>
          <td><strong>مقاولو التكييف والحريق وBMS</strong></td>
          <td>لوحات BMS · واجهة إنذار حريق · طلمبات مكافحة حريق · SDB</td>
          <td>قدّم لهم خدمة تجميع الكابينات بترقيم مطابق 100% لجدول النقاط (Point Schedule) حتى ينجحوا في تسليم الاستشاري من أول مرة.</td>
        </tr>
        <tr>
          <td><strong>مديرو صيانة المصانع</strong></td>
          <td>لوحات PFC (إلغاء الغرامة) · VFD · PLC · MDB</td>
          <td>ابدأ بلوحة تحسين معامل القدرة (PFC) من فاتورة الكهرباء — بمجرد أن توفر للمصنع آلاف الجنيهات شهرياً ستصبح مورّدهم المعتمد لكل اللوحات!</td>
        </tr>
      </tbody>
    </table>
  </div>
  {page_footer("القسم 4 — تأسيس المشروع والتسعير واستراتيجية المبيعات B2B", 36)}
</section>
"""


def build_fat_checklist_page() -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 4 — قائمة فحص الجودة والتسليم النهائي (FAT Checklist)", 37)}
  <div class="content">
    <div class="sec-kicker">QUALITY ASSURANCE · معيار الفحص قبل خروج أي لوحة أو غلاية من الورشة</div>
    <h2 class="sec-title">قائمة فحص التسليم النهائي (Factory Acceptance Test — FAT)</h2>
    <p class="lead">
      الفرق بين "فني عشوائي" و"شركة لوحات محترفة" هو 15 دقيقة من الفحص المنظّم قبل خروج اللوحة من الورشة. اطبع هذه القائمة وضعها على طاولة الاختبار ووقّع عليها لكل لوحة تسلّمها لعميلك مع ضمان التجميع لمدة سنة.
    </p>

    <div class="fat-grid">
      <div class="fat-box">
        <h4>أولاً: الفحص الميكانيكي والمظهر الخارجي</h4>
        <ul class="check-list">
          <li>سلامة دهان الإلكتروستاتيك وعدم وجود خدوش أو رايش معدن داخل العلبة.</li>
          <li>إحكام جوان الباب (IP54 Gasket) ومفصلات وقفل اللوحة وذراع القاطع الرئيسي.</li>
          <li>ترك مسافات تهوية كافية حول الـ VFD والسوفت ستارتر والمكثفات، وسلامة المروحة والفلتر.</li>
          <li>تثبيت سلك التأريض المرن (Earth Braid) بين الباب الصاج وجسم اللوحة الرئيسي.</li>
          <li>وجود ملصقات تعريف واضحة (Nameplates) لكل زر ولمبة وقاطع وملصق تحذير الجهد العالي.</li>
        </ul>
      </div>

      <div class="fat-box">
        <h4>ثانياً: فحص الأسلاك والبارات والنهايات</h4>
        <ul class="check-list">
          <li>تطابق مقاطع الأسلاك وألوان الفازات والنيوترال والأرضي مع جدول الأحمال والمخطط.</li>
          <li>كبس فيرولات معزولة على كل سلك مرن وعراوي هيدروليكية على كابلات القوى والبارات.</li>
          <li>اختبار الشد اليدوي (Tug Test) على كل سلك داخل القواطع والكونتاكتورات والروزتات.</li>
          <li>مراجعة عزم ربط مسامير البارات (Torque Check) ووضع غطاء الأمان الشفاف أمام البارات.</li>
          <li>ترقيم طرفي كل سلك كنترول ومطابقته حرفياً مع أرقام المخطط التنفيذي (As-Built).</li>
        </ul>
      </div>

      <div class="fat-box">
        <h4>ثالثاً: الفحص الكهربائي بدون جهد (Cold Test)</h4>
        <ul class="check-list">
          <li>فحص عدم وجود قصر (Short Circuit) بين L1-L2-L3 والنيوترال والأرضي بالأفوميتر.</li>
          <li>اختبار مقاومة العزل بجهاز الميجر (Megger 500V/1000V DC) — مع فصل الأجهزة الإلكترونية أولاً!</li>
          <li>فحص الإنترلوك الميكانيكي يدوياً في لوحات ستار/دلتا وATS وVFD Bypass.</li>
          <li>التحقق من ضبط الأوفرلود على تيار الحمل الكامل الصحيح (أو 0.58 × FLA في ستار/دلتا).</li>
          <li>التأكد من اتجاه محولات التيار (CTs: P1→P2) وإغلاق أطرافها قبل التغذية.</li>
        </ul>
      </div>

      <div class="fat-box">
        <h4>رابعاً: الاختبار الوظيفي تحت جهد (Live Functional Test)</h4>
        <ul class="check-list">
          <li>تشغيل دائرة الكنترول والتحقق من تسلسل START/STOP والـ Latching ولمبات البيان.</li>
          <li>اختبار جميع الحمايات فعلياً: زر الطوارئ E-Stop، زر اختبار الأوفرلود، سقوط فاز، نقص المياه.</li>
          <li>محاكاة التحويل الكامل في لوحات ATS (فصل شبكة → تشغيل مولد → عودة شبكة).</li>
          <li>التحقق من برمجة وحفظ بارامترات الـ VFD / Soft Starter / PID / PF Regulator.</li>
          <li>وضع نسخة مطبوعة من مخطط <strong>As-Built</strong> + جدول الدوائر + شهادة الاختبار داخل جيب الباب!</li>
        </ul>
      </div>
    </div>

    <div class="callout-orange" style="margin-top:10px">
      <strong>قاعدة ذهبية للضمان وبناء السمعة:</strong>
      عندما تسلّم لوحة نظيفة بترقيم كامل ومخطط As-Built داخل الباب واختبار موثّق بالورشة، تنخفض أعطال ما بعد البيع بنسبة تتجاوز 90%، ويتحول كل عميل إلى مسوّق مجاني لك في منطقته الصناعية! لا تدّعِ أبداً شهادات ISO أو UL غير حقيقية — دع جودة تجميعك ومكوناتك الأصلية تتكلم عنك.
    </div>
  </div>
  {page_footer("القسم 4 — قائمة فحص الجودة والتسليم النهائي (FAT Checklist)", 37)}
</section>
"""


def build_back_cover() -> str:
    return f"""
<section class="page cover-page back-cover">
  <div class="accent-bar-rtl"></div>
  <div class="back-inner">
    <div class="cover-logo">
      <div class="cover-mark">SH</div>
      <div>
        <div class="cover-brand-en" dir="ltr">SH Electrical &amp; Control Systems</div>
        <div class="cover-brand-ar">SH للأنظمة الكهربائية والتحكم</div>
      </div>
    </div>

    <div class="back-center">
      <div class="cover-eyebrow">مرجعك الحي للمنتجات والمقايسات والكتالوج المحدّث</div>
      <h2 class="back-title">ابدأ خطوتك الأولى اليوم — وتواصل معنا لأي استشارة فنية أو مقايسة</h2>
      <p class="back-sub">
        يمكنك الرجوع في أي وقت إلى الموقع الإلكتروني الرسمي لمشاهدة تفاصيل المنتجات والأسعار الاسترشادية وحاسبة تجهيز غلايات ومكاوي البخار، أو طلب مقايسة بفئتين (اقتصادي / ممتاز) لأي لوحة كهربائية أو وحدة غلاية عبر واتساب.
      </p>

      <div class="contact-cards">
        <div class="c-card">
          <div class="c-label">الموقع الرسمي (عربي)</div>
          <div class="c-val" dir="ltr">https://sayedhany.github.io/rashed-electrical/ar/</div>
        </div>
        <div class="c-card">
          <div class="c-label">الموقع الرسمي (English)</div>
          <div class="c-val" dir="ltr">https://sayedhany.github.io/rashed-electrical/en/</div>
        </div>
        <div class="c-card">
          <div class="c-label">الهاتف والواتساب المباشر</div>
          <div class="c-val" dir="ltr">+20 115 580 4733 &nbsp;/&nbsp; 0115 580 4733</div>
        </div>
        <div class="c-card">
          <div class="c-label">البريد الإلكتروني</div>
          <div class="c-val" dir="ltr">sayedhany975@gmail.com</div>
        </div>
        <div class="c-card full-span">
          <div class="c-label">الورشة ونطاق التغطية</div>
          <div class="c-val">جسر السويس — القاهرة الكبرى والمناطق الصناعية (العبور، العاشر من رمضان، 6 أكتوبر، السلام، طريق الإسماعيلية الصحراوي)</div>
        </div>
      </div>
    </div>

    <div class="back-disclaimer">
      <strong>تنويه هندسي وتجاري:</strong> الأسعار الاسترشادية الواردة في هذا الدليل تمثل نطاقات بداية شائعة في السوق المصري وتتغير حسب القدرة والأمبير وحجم الكابينة وفئة الماركات (Tier 1 / Tier 2) ومواصفات الموقع. يجب تنفيذ جميع أعمال التوصيل والاختبار تحت جهد وفق إجراءات السلامة الكهربائية القياسية.
      <div class="copyright-line">© SH Electrical &amp; Control Systems — المؤسس: السيد هاني محمد السيد راشد</div>
    </div>
  </div>
</section>
"""


def build_html() -> str:
    f_ar_reg = uri(FONTS / "NotoSansArabic-Regular.ttf")
    f_ar_bold = uri(FONTS / "NotoSansArabic-Bold.ttf")
    f_lat_reg = uri(FONTS / "NotoSans-Regular.ttf")
    f_lat_bold = uri(FONTS / "NotoSans-Bold.ttf")

    product_sections = ""
    for idx, prod in enumerate(PRODUCTS_DATA):
        product_sections += build_product_pages(prod, 7 + idx * 2)

    pages = (
        build_cover()
        + build_toc()
        + build_fundamentals_page()
        + build_glossary_page()
        + build_sizing_standards_page()
        + build_workshop_tools_page()
        + product_sections
        + build_learning_roadmap_page()
        + build_business_pricing_page()
        + build_fat_checklist_page()
        + build_back_cover()
    )

    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<title>الدليل الهندسي والتعليمي الشامل لمنتجات SH للأنظمة الكهربائية والتحكم</title>
<style>
@font-face {{
  font-family: 'SHArabic';
  src: url('{f_ar_reg}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{f_ar_bold}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHLatin';
  src: url('{f_lat_reg}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHLatin';
  src: url('{f_lat_bold}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}

:root {{
  --navy: #0F233C;
  --navy-soft: #1B3657;
  --orange: #F26522;
  --slate: #F4F6F9;
  --muted: #5A6B7D;
  --line: #D8DEE6;
  --white: #FFFFFF;
  --red: #C81E1E;
  --green: #15803D;
}}

* {{ box-sizing: border-box; }}

@page {{
  size: A4 portrait;
  margin: 0;
}}

html, body {{
  margin: 0;
  padding: 0;
  background: var(--white);
  color: var(--navy);
  font-family: 'SHArabic', 'SHLatin', sans-serif;
  font-size: 9pt;
  line-height: 1.48;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}}

.page {{
  width: 210mm;
  height: 297mm;
  position: relative;
  overflow: hidden;
  page-break-after: always;
  break-after: page;
  background: var(--white);
  padding: 15mm 14mm 14mm 12mm;
  display: flex;
  flex-direction: column;
}}

.page:last-child {{
  page-break-after: auto;
  break-after: auto;
}}

.accent-bar-rtl {{
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 4.5mm;
  background: var(--orange);
  z-index: 5;
}}

/* Header & Footer */
.p-header {{
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1.5px solid var(--navy);
  padding-bottom: 5px;
  margin-bottom: 9px;
  flex-shrink: 0;
}}
.p-header-brand {{
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 9pt;
  color: var(--navy);
}}
.sh-pill {{
  background: var(--navy);
  color: var(--orange);
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  font-size: 8.5pt;
  padding: 1px 6px;
  border-radius: 3px;
}}
.p-header-meta {{
  font-size: 8pt;
  color: var(--muted);
  font-weight: 700;
}}
.content {{
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}}
.p-footer {{
  margin-top: auto;
  padding-top: 6px;
  border-top: 0.75px solid var(--line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 7.4pt;
  color: var(--muted);
  flex-shrink: 0;
}}
.p-num {{
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  color: var(--navy);
}}

/* Cover Page */
.cover-page {{
  background: var(--navy);
  color: var(--white);
  padding: 0;
}}
.cover-inner {{
  padding: 15mm 18mm 12mm 14mm;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.cover-top-row {{
  display: flex;
  justify-content: space-between;
  align-items: center;
}}
.cover-logo {{
  display: flex;
  align-items: center;
  gap: 10px;
}}
.cover-mark {{
  width: 15mm;
  height: 14mm;
  border: 2px solid var(--orange);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'SHLatin', sans-serif;
  font-size: 20pt;
  font-weight: 700;
  color: var(--orange);
}}
.cover-brand-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 11.5pt;
  font-weight: 700;
  color: var(--white);
}}
.cover-brand-ar {{
  font-size: 9.5pt;
  color: #CBD5E1;
}}
.cover-badge {{
  border: 1px solid rgba(242,101,34,0.6);
  background: rgba(242,101,34,0.14);
  color: #FDBA74;
  padding: 4px 10px;
  font-size: 8.5pt;
  font-weight: 700;
  border-radius: 4px;
}}
.cover-hero-text {{
  margin-top: 6mm;
}}
.cover-eyebrow {{
  color: var(--orange);
  font-weight: 700;
  font-size: 9.2pt;
  margin-bottom: 6px;
}}
.cover-title {{
  margin: 0 0 10px;
  font-size: 23pt;
  line-height: 1.32;
  font-weight: 700;
  color: var(--white);
}}
.cover-sub {{
  margin: 0 0 14px;
  font-size: 9.5pt;
  line-height: 1.68;
  color: #D6E0EC;
}}
.cover-stats {{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}}
.stat-box {{
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.14);
  border-top: 2.5px solid var(--orange);
  padding: 8px 10px;
  text-align: center;
  border-radius: 4px;
}}
.stat-box strong {{
  display: block;
  font-family: 'SHLatin', sans-serif;
  font-size: 16pt;
  color: var(--orange);
  line-height: 1.15;
}}
.stat-box span {{
  font-size: 7.8pt;
  color: #E2E8F0;
}}
.cover-photo-wrap {{
  margin-top: 7mm;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 6px;
  overflow: hidden;
  background: #081526;
}}
.cover-photo-wrap img {{
  width: 100%;
  height: 74mm;
  object-fit: cover;
  display: block;
}}
.cover-photo-caption {{
  padding: 6px 10px;
  font-size: 8pt;
  color: #CBD5E1;
  background: rgba(15,35,60,0.92);
}}
.cover-footer-bar {{
  border-top: 1px solid rgba(242,101,34,0.55);
  padding-top: 8px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 7.4pt;
  color: #E2E8F0;
}}
.cover-footer-bar strong {{
  color: var(--orange);
}}

/* Typography helpers */
.sec-kicker {{
  font-family: 'SHLatin', 'SHArabic', sans-serif;
  font-size: 7.5pt;
  font-weight: 700;
  color: var(--orange);
  letter-spacing: 0.4px;
  margin-bottom: 2px;
}}
.sec-title {{
  margin: 0 0 6px;
  font-size: 14.5pt;
  line-height: 1.3;
  font-weight: 700;
  color: var(--navy);
}}
.lead {{
  margin: 0 0 8px;
  font-size: 8.8pt;
  line-height: 1.55;
  color: #334155;
}}
.sub-heading {{
  margin: 8px 0 4px;
  font-size: 9.8pt;
  font-weight: 700;
  color: var(--navy);
  border-right: 3px solid var(--orange);
  padding-right: 7px;
}}

/* TOC */
.toc-grid-top {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 6px;
}}
.toc-block {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 7px 9px;
}}
.toc-block-title {{
  font-weight: 700;
  font-size: 8.6pt;
  color: var(--navy);
  border-bottom: 1px solid var(--line);
  padding-bottom: 3px;
  margin-bottom: 4px;
}}
.toc-block ul {{
  list-style: none;
  margin: 0;
  padding: 0;
}}
.toc-block li {{
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 7.7pt;
  padding: 2px 0;
  color: #334155;
}}
.toc-block li strong {{
  color: var(--orange);
  white-space: nowrap;
}}

/* Tables */
.data-table {{
  width: 100%;
  border-collapse: collapse;
  font-size: 7.8pt;
  margin-bottom: 4px;
}}
.data-table th {{
  background: var(--navy);
  color: var(--white);
  font-weight: 700;
  text-align: right;
  padding: 4.5px 6px;
  border: 1px solid var(--navy);
}}
.data-table td {{
  padding: 3.8px 6px;
  border: 1px solid var(--line);
  vertical-align: top;
  line-height: 1.38;
}}
.data-table tbody tr:nth-child(even) {{
  background: #F8FAFC;
}}
.compact-table td {{
  padding: 3.2px 5.5px;
  font-size: 7.5pt;
}}
.td-sub {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.7pt;
  color: var(--muted);
}}
.c-num {{
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  color: var(--orange);
  text-align: center;
}}
.c-price {{
  font-family: 'SHLatin', 'SHArabic', sans-serif;
  font-weight: 700;
  color: var(--navy);
  white-space: nowrap;
}}
.c-pg {{
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  text-align: center;
  color: var(--navy);
}}
.code-cell {{
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  color: var(--navy);
  background: #F1F5F9;
}}
.table-note {{
  margin: 2px 0 4px;
  font-size: 7.4pt;
  color: var(--muted);
}}

/* Cards & Grids */
.two-col {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}}
.info-card {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 8px 10px;
}}
.info-card.accent-border {{
  border-top: 3px solid var(--orange);
  background: #FFFBF7;
}}
.info-card.warn-border {{
  border-top: 3px solid var(--red);
  background: #FFF8F8;
}}
.info-card h3 {{
  margin: 0 0 5px;
  font-size: 9.2pt;
  color: var(--navy);
}}
.info-card ul {{
  margin: 0;
  padding-right: 14px;
  font-size: 8.1pt;
  line-height: 1.48;
}}
.info-card li {{
  margin-bottom: 3.5px;
}}

.callout-navy {{
  background: var(--navy);
  color: var(--white);
  border-radius: 5px;
  padding: 9px 12px;
  border-right: 4px solid var(--orange);
}}
.callout-navy .callout-title {{
  color: var(--orange);
  font-weight: 700;
  font-size: 9pt;
  margin-bottom: 3px;
}}
.callout-navy p {{
  margin: 0;
  font-size: 8.1pt;
  line-height: 1.52;
  color: #E2E8F0;
}}
.callout-slate {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3.5px solid var(--navy);
  padding: 8px 10px;
  font-size: 8pt;
  line-height: 1.5;
  border-radius: 4px;
}}
.callout-orange {{
  background: #FFF7ED;
  border: 1px solid #FDBA74;
  border-right: 4px solid var(--orange);
  padding: 9px 11px;
  font-size: 8.2pt;
  line-height: 1.52;
  border-radius: 5px;
}}

.standards-photo-card {{
  border: 1px solid var(--line);
  border-radius: 5px;
  overflow: hidden;
  background: var(--slate);
}}
.standards-photo-card img {{
  width: 100%;
  height: 36mm;
  object-fit: cover;
  display: block;
}}
.standards-box {{
  padding: 7px 9px;
}}
.standards-box h4 {{
  margin: 0 0 4px;
  font-size: 8.8pt;
  color: var(--navy);
}}
.standards-box ul {{
  margin: 0;
  padding-right: 14px;
  font-size: 7.6pt;
  line-height: 1.42;
}}
.standards-box li {{ margin-bottom: 2.5px; }}

/* Safety Banner */
.safety-banner {{
  background: #FEF2F2;
  border: 1px solid #FECACA;
  border-right: 4px solid var(--red);
  border-radius: 5px;
  padding: 9px 11px;
}}
.safety-banner h3 {{
  margin: 0 0 6px;
  font-size: 9.4pt;
  color: #991B1B;
}}
.safety-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  font-size: 7.9pt;
  line-height: 1.46;
}}

/* Product Page A */
.prod-hero {{
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: 10px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 8px 10px;
  margin-bottom: 5px;
}}
.prod-meta-row {{
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 3px;
}}
.prod-num-badge {{
  background: var(--orange);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-weight: 700;
  font-size: 7pt;
  padding: 1.5px 6px;
  border-radius: 3px;
}}
.prod-cat {{
  font-size: 7.6pt;
  font-weight: 700;
  color: var(--muted);
}}
.prod-title {{
  margin: 0;
  font-size: 13pt;
  line-height: 1.25;
  color: var(--navy);
}}
.prod-title-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 8.2pt;
  color: var(--muted);
  margin-bottom: 4px;
  text-align: right;
}}
.prod-overview {{
  margin: 0 0 5px;
  font-size: 8pt;
  line-height: 1.46;
  color: #1E293B;
}}
.prod-pills {{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 4px;
}}
.pill-item {{
  background: var(--white);
  border: 1px solid var(--line);
  padding: 2.5px 7px;
  border-radius: 4px;
  font-size: 7.6pt;
}}
.pill-lbl {{ color: var(--muted); }}
.pill-orange {{ color: var(--orange); font-family: 'SHLatin', 'SHArabic', sans-serif; }}
.buyer-line {{
  font-size: 7.5pt;
  color: #334155;
  line-height: 1.38;
}}
.prod-hero-media {{
  display: flex;
  flex-direction: column;
  gap: 4px;
}}
.p-main-img {{
  width: 100%;
  height: 41mm;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--line);
  display: block;
}}
.p-thumbs {{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}}
.p-thumb {{
  width: 100%;
  height: 15mm;
  object-fit: cover;
  border-radius: 3px;
  border: 1px solid var(--line);
  display: block;
}}
.spec-table td {{
  padding: 2.8px 6px;
  font-size: 7.6pt;
}}
.spec-k {{
  width: 26%;
  font-weight: 700;
  color: var(--navy);
  background: #F1F5F9;
}}
.sizing-box {{
  margin-top: 5px;
  background: #EFF6FF;
  border: 1px solid #BFDBFE;
  border-right: 3.5px solid #1D4ED8;
  border-radius: 4px;
  padding: 6px 9px;
}}
.sizing-title {{
  font-weight: 700;
  font-size: 8.3pt;
  color: #1E3A8A;
  margin-bottom: 2px;
}}
.sizing-box p {{
  margin: 0;
  font-size: 7.7pt;
  line-height: 1.44;
  color: #1E293B;
}}

/* Product Page B */
.svg-card {{
  border: 1px solid var(--line);
  border-radius: 6px;
  overflow: hidden;
  background: var(--white);
  margin-top: 4px;
}}
.svg-head {{
  background: var(--navy);
  color: var(--white);
  padding: 4.5px 9px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}
.svg-title {{
  font-weight: 700;
  font-size: 8.3pt;
}}
.svg-sub {{
  font-family: 'SHLatin', sans-serif;
  font-size: 7.2pt;
  color: #CBD5E1;
}}
.schematic-svg {{
  display: block;
  background: #FFFFFF;
  font-family: 'SHArabic', 'SHLatin', sans-serif;
}}
.steps-list {{
  margin: 3px 0 6px;
  padding-right: 17px;
  font-size: 8.1pt;
  line-height: 1.46;
}}
.steps-list li {{
  margin-bottom: 4px;
  padding-right: 2px;
}}
.test-card {{
  background: #F0FDF4;
  border: 1px solid #BBF7D0;
  border-top: 3px solid var(--green);
  border-radius: 5px;
  padding: 7px 9px;
}}
.test-card h4 {{
  margin: 0 0 4px;
  font-size: 8.6pt;
  color: #166534;
}}
.test-card ul {{
  margin: 0;
  padding-right: 14px;
  font-size: 7.7pt;
  line-height: 1.44;
}}
.test-card li {{ margin-bottom: 3px; }}
.trouble-card {{
  background: #FFF7ED;
  border: 1px solid #FED7AA;
  border-top: 3px solid var(--orange);
  border-radius: 5px;
  padding: 7px 9px;
}}
.trouble-card h4 {{
  margin: 0 0 4px;
  font-size: 8.6pt;
  color: #9A3412;
}}
.trouble-card p {{
  margin: 0;
  font-size: 7.8pt;
  line-height: 1.48;
  color: #1E293B;
}}

/* Roadmap */
.roadmap-col {{
  display: flex;
  flex-direction: column;
  gap: 8px;
}}
.phase-card {{
  border: 1px solid var(--line);
  border-radius: 5px;
  overflow: hidden;
  background: var(--white);
}}
.phase-head {{
  padding: 6px 10px;
  color: var(--white);
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 9pt;
}}
.phase-1 {{ background: var(--navy); }}
.phase-2 {{ background: #1E3A5F; }}
.phase-3 {{ background: #9A3412; }}
.phase-tag {{
  background: var(--orange);
  color: var(--white);
  padding: 1.5px 7px;
  border-radius: 3px;
  font-size: 7.6pt;
  font-weight: 700;
  white-space: nowrap;
}}
.phase-3 .phase-tag {{ background: var(--navy); }}
.phase-body {{
  padding: 7px 11px;
  background: var(--slate);
}}
.phase-body ul {{
  margin: 0;
  padding-right: 15px;
  font-size: 8.1pt;
  line-height: 1.48;
}}
.phase-body li {{ margin-bottom: 3.5px; }}

/* Brands strip */
.brands-panel {{
  margin: 8px 0 4px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 5px;
  padding: 8px 10px;
}}
.brands-row-title {{
  font-size: 8.2pt;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 5px;
}}
.brands-grid {{
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}}
.brand-chip {{
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 4px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'SHLatin', sans-serif;
  font-size: 7.4pt;
  font-weight: 700;
  color: var(--navy);
}}
.brand-chip img {{
  height: 15px;
  max-width: 52px;
  object-fit: contain;
  display: block;
}}

/* FAT Checklist */
.fat-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}}
.fat-box {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-top: 3px solid var(--navy);
  border-radius: 5px;
  padding: 8px 10px;
}}
.fat-box h4 {{
  margin: 0 0 6px;
  font-size: 9pt;
  color: var(--navy);
}}
.check-list {{
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 8pt;
  line-height: 1.5;
}}
.check-list li {{
  position: relative;
  padding-right: 16px;
  margin-bottom: 4.5px;
}}
.check-list li::before {{
  content: "☐";
  position: absolute;
  right: 0;
  top: 0;
  color: var(--orange);
  font-weight: 700;
}}

/* Back Cover */
.back-inner {{
  padding: 18mm 18mm 14mm 14mm;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}
.back-title {{
  margin: 6px 0 10px;
  font-size: 19pt;
  line-height: 1.35;
  color: var(--white);
}}
.back-sub {{
  margin: 0 0 18px;
  font-size: 9.8pt;
  line-height: 1.7;
  color: #D6E0EC;
}}
.contact-cards {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}}
.c-card {{
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.16);
  border-right: 3px solid var(--orange);
  border-radius: 5px;
  padding: 10px 12px;
}}
.c-card.full-span {{
  grid-column: 1 / -1;
}}
.c-label {{
  font-size: 8pt;
  color: var(--orange);
  font-weight: 700;
  margin-bottom: 4px;
}}
.c-val {{
  font-size: 8.4pt;
  font-weight: 700;
  color: var(--white);
  word-break: normal;
  line-height: 1.45;
}}
.back-disclaimer {{
  border-top: 1px solid rgba(255,255,255,0.18);
  padding-top: 10px;
  font-size: 8pt;
  line-height: 1.55;
  color: #CBD5E1;
}}
.copyright-line {{
  margin-top: 6px;
  color: var(--orange);
  font-weight: 700;
  font-size: 8.5pt;
}}
</style>
</head>
<body>
{pages}
</body>
</html>
"""


def main() -> None:
    html_content = build_html()
    with tempfile.TemporaryDirectory(prefix="sh-guide-") as tmpdir:
        tmp_path = Path(tmpdir)
        html_file = tmp_path / "guide.html"
        profile_dir = tmp_path / "chrome-profile"
        html_file.write_text(html_content, encoding="utf-8")

        cmd = [
            CHROME_BIN,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            f"--user-data-dir={profile_dir}",
            "--no-pdf-header-footer",
            f"--print-to-pdf={OUT_PDF}",
            html_file.as_uri(),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0 or not OUT_PDF.exists():
            raise RuntimeError(f"Chrome PDF failed (rc={res.returncode}): {res.stderr}")

    size_mb = OUT_PDF.stat().st_size / (1024 * 1024)
    print(f"Successfully generated {OUT_PDF} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
