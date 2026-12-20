#!/usr/bin/env python3
"""Generate the comprehensive 61-page Arabic Engineering, Products, Illustrated Spare Parts, Fasteners, Sizing, Wiring, As-Built & Business Guide PDF for SH Electrical & Control Systems."""

from __future__ import annotations

import html
import subprocess
import tempfile
from pathlib import Path

from asbuilt_svgs import (
    ASBUILT_BY_ID,
    render_enclosure_sizing_svg,
    render_iec_legend_svg,
    render_wire_zones_svg,
)
from guide_data import PRODUCTS_DATA
from guide_svgs import SCHEMATIC_BY_ID

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = Path(__file__).resolve().parent / "fonts"
PARTS_DIR = Path(__file__).resolve().parent / "parts_photos"
OUT_PDF = ROOT / "SH-Products-Engineering-Learning-Guide-AR.pdf"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

TOTAL_PAGES = 61


def uri(path: Path) -> str:
    return path.resolve().as_uri()


def pub_uri(rel: str) -> str:
    return uri(PUBLIC / rel)


def part_uri(slug: str) -> str:
    return uri(PARTS_DIR / f"{slug}.jpg")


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
        مرجع هندسي وتطبيقي شامل لجميع منتجات المشروع الـ 14 (مكاوي البخار والغلايات، لوحات DOL، ستار/دلتا، السوفت ستارتر، محولات التردد VFD، التحويل التلقائي ATS، أتمتة PLC/HMI، التوزيع MDB/SDB، إدارة المباني BMS، الحريق، وتحسين معامل القدرة PFC) — بالصور الحقيقية لكل منتج و<strong>صور استوديو لكل قطعة غيار وأنواع المسامير والورد</strong>، دليل مقاسات الصاج والأسلاك والبارات، ومخططات As-Built الكاملة وفق IEC 60617.
      </p>
      <div class="cover-stats">
        <div class="stat-box"><strong dir="ltr">14</strong><span>منتجاً ولوحة بالتفصيل</span></div>
        <div class="stat-box"><strong dir="ltr">36</strong><span>صورة قطع غيار ومسامير</span></div>
        <div class="stat-box"><strong dir="ltr">61</strong><span>صفحة مرجعية ومصوّرة</span></div>
        <div class="stat-box"><strong dir="ltr">14</strong><span>مخطط As-Built هندسي</span></div>
      </div>
    </div>

    <div class="cover-photo-wrap">
      <img src="{hero_img}" alt="ورشة تجميع لوحات SH الكهربائية" />
      <div class="cover-photo-caption">تجميع واختبار اللوحات الكهربائية والتحكم الصناعي — معيار التوصيل المنظم (Zero-Clutter Engineering)</div>
    </div>

    <div class="cover-footer-bar">
      <div><strong>الموقع الرسمي:</strong> <span dir="ltr">https://shh-electrical.vercel.app/ar/</span></div>
      <div><strong>واتساب ومقايسات:</strong> <span dir="ltr">+20 115 580 4733</span></div>
      <div><strong>الورشة:</strong> جسر السويس — القاهرة الكبرى</div>
    </div>
  </div>
</section>
"""


def build_toc() -> str:
    prod_rows = ""
    for idx, p in enumerate(PRODUCTS_DATA):
        pg_start = 16 + idx * 3
        prod_rows += f"""
        <tr>
          <td class="c-num" dir="ltr">{p['num']}</td>
          <td><strong>{esc(p['title_ar'])}</strong><div class="td-sub" dir="ltr">{esc(p['title_en'])}</div></td>
          <td>{esc(p['difficulty'])}</td>
          <td class="c-price" dir="ltr">{esc(p['price'])}</td>
          <td class="c-pg" dir="ltr">{pg_start} – {pg_start + 2}</td>
        </tr>
        """
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("الفهرس الشامل وخريطة الدليل", 2)}
  <div class="content">
    <div class="sec-kicker">TABLE OF CONTENTS · الفهرس الكامل</div>
    <h2 class="sec-title">خريطة الدليل: من الأساسيات والصور والمسامير حتى الـ As-Built وتأسيس المشروع</h2>
    <p class="lead">
      صُمّم هذا المرجع ليكون دليلك العملي الميداني؛ يبدأ بالأساسيات و<strong>قاموس الـ 16 مكوّناً بالصور</strong> ومفتاح الـ As-Built، ثم <strong>مقاس الصاج، وموسوعة مكونات اللوحة بالصور (الأسلاك والبارات والتثبيت والباب والمسامير والورد)</strong>، ومقاسات الأسلاك لكل لوحة، ثم كل منتج في 3 صفحات، ويختتم بخطة 90 يوماً والتسعير والـ FAT.
    </p>

    <div class="toc-grid-top">
      <div class="toc-block">
        <div class="toc-block-title">القسم 1 و 2 — الأساسيات وقطع الغيار بالصور والصاج</div>
        <ul>
          <li><span>الأساسيات + قاموس 16 مكوّناً بالصور + الجداول ومفتاح As-Built</span><strong dir="ltr">ص 3 – 7</strong></li>
          <li><span>اختيار مقاس الصاج والأبعاد + جدول الصاج للـ 14 لوحة</span><strong dir="ltr">ص 8 – 9</strong></li>
          <li><span>موسوعة قطع الغيار بالصور (الأسلاك، البارات، الباب، المسامير)</span><strong dir="ltr">ص 10 – 12</strong></li>
          <li><span>حساب مقاس السلك (كم مللي؟) + خريطة الأسلاك لكل لوحة</span><strong dir="ltr">ص 13 – 14</strong></li>
        </ul>
      </div>
      <div class="toc-block">
        <div class="toc-block-title">القسم 2 و 4 — الورشة وبناء المشروع</div>
        <ul>
          <li><span>تجهيز الورشة: العُدد، أجهزة القياس، طاولة الاختبار، والسلامة</span><strong dir="ltr">ص 15</strong></li>
          <li><span>خطة التعلّم العملية في 90 يوماً (من الأسهل للأصعب)</span><strong dir="ltr">ص 58</strong></li>
          <li><span>بزنس اللوحات: التسعير بالفئتين، الماركات المعتمدة، وجلب العملاء</span><strong dir="ltr">ص 59</strong></li>
          <li><span>قائمة فحص التسليم النهائي (FAT Checklist) والضمان والختام</span><strong dir="ltr">ص 60 – 61</strong></li>
        </ul>
      </div>
    </div>

    <div class="sub-heading">القسم 3 — الموسوعة العملية للمنتجات الـ 14 (3 صفحات لكل منتج شاملة الـ As-Built)</div>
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


def _render_glossary_cards(items: list[tuple[str, str, str, str, str]]) -> str:
    cards = ""
    for slug, code, name, desc, usage in items:
        cards += f"""
        <div class="glossary-card">
          <div class="glossary-img-wrap">
            <img src="{part_uri(slug)}" alt="{esc(name)}" />
          </div>
          <div class="glossary-body">
            <div class="glossary-code" dir="ltr">{esc(code)}</div>
            <div class="glossary-name">{esc(name)}</div>
            <p class="glossary-desc">{esc(desc)}</p>
            <div class="glossary-usage"><strong>الاستخدام:</strong> {esc(usage)}</div>
          </div>
        </div>
        """
    return cards


def build_glossary_page_1(page_num: int = 4) -> str:
    items = [
        ("mcb", "MCB (1P–4P)", "قاطع فرعي مصغّر", "حماية الدوائر الصغيرة والكنترول من القصر والحمل الزائد (حتى 63A–125A) بفصل حراري ومغناطيسي.", "دوائر التحكم والإضاءة والبرايز والغلايات الصغيرة"),
        ("mccb", "MCCB (3P/4P)", "قاطع مقولب رئيسي", "قاطع قوى صناعي يتحمل تيارات قصر عالية (36–65 kA) بمدى 63A حتى 1600A مع إمكانية ضبط التيار.", "مداخل لوحات MDB وATS وVFD وستار/دلتا"),
        ("mpcb", "MPCB", "قاطع حماية محرك", "يجمع حماية القصر والحمل الزائد معاً في جهاز واحد ومضبوط بقرص على أمبير المحرك FLA مباشرة.", "لوحات DOL والمضخات والماكينات المدمجة"),
        ("rccb", "RCCB / RCBO", "قاطع تسريب أرضي", "يفصل الكهرباء خلال مللي ثوانٍ عند تسريب 30mA لحماية الإنسان من الصعق أو 300mA ضد الحريق.", "لوحات SDB/DB ووحدات مكاوي البخار"),
        ("contactor", "Contactor (KM)", "كونتاكتور قوى", "مفتاح كهرومغناطيسي يتحمل آلاف مرات الوصل والفصل للتيارات العالية (AC-3 للمحركات / AC-1 للسخانات).", "جميع لوحات المحركات والسخانات والـ ATS"),
        ("overload", "Thermal Overload (F1)", "أوفرلود حراري", "يركب أسفل الكونتاكتور ويحمي المحرك من زيادة التيار عبر نقطته 95–96 NC ونقطة الإنذار 97–98 NO.", "لوحات DOL وستار/دلتا وVFD Bypass"),
        ("pfr", "Phase Failure Relay", "جهاز حماية الفازات", "يفصل دائرة الكنترول فوراً عند سقوط فازة أو انعكاس التتابع أو ارتفاع/هبوط الجهد لحماية المحركات.", "المضخات والـ ATS والغلايات 3 فاز"),
        ("timer", "Timer Relay (KT)", "تايمر زمني / ستار-دلتا", "يؤخر التشغيل أو الإيقاف؛ وتايمر ستار/دلتا يحتوي زمن وقفة 50ms لمنع تلامس KM2 وKM3 معاً.", "لوحات ستار/دلتا وطلمبات الجوكي"),
    ]
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — قاموس المكونات بالصور (1/2): القواطع والتحكم", page_num)}
  <div class="content">
    <div class="sec-kicker">ILLUSTRATED COMPONENTS DICTIONARY · PART 1 OF 2</div>
    <h2 class="sec-title">قاموس قطع الغيار بالصور (1): القواطع الرئيسية والكونتاكتورات والحمايات</h2>
    <p class="lead">
      تعرّف على شكل كل قطعة حقيقية داخل الورشة قبل أن تراها على المخطط. عند الشراء راجع دائماً: <strong>الجهد المقنن</strong> (220V / 380V / 24VDC)، <strong>الأمبير وفئة التشغيل</strong> (AC-3 للمحركات، AC-1 للسخانات)، و<strong>أصلية الماركة</strong>.
    </p>
    <div class="glossary-grid">
      {_render_glossary_cards(items)}
    </div>
    <div class="callout-slate" style="margin-top:8px;">
      <strong>قاعدة التفرقة البصرية السريعة:</strong> <strong>MCB</strong> ذراع رفيع متماثل يركب على سكة DIN · <strong>MCCB</strong> جسم أسود مقولب ثقيل · <strong>MPCB</strong> به زرار أحمر/أسود وقرص أمبير · <strong>RCCB</strong> يتميز بزر اختبار (<span dir="ltr">Test Button</span>) أزرق أو أصفر.
    </div>
  </div>
  {page_footer("القسم 1 — قاموس المكونات بالصور (1/2): القواطع والحمايات", page_num)}
</section>
"""


def build_glossary_page_2(page_num: int = 5) -> str:
    items = [
        ("interposing_relay", "Interposing Relay (K)", "ريليه ربط معزول", "ريليه صغير (24VDC أو 220VAC) بقاعدة DIN يعزل مخارج الـ PLC أو الـ DDC عن أحمال القوى.", "لوحات PLC وBMS وإنذار الحريق"),
        ("pid", "PID Controller", "متحكم حرارة رقمي", "يقرأ حساس الحرارة (PT100 / Thermocouple) ويضبط السخان بدقة 1°C بدون تذبذب حراري.", "غلايات مكاوي البخار وماكينات البلاستيك"),
        ("wlr", "Water Level Relay", "ريليه منسوب المياه", "يقيس وجود الماء عبر 3 مجسّات ستانلس (Com/Low/High) لفصل السخان عند الجفاف وتشغيل الطلمبة.", "غلايات البخار وخزانات المياه والآبار"),
        ("solenoid", "Solenoid Valve (YV)", "صمام سولينويد بخار", "محبس كهربائي بملف (220V/24V)؛ في البخار يجب أن يكون جسمه نحاسياً وحرارياً يتحمل 160°C.", "مكاوي البخار الصناعية وأنظمة الري"),
        ("soft_starter", "Soft Starter (SS)", "جهاز بدء ناعم إلكتروني", "يرفع ويخفض الجهد تدريجياً بالثايرستورات لمنع صدمة البدء العالية والمطرقة المائية في الأنابيب.", "الطلمبات العميقة والسيور والكسارات"),
        ("vfd", "VFD / Inverter", "محول التردد (إنفرتر)", "يتحكم بالسرعة والضغط (PID) بتغيير التردد (0–50Hz) ويوفر حتى 40% من فاتورة الطاقة.", "طلمبات الآبار والرفع والمراوح والعمليات"),
        ("pfc_cap", "PFC Capacitor", "مكثف تحسين معامل القدرة", "أسطوانة معدنية 3 فاز مزوّدة بمقاومات تفريغ لتعويض الطاقة غير الفعّالة وإلغاء غرامة الكهرباء.", "لوحات تحسين معامل القدرة PFC"),
        ("smps", "SMPS (24VDC)", "باور سبلاي صناعي", "يحوّل 220VAC إلى 24VDC نقي ومستقر لتغذية الـ PLC والـ HMI والحساسات والريليهات.", "لوحات PLC وBMS وإنذار الحريق"),
    ]
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — قاموس المكونات بالصور (2/2): الأتمتة والقدرة", page_num)}
  <div class="content">
    <div class="sec-kicker">ILLUSTRATED COMPONENTS DICTIONARY · PART 2 OF 2</div>
    <h2 class="sec-title">قاموس قطع الغيار بالصور (2): الريليهات، الغلايات، الإلكترونيات، والـ 24VDC</h2>
    <p class="lead">
      الفرق بين لوحة التحكم البسيطة ولوحة الأتمتة الصناعية الحديثة يظهر في هذه المكونات الثمانية — من متحكمات الحرارة ومنسوب المياه الخاصة بالغلايات إلى السوفت ستارتر والإنفرتر والباور سبلاي 24VDC.
    </p>
    <div class="glossary-grid">
      {_render_glossary_cards(items)}
    </div>
    <div class="callout-orange" style="margin-top:8px;">
      <strong>تنبيه أمان حاسم:</strong> انتظر دائماً <strong>5 دقائق</strong> بعد فصل الكهرباء عن أي <strong>VFD</strong> أو <strong>مكثف PFC</strong> قبل لمس أطرافه، وقِس الجهد بالأفوميتر للتأكد من تمام تفريغ الشحنة.
    </div>
  </div>
  {page_footer("القسم 1 — قاموس المكونات بالصور (2/2): الأتمتة والقدرة", page_num)}
</section>
"""


def build_sizing_standards_page(page_num: int = 6) -> str:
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
  {page_header("القسم 1 — الجداول الذهبية للحسابات ومعيار الورشة", page_num)}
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
  {page_footer("القسم 1 — الجداول الذهبية للحسابات ومعيار الورشة", page_num)}
</section>
"""


def build_iec_legend_page(page_num: int = 6) -> str:
    legend_svg = render_iec_legend_svg()
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 1 — دليل قراءة الـ As-Built ومفتاح رموز IEC 60617", page_num)}
  <div class="content">
    <div class="sec-kicker">SECTION 01 · AS-BUILT ENGINEERING READING GUIDE</div>
    <h2 class="sec-title">كيف تقرأ مخططات الـ As-Built (منين بيودي على فين)؟</h2>
    <p class="lead">
      كل منتج في هذا الدليل يحتوي على صفحة <strong>رسم هندسي (As-Built CAD Sheet)</strong> بنظام <strong>IEC 60617</strong> تبيّن بالضبط: مسار القوى من القاطع حتى المحرك/السخان، تسلسل الكنترول بالأرقام، جدول روزتات التوصيل <span dir="ltr">X1 / X2</span>، وتوزيع اللوحة الداخلي وعلى الباب. احفظ هذا المفتاح لتقرأ أي لوحة في ثوانٍ:
    </p>

    <div class="cad-svg-box">
      {legend_svg}
    </div>

    <div class="two-col" style="margin-top:6px">
      <div class="info-card accent-border">
        <h3>قواعد ترقيم الأسلاك والروزتات (SH Wire Tagging)</h3>
        <ul>
          <li><strong>فازات القوى (Power):</strong> <span dir="ltr">L1</span> بني · <span dir="ltr">L2</span> أسود · <span dir="ltr">L3</span> رمادي · <span dir="ltr">N</span> أزرق · <span dir="ltr">PE</span> أخضر×أصفر (خط متقطع).</li>
          <li><strong>دائرة التحكم (220VAC):</strong> ترقيم تسلسلي <span dir="ltr">C1, C2, C3...</span> يتغيّر رقم السلك بعد كل نقطة تلامس (أوفرلود أو زر أو مفتاح) لتتبع الأعطال بسهولة.</li>
          <li><strong>إشارات الـ PLC والـ BMS:</strong> <span dir="ltr">+24V / 0V</span> باللون الأزرق الداكن، وإشارات <span dir="ltr">4–20mA</span> بكابل شيلد معزول في مجرى منفصل.</li>
          <li><strong>روزتات الربط (<span dir="ltr">X1 / X2</span>):</strong> <span dir="ltr">X1</span> لخروج القوى للميدان، و<span dir="ltr">X2</span> لدخل الحساسات والعوامات وأزرار الموقع.</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>تتبّع أي صفحة As-Built في 3 خطوات عملية</h3>
        <ul>
          <li><strong>1) ابدأ من أعلى اليسار (القوى):</strong> تتبّع الخط من بارات <span dir="ltr">L1/L2/L3</span> نزولاً عبر القاطع <span dir="ltr">Q1</span> والكونتاكتور <span dir="ltr">KM</span> والأوفرلود <span dir="ltr">F1</span> إلى روزتة <span dir="ltr">X1</span> ثم المحرك/الغلاية.</li>
          <li><strong>2) انتقل إلى اليمين (التحكم):</strong> اقرأ من فيوز <span dir="ltr">Q2</span> مروراً بنقاط الحماية الموصولة توالياً (<span dir="ltr">95-96</span>، <span dir="ltr">E-Stop</span>، <span dir="ltr">STOP</span>) حتى تصل لبوبينة <span dir="ltr">A1/A2</span>.</li>
          <li><strong>3) طابق مع جدول الروزتات وشكل اللوحة (GA):</strong> الجدول أسفل الرسم يخبرك <em>السلك الخارجي يركب فين بالضبط</em>، ومخطط <span dir="ltr">Backplate/Door</span> يريك مكان كل قطعة فعلياً.</li>
        </ul>
      </div>
    </div>
  </div>
  {page_footer("القسم 1 — دليل قراءة المخطط الهندسي (As-Built) ومفتاح رموز IEC 60617", page_num)}
</section>
"""


def build_enclosure_sizing_page(page_num: int = 7) -> str:
    sizing_svg = render_enclosure_sizing_svg()
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — دليل اختيار مقاس الصاج والأبعاد (H × W × D)", page_num)}
  <div class="content">
    <div class="sec-kicker">SECTION 02 · ENCLOSURE &amp; SHEET-METAL SIZING GUIDE</div>
    <h2 class="sec-title">إزاي تختار مقاس الصاج وأبعاد الكابينة وسماكتها بدقة هندسية؟</h2>
    <p class="lead">
      اللوحة الممتازة بتبدأ من كابينة صاج محسوبة صح: لا ضيقة تخنق الأسلاك وتولّد حرارة، ولا ضخمة ترفع التكلفة بلا داعٍ. القاعدة الأساسية في الورشة هي رسم أماكن المكونات أولاً مع <strong>مجاري أسلاك + مسافات تبريد + فراغ ثني كابلات + 25% توسع مستقبلي</strong> ثم تثبيت الأبعاد <span dir="ltr">(H × W × D)</span>.
    </p>

    <div class="cad-svg-box">
      {sizing_svg}
    </div>

    <div class="rule-grid-4" style="margin-top:8px">
      <div class="info-card accent-border rule-box">
        <h3>1. معادلة العرض (W) والارتفاع (H)</h3>
        <ul>
          <li><strong>العرض (<span dir="ltr">W</span>):</strong> مجموع عرض أكبر صف مكونات + <span dir="ltr">40–60 mm</span> لكل مجرى رأسي + <span dir="ltr">40 mm</span> هوامش جانبية + <strong>20%–25%</strong> توسع.</li>
          <li><strong>الارتفاع (<span dir="ltr">H</span>):</strong> مجموع ارتفاع صفوف DIN والبارات + <span dir="ltr">50 mm</span> لكل مجرى أفقي + فراغ ثني كابلات سفلي (<span dir="ltr">150–250 mm</span>).</li>
          <li><strong>قاعدة شكلية:</strong> في لوحات الجدار اجعل <span dir="ltr">H</span> أكبر من <span dir="ltr">W</span> بنسبة تقارب <span dir="ltr">1.25 – 1.4</span> لتسهيل توزيع الحرارة والدخول من أسفل.</li>
        </ul>
      </div>

      <div class="info-card rule-box">
        <h3>2. معادلة العمق (D) — أهم غلطة بالورشة!</h3>
        <ul>
          <li><strong>المعادلة:</strong> <span dir="ltr">D = 15 mm</span> (خلوص ظهر) + عمق أكبر مكوّن + <span dir="ltr">40–60 mm</span> خلوص للباب والأزرار.</li>
          <li><strong>لوحات DOL / SDB / غلايات:</strong> يكفي عمق <span dir="ltr">180 – 200 mm</span>.</li>
          <li><strong>ستار/دلتا · BMS · PLC:</strong> تحتاج <span dir="ltr">200 – 250 mm</span> للريليهات والمحولات والروزتات.</li>
          <li><strong>VFD / سوفت ستارتر / ATS / PFC:</strong> تحتاج <span dir="ltr">300 – 400 mm</span> لعمق الجهاز وبارات النحاس والذراع الدوّار (<span dir="ltr">Rotary Handle</span>).</li>
        </ul>
      </div>

      <div class="info-card rule-box">
        <h3>3. سماكة الصاج ونوع التركيب والدهان</h3>
        <ul>
          <li><strong><span dir="ltr">1.0 – 1.2 mm</span>:</strong> علب صغيرة خفيفة (DB / غلايات / DOL حتى <span dir="ltr">500×400 mm</span>).</li>
          <li><strong><span dir="ltr">1.5 mm</span>:</strong> القياسي لمعظم اللوحات الصناعية الحائطية (ستار/دلتا، ATS، VFD، BMS، PLC).</li>
          <li><strong><span dir="ltr">2.0 mm</span>:</strong> اللوحات الأرضية (<span dir="ltr">Free-Standing</span>) مثل MDB وPFC وATS الكبيرة، مع قاعدة <span dir="ltr">Plinth 100 mm</span>.</li>
          <li><strong>الصاجة الداخلية (Backplate):</strong> مجلفنة <span dir="ltr">2.0 mm</span> دائماً + دهان إلكتروستاتيك (<span dir="ltr">RAL 7035</span> قياسي / <span dir="ltr">RAL 3000</span> أحمر للحريق).</li>
        </ul>
      </div>

      <div class="info-card warn-border rule-box">
        <h3>4. درجة الحماية (IP) والتبريد والتهوية</h3>
        <ul>
          <li><strong><span dir="ltr">IP42</span>:</strong> داخل غرف كهرباء نظيفة ومكيّفة (SDB/DB مكتبية فقط).</li>
          <li><strong><span dir="ltr">IP54</span>:</strong> القياسي لكل مصانعنا وورش الملابس والمغاسل (ضد التراب ورذاذ الماء + جوان مطاطي).</li>
          <li><strong><span dir="ltr">IP55 / IP65</span>:</strong> للأماكن الخارجية المكشوفة والمزارع والآبار والغسيل بالماء.</li>
          <li><strong>مسافات التبريد:</strong> اترك <span dir="ltr">10–15 سم</span> خلوص أعلى وأسفل كل VFD أو سوفت ستارتر، وركّب مراوح طرد بفلتر لأن <span dir="ltr">IP54</span> يحبس الحرارة!</li>
        </ul>
      </div>
    </div>

    <div class="callout-navy" style="margin-top:8px">
      <div class="callout-title">مثال حسابي سريع (لوحة ستار/دلتا 30 HP / 22 kW)</div>
      <p>
        • <strong>العرض:</strong> <span dir="ltr">KM1(55) + KM2(55) + KM3(45) + Int(15) + Duct×2(80) + Margins(80) = 330 mm</span> ← +20% توسع = <strong><span dir="ltr">400 mm</span></strong>.<br/>
        • <strong>الارتفاع:</strong> <span dir="ltr">Q1(140) + KM(110) + F1(65) + Term(50) + Duct×3(120) + Bend(115) = 600 mm</span>.<br/>
        • <strong>العمق:</strong> <span dir="ltr">15 + MCCB/KM(130) + Door(55) = 200–250 mm</span> ← المقاس المثالي: <strong><span dir="ltr">600×400×250 mm</span> (صاج <span dir="ltr">1.5 mm</span>، <span dir="ltr">IP54</span>)</strong>.
      </p>
    </div>
  </div>
  {page_footer("القسم 2 — دليل اختيار مقاس الصاج والأبعاد (H × W × D)", page_num)}
</section>
"""


def build_enclosure_matrix_page(page_num: int = 8) -> str:
    rows_data = [
        ("01", "غلايات ومكاوي البخار (2–36 kW)", "500×400×200 (2–12 kW) · 600×400×250 (15–36 kW)", "1.2–1.5 mm · حائطي", "IP54 · مجرى 40×40", "حرارة داخلية عالية: أسلاك سيليكون + تهوية جانبية بفلتر"),
        ("02", "التشغيل المباشر (DOL · 1.5–11 kW)", "400×300×200 (حتى 7.5 kW) · 500×400×200 (11 kW)", "1.2 mm · حائطي", "IP54 · مجرى 25×40", "عمق 200 mm يكفي لمفتاح الأوفرلود واللمبات 22mm"),
        ("03", "ستار / دلتا (11–37 kW)", "600×400×250 (حتى 22 kW) · 700×500×250 (37 kW)", "1.5 mm · حائطي", "IP54 · مجرى 40×60", "حساب مساحة الـ 3 كونتاكتورات + الإنترلوك + تايمر KT"),
        ("04", "السوفت ستارتر (15–75 kW)", "700×500×250 (حتى 37 kW) · 900×600×300 (75 kW)", "1.5 mm · حائطي/أرضي", "IP54 · مجرى 40×60", "ترك 10 سم أعلى/أسفل الجهاز + مروحة طرد وفلتر"),
        ("05", "إنفرتر VFD اقتصادي (2.2–75 kW)", "800×600×300 (حتى 37 kW) · 1200×700×350 (75 kW)", "1.5 mm · حائطي/أرضي", "IP54 · 60×60 + 25×40", "مجرى منفصل لإشارات 4–20mA + مروحة طرد بثيرموستات"),
        ("06", "VFD الفئة الأولى + Bypass", "1000×600×300 (حتى 37 kW) · 1400×800×400 (75 kW)", "1.5–2.0 mm · أرضي", "IP54 · 60×60 + 40×40", "مساحة إضافية لكونتاكتورَي KM-D و KM-BP وملف الخنق"),
        ("07", "التحويل التلقائي ATS (63–800A)", "800×600×300 (63–250A) · 1200×800×400 (400–800A)", "1.5–2.0 mm · أرضي/حائطي", "IP54 · مجرى 60×60", "فراغ ثني كابلات الدخول/الخروج ≥ 200 mm أسفل اللوحة"),
        ("08", "أتمتة PLC / HMI", "800×600×250 (صغيرة) · 1000×800×300 (خط إنتاج)", "1.5 mm · حائطي/أرضي", "IP54 · 40×60 + 25×40", "عمق كافٍ لشاشة HMI بالباب + مجرى مستقل لـ 24VDC"),
        ("09", "التوزيع الرئيسية MDB (250–1600A)", "1800×800×400 (250–630A) · 2000×1000×600 (1600A)", "2.0 mm · أرضي + Plinth", "IP54 · مجاري/بارات", "قاعدة 100 mm + مساحة بارات خلفية وغطاء Polycarbonate"),
        ("10", "التوزيع الفرعية SDB / DB", "600×400×180 (18–24 خط) · 800×600×200 (36–48 خط)", "1.2–1.5 mm · حائطي/دفن", "IP42 / IP54 · 40×40", "باب داخلي بغطاء أمان (Dead Front) + جدول دوائر"),
        ("11", "إدارة المباني BMS / DDC", "700×500×200 (متوسطة) · 1000×700×250 (مركزية)", "1.5 mm · حائطي", "IP54 · 40×60 + 25×40", "ترتيب صفوف روزتات DI/DO/AI/AO بوضوح مع ترقيم النقاط"),
        ("12", "واجهة إنذار الحريق (FACP Int.)", "500×400×200 (4–8 ريليه) · 600×500×250 (+بطاريات)", "1.5 mm · أحمر RAL3000", "IP54 · مجرى 25×40", "مساحة سفلية آمنة لبطاريتَي 12V الاحتياطيتين"),
        ("13", "طلمبات مكافحة الحريق", "900×600×300 (جوكي/رئيسية) · 1200×800×350 (كبيرة)", "1.5–2.0 mm · أحمر RAL3000", "IP54 · مجرى 60×60", "دهان أحمر ناري معتمد + مساحة للذراع والمفاتيح والإنذار"),
        ("14", "تحسين معامل القدرة PFC", "1200×600×400 (25–100 kVAR) · 1800×800×500 (300 kVAR)", "1.5–2.0 mm · أرضي", "IP54 مهوّاة · 60×60", "تهوية علوية/سفلية إجبارية + 400–500 mm عمق لملفات الخنق"),
    ]
    tr_html = "".join(
        f"<tr><td class='c-num' dir='ltr'>{n}</td>"
        f"<td><strong>{esc(name)}</strong></td>"
        f"<td dir='ltr' class='mono-cell'>{esc(dims)}</td>"
        f"<td>{esc(thick)}</td>"
        f"<td dir='ltr' class='mono-cell'>{esc(ip)}</td>"
        f"<td>{esc(note)}</td></tr>"
        for n, name, dims, thick, ip, note in rows_data
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — جدول مقاسات الصاج الجاهز لجميع اللوحات الـ 14", page_num)}
  <div class="content">
    <div class="sec-kicker">ENCLOSURE DIMENSION MATRIX · جدول مقاسات الصاج العملي</div>
    <h2 class="sec-title">المرجع السريع لمقاسات الصاج (H × W × D mm) والسماكة ودرجة الحماية لكل لوحة</h2>
    <p class="lead">
      الأبعاد التالية تمثّل مقاسات السوق المصري القياسية للوحات <strong>SH</strong> (شاملة خلوصات الأسلاك ومجاري الكابلات و20% فراغ احتياطي). عند طلب تصنيع العلبة من ورشة الصاج اذكر دائماً: <strong>الارتفاع × العرض × العمق + سماكة الصاج + سماكة الباك بليت + لون الدهان + درجة الـ IP</strong>.
    </p>

    <table class="data-table mini-table">
      <thead>
        <tr>
          <th style="width:4%">#</th>
          <th style="width:21%">اللوحة والمدى</th>
          <th style="width:24%">الأبعاد الموصى بها (H×W×D mm)</th>
          <th style="width:14%">السماكة والتركيب</th>
          <th style="width:14%">IP + المجرى</th>
          <th style="width:23%">ملاحظة التبريد / الفراغ</th>
        </tr>
      </thead>
      <tbody>{tr_html}</tbody>
    </table>

    <div class="callout-orange" style="margin-top:8px">
      <strong>أشهر 5 أخطاء عند طلب علبة الصاج (تجنبها تماماً!):</strong>
      <div class="two-col" style="margin-top:4px; gap:8px; font-size:7.6pt; line-height:1.42;">
        <ul style="margin:0; padding-right:14px;">
          <li><strong>1) عمق ضيق مع الذراع الدوّار أو VFD:</strong> الباب يصطدم بالقاطع أو الإنفرتر ولا يُغلق!</li>
          <li><strong>2) إهمال فراغ ثني الكابلات السفلي:</strong> كابلات 35–95 mm² تحتاج 180–250 mm أسفل الـ MCCB.</li>
          <li><strong>3) نسيان اللون الأحمر RAL 3000:</strong> لوحات إنذار ومكافحة الحريق تُرفض استشارياً باللون الرمادي!</li>
        </ul>
        <ul style="margin:0; padding-right:14px;">
          <li><strong>4) طلب IP54 مغلقة تماماً للـ VFD أو PFC بدون مروحة:</strong> يؤدي لفصل حراري متكرر وتلف المكثفات.</li>
          <li><strong>5) اختيار علبة «على القدّ بالمللي»:</strong> لا يترك مجالاً لإضافة كونتاكتور أو ريليه مستقبلية أو فحص مريح.</li>
        </ul>
      </div>
    </div>
  </div>
  {page_footer("القسم 2 — جدول مقاسات الصاج الجاهز لجميع اللوحات الـ 14", page_num)}
</section>
"""


def _photo_strip_4(items: list[tuple[str, str]], height_mm: int = 21) -> str:
    cards = "".join(
        f'<div class="photo-card">'
        f'<img src="{part_uri(slug)}" alt="{esc(caption)}" style="height:{height_mm}mm;" />'
        f'<div class="photo-cap">{esc(caption)}</div>'
        f'</div>'
        for slug, caption in items
    )
    return f'<div class="photo-strip-4">{cards}</div>'


def build_panel_hardware_part1_page(page_num: int = 10) -> str:
    wires_rows = [
        ("H07V-K (شعر مرن PVC)", "نحاس مجدول مرن · 70°C · 450/750V", "التسليك الداخلي لكل اللوحات (القوى والكنترول 0.75–95 mm²)", "متعدد الألوان — ماركة Elsewedy"),
        ("سلك سيليكون حراري (SIAF)", "عزل سيليكون · حتى 180°C–200°C", "غلايات ومكاوي البخار، السخانات، والأفران فقط", "إلزامي لأن الـ PVC العادي يذوب!"),
        ("كابلات قوى NYM / NYY / XLPE", "عزل مزدوج PVC أو XLPE (مسلح/عادي)", "تغذية اللوحة من المحول أو ربط اللوحة بالمواتير الميدانية", "XLPE يتحمل حرارة وأمبير أعلى"),
        ("كابل شيلد مجدول (Shielded TP)", "زوج مجدول + جديلة نحاس/قصدير", "إشارات 4–20mA و0–10V وModbus RS-485 وPT100", "يُأرض الشيلد من طرف واحد فقط"),
        ("كابل مقاوم للحريق (FR Cable)", "عزل Mica/LSZH · حتى 750–950°C", "تغذية لوحات إنذار الحريق وطلمبات مكافحة الحريق", "لون أحمر أو برتقالي قياسي"),
        ("ضفيرة تأريض الباب (Earth Braid)", "نحاس مفلوق مرن بعراوي جاهزة", "ربط الباب الصاج بجسم اللوحة الرئيسي (PE)", "6 أو 10 mm² مرن ضد الكسر بالفتح"),
        ("كابل VFD شيلد (CY / SY)", "3 فازات + PE متماثل + شيلد كثيف", "بين مخرج الإنفرتر (U-V-W) والمحرك الميداني", "يمنع تشويش PLC وحساسات الضغط"),
    ]
    bus_items = [
        ("بارات النحاس الإلكتروليتي", "نحاس نقي 99.9% (مقصدَر أو عارٍ)", "توزيع التيار العالي داخل MDB وATS وPFC (> 125A)"),
        ("بارات المشط (Comb Busbar)", "نحاس معزول 1P / 3P / 4P", "ربط صف قواطع MCB بسرعة ونظافة في لوحات SDB/DB"),
        ("بارات N و PE المستقلة", "نحاس/صفر مثقبة بمسامير", "N معزولة عن الصاج تماماً · PE مربوطة مباشرة بجسم اللوحة"),
        ("عوازل البوست (SM25–SM51)", "بوليستر مقوى بالألياف الحمراء", "تثبيت بارات النحاس وعزلها عن الصاجة الخلفية"),
        ("الشيرنك الحراري (Heat Shrink)", "ألوان الفازات L1/L2/L3/N", "تغطية البارات وتمييز الفازات والحماية من التلامس"),
        ("غطاء الأمان الشفاف", "Polycarbonate / Plexiglass", "واجهة شفافة أمام البارات تمنع الصعق أثناء الفتح"),
        ("مسامير البارات (M8–M12)", "صلب 8.8 + وردة سوستة + صامولة", "ربط بمفتاح عزم (Torque Wrench) مع علامة قلم فحص"),
    ]
    amp_rows = [
        ("15 × 3 mm", "45 mm²", "125 A", "160 A", "لوحات SDB وتوزيع صغير"),
        ("20 × 5 mm", "100 mm²", "220 – 250 A", "320 A", "ATS 250A / MDB صغيرة"),
        ("30 × 5 mm", "150 mm²", "320 – 400 A", "450 A", "MDB / ATS 400A / PFC"),
        ("40 × 5 mm", "200 mm²", "450 – 500 A", "560 A", "لوحات مصانع متوسطة"),
        ("40 × 10 mm", "400 mm²", "630 – 800 A", "850 A", "MDB 630–800A"),
        ("50 × 10 mm", "500 mm²", "800 – 1000 A", "1050 A", "MDB 1000A رئيسية"),
        ("60 × 10 mm", "600 mm²", "1000 – 1250 A", "1250 A", "توزيع مصنع كبير"),
        ("2 × (50 × 10) mm", "1000 mm²", "1400 – 1600 A", "1650 A", "لوحات رئيسية ACB 1600A"),
    ]
    w_html = "".join(f"<tr><td><strong>{esc(a)}</strong></td><td>{esc(b)}</td><td>{esc(c)}</td><td>{esc(d)}</td></tr>" for a, b, c, d in wires_rows)
    b_html = "".join(f"<tr><td><strong>{esc(a)}</strong></td><td>{esc(b)}</td><td>{esc(c)}</td></tr>" for a, b, c in bus_items)
    a_html = "".join(
        f"<tr><td dir='ltr' class='mono-cell'><strong>{esc(a)}</strong></td><td dir='ltr'>{esc(b)}</td><td dir='ltr'><strong>{esc(c)}</strong></td><td dir='ltr'>{esc(d)}</td><td>{esc(e)}</td></tr>"
        for a, b, c, d, e in amp_rows
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — موسوعة مكونات اللوحة (1): الأسلاك وبارات النحاس", page_num)}
  <div class="content">
    <div class="sec-kicker">PANEL HARDWARE ENCYCLOPEDIA · PART 1 OF 2</div>
    <h2 class="sec-title">جميع أنواع الأسلاك والكابلات ومنظومة بارات النحاس داخل أي لوحة</h2>

    <div class="sub-heading" style="margin-top:2px">1. أنواع الأسلاك والكابلات المستخدمة في ورش اللوحات</div>
    <table class="data-table micro-table">
      <thead>
        <tr>
          <th style="width:24%">نوع السلك / الكابل</th>
          <th style="width:24%">المواصفة والعزل</th>
          <th style="width:31%">أين يُستخدم؟</th>
          <th style="width:21%">ملاحظة فنية مهمة</th>
        </tr>
      </thead>
      <tbody>{w_html}</tbody>
    </table>

    {_photo_strip_4([
        ("wires_flex", "أسلاك شعر مرن + سيليكون حراري"),
        ("shielded_fr_braid", "كابل شيلد · مقاوم للحريق · ضفيرة أرضي"),
        ("copper_busbar", "بارات نحاس إلكتروليتي + عوازل SM"),
        ("comb_neutral_pe", "بارة مشط + بارات N و PE"),
    ], height_mm=20)}

    <div class="sub-heading" style="margin-top:5px">2. مكونات منظومة البارات والتوزيع الداخلي (Busbar System)</div>
    <table class="data-table micro-table">
      <thead>
        <tr>
          <th style="width:28%">المكوّن</th>
          <th style="width:28%">الخامة / المقاس القياسي</th>
          <th style="width:44%">الوظيفة داخل اللوحة</th>
        </tr>
      </thead>
      <tbody>{b_html}</tbody>
    </table>

    <div class="sub-heading" style="margin-top:5px">3. جدول مقاسات بارات النحاس بالأمبير (داخل لوحة مغلقة IP54 عند 40°C)</div>
    <table class="data-table micro-table">
      <thead>
        <tr>
          <th style="width:20%">مقاس البارة (مم)</th>
          <th style="width:14%">المساحة</th>
          <th style="width:19%">تيار بارة واحدة (مغلقة)</th>
          <th style="width:16%">في هواء حر</th>
          <th style="width:31%">أشهر الاستخدامات</th>
        </tr>
      </thead>
      <tbody>{a_html}</tbody>
    </table>
    <p class="table-note">* <strong>قاعدة الحساب السريعة للبارات:</strong> خُذ كثافة تيار <span dir="ltr">1.2 – 1.6 A/mm²</span> داخل اللوحة المغلقة (أو <span dir="ltr">2 A/mm²</span> في الهواء الحر)، وبارات النيوترال <span dir="ltr">N</span> عادة 50%–100% من مساحة الفازة (100% في أحمال الـ VFD والإضاءة LED). استخدم دائماً بارات مطلية قصدير أو شيرنك حراري.</p>
  </div>
  {page_footer("القسم 2 — موسوعة مكونات اللوحة (1): الأسلاك والكابلات وبارات النحاس", page_num)}
</section>
"""


def build_panel_hardware_part2_page(page_num: int = 10) -> str:
    mounting_rows = [
        ("سكك DIN 35×7.5 / 35×15 mm", "صاج مجلفن مثقّب (طول 1 م / 2 م)", "تثبيت القواطع والكونتاكتورات والريليهات والروزتات"),
        ("مجاري كابلات PVC (Ducts)", "25×40 · 40×60 · 60×60 · 80×80 mm", "تنظيم وتغطية الأسلاك بامتلاء لا يتجاوز 70% للتهوية"),
        ("روزتات DIN (Terminals)", "2.5 · 4 · 6 · 10 · 16 · 35 · 70 mm²", "نقطة فصل آمنة بين أسلاك الورشة وكابلات الميدان"),
        ("ملحقات الروزتات", "End Clamps · End Plates · Jumpers", "تثبيت ومنع انزلاق الروزتات وعمل كباري التوزيع"),
        ("روزتات خاصة (اختيارية)", "فيوزية (Fuse) · أرضي (PE) · قصر CT", "حماية إشارات القياس وقصر محولات التيار أثناء الصيانة"),
        ("جلاندات كابلات (IP68)", "PG9–PG48 أو Metric M16–M63", "تثبيت الكابل بأسفل اللوحة ومنع دخول التراب والماء"),
    ]
    term_rows = [
        ("فيرولات معزولة (Bootlace)", "مفردة 0.5–16 mm² · مزدوجة Twin", "تغطية شعيرات السلك المرن — ممنوع ربط شعر مكشوف!"),
        ("عراوي نحاس هيدروليك (Lugs)", "16 · 25 · 35 · 50 · 70 · 95 – 240 mm²", "كبس كابلات القوى والبارات بمكبس هيدروليكي سداسي"),
        ("ترامل شوكة وحلقة معزولة", "أحمر (1.5) · أزرق (2.5) · أصفر (6 mm²)", "ربط الروزتات المساميرية والأزرار واللمبات بالباب"),
        ("أرقام أسلاك (Wire Markers)", "حلقات PVC مرقّمة أو طابعة حرارية", "ترقيم طرفَي كل سلك مطابقاً لمخطط As-Built"),
        ("تيب وتيكيتات (Nameplates)", "تيكيتات أكريليك محفورة + تحذير 380V", "تعريف كل قاطع ولمبة ومفتاح بالباب بالعربي/الإنجليزي"),
        ("الأفيز والقواعد والسوستة", "Cable Ties · Sticky Bases · Spiral Wrap", "حزم الأسلاك وعبورها من الصاجة للباب بدون احتكاك"),
    ]
    door_rows = [
        ("لمبات بيان 22mm (LED)", "أخضر RUN · أحمر PWR/FIRE · أصفر TRIP", "بيان حالة اللوحة بجهد 220VAC أو 24VDC"),
        ("أزرار تشغيل وإيقاف وطوارئ", "START (NO) · STOP (NC) · E-Stop (فطر)", "أوامر التشغيل السريعة مع زر طوارئ قفل ميكانيكي"),
        ("مفاتيح اختيار (Selectors)", "2-Pos (Man/Auto) · 3-Pos (H-O-A)", "التحويل بين التشغيل اليدوي والأوتوماتيك أو Bypass"),
        ("أجهزة قياس الباب", "فولت/أمبير رقمي · Analyzer · CT 5A", "مراقبة الجهد والتيار ومعامل القدرة دون فتح اللوحة"),
        ("مراوح طرد + فلاتر + Louver", "120×120 · 150×150 · 250×250 mm", "دخول هواء مفلتر من الأسفل وطرد الساخن من الأعلى"),
        ("ثيرموستات اللوحة + سخان", "0–60°C (NO للمروحة / NC للسخان)", "تشغيل التبريد عند 35°C ومنع تكثّف الرطوبة شتاءً"),
        ("جيب مخطط الباب (Pocket)", "بلاستيك A4 لاصق بالباب من الداخل", "حفظ مخطط As-Built وجدول الدوائر وتقرير الاختبار"),
    ]
    def _tbl(rows: list[tuple[str, str, str]]) -> str:
        return "".join(f"<tr><td><strong>{esc(a)}</strong></td><td>{esc(b)}</td><td>{esc(c)}</td></tr>" for a, b, c in rows)

    ferrules = [
        ("0.5 mm²", "أبيض", "#FFFFFF", "#0F233C"),
        ("0.75 mm²", "رمادي", "#94A3B8", "#FFFFFF"),
        ("1.0 mm²", "أحمر", "#DC2626", "#FFFFFF"),
        ("1.5 mm²", "أسود", "#1E293B", "#FFFFFF"),
        ("2.5 mm²", "أزرق", "#2563EB", "#FFFFFF"),
        ("4.0 mm²", "رمادي فاتح", "#64748B", "#FFFFFF"),
        ("6.0 mm²", "أصفر", "#EAB308", "#0F233C"),
        ("10 mm²", "أحمر غامق", "#991B1B", "#FFFFFF"),
        ("16 mm²", "أزرق داكن", "#1E3A8A", "#FFFFFF"),
    ]
    ferrule_chips = "".join(
        f'<div class="ferrule-chip" style="background:{bg};color:{fg};border-color:#94A3B8;">'
        f'<strong dir="ltr">{esc(sz)}</strong><span>{esc(col_ar)}</span></div>'
        for sz, col_ar, bg, fg in ferrules
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — موسوعة مكونات اللوحة (2): التثبيت والنهايات والباب", page_num)}
  <div class="content">
    <div class="sec-kicker">PANEL HARDWARE ENCYCLOPEDIA · PART 2 OF 2</div>
    <h2 class="sec-title">مكونات التثبيت والروزتات والنهايات والترقيم وإكسسوارات الباب والتهوية</h2>

    <div class="sub-heading" style="margin-top:1px">1. خامات التثبيت الداخلي والتنظيم وإدخال الكابلات</div>
    <table class="data-table micro-table">
      <thead><tr><th style="width:28%">المكوّن</th><th style="width:30%">المقاسات الشائعة بالورشة</th><th style="width:42%">الوظيفة والمعيار</th></tr></thead>
      <tbody>{_tbl(mounting_rows)}</tbody>
    </table>

    {_photo_strip_4([
        ("din_duct", "سكة DIN 35mm + مجرى PVC"),
        ("terminals_glands", "روزتات DIN + جلاندات IP68"),
        ("ferrules_markers", "فيرولات + أرقام أسلاك + ترامل"),
        ("copper_lugs", "عراوي نحاس + أفيز + سوستة"),
    ], height_mm=18)}

    <div class="sub-heading" style="margin-top:4px">2. خامات النهايات والكبس والترقيم (Terminations &amp; ID)</div>
    <table class="data-table micro-table">
      <thead><tr><th style="width:28%">المكوّن</th><th style="width:30%">المقاسات والأنواع</th><th style="width:42%">الوظيفة والمعيار</th></tr></thead>
      <tbody>{_tbl(term_rows)}</tbody>
    </table>

    <div class="ferrule-strip" style="margin-top:4px; padding:3.5px 6px;">
      <div class="ferrule-title" style="margin-bottom:2.5px; font-size:6.9pt;">دليل ألوان الفيرولات القياسي (DIN 46228-4 — اعرفه من اللون فوراً!)</div>
      <div class="ferrule-grid">{ferrule_chips}</div>
    </div>

    <div class="sub-heading" style="margin-top:4px">3. إكسسوارات الباب والقياس والتهوية والتوثيق</div>
    <table class="data-table micro-table">
      <thead><tr><th style="width:28%">المكوّن</th><th style="width:30%">الأنواع والمقاسات</th><th style="width:42%">الوظيفة والمعيار</th></tr></thead>
      <tbody>{_tbl(door_rows)}</tbody>
    </table>

    {_photo_strip_4([
        ("lamps_buttons", "لمبات بيان 22mm · أزرار · E-Stop"),
        ("meter_ct", "محلل الشبكة + محول تيار CT"),
        ("fan_filter", "مروحة طرد + فلتر هواء بغطاء"),
        ("thermostat_pocket", "ثيرموستات + سخان منع رطوبة"),
    ], height_mm=18)}

    <div class="callout-slate" style="margin-top:4px; padding:4.5px 8px; font-size:7pt;">
      <strong>قائمة إكسسوارات ثابتة لكل مقايسة:</strong> احسب بند الإكسسوارات (صاج + مجاري + DIN + روزتات + أسلاك + فيرولات + لمبات/أزرار + جلاندات + مروحة/فلتر) بنسبة <strong>12%–18%</strong> من تكلفة المكونات الأساسية.
    </div>
  </div>
  {page_footer("القسم 2 — موسوعة مكونات اللوحة (2): التثبيت والنهايات والباب والتهوية", page_num)}
</section>
"""


def build_fasteners_bolts_page(page_num: int = 12) -> str:
    items = [
        ("hex_bolt_88", "M8 – M12 · Grade 8.8 / Brass", "مسامير سداسية للبارات (Hex Bolts)", "مسامير صلب مجلفن درجة 8.8 أو نحاس أصفر لربط بارات النحاس وعراوي الكابلات الكبيرة بتحمل شد عالٍ.", "وصلات بارات MDB وATS وPFC (>125A)"),
        ("washers_set", "Flat · Spring · Belleville · Star", "الورد المسطحة والسوستة والمشرشرة", "تمنع فك المسامير بالاهتزاز والحرارة؛ الوردة المشرشرة (Star) تخدش دهان الصاج لضمان تأريض حقيقي.", "جميع مسامير البارات وتأريض جسم اللوحة"),
        ("insulator_stud", "SM25–SM51 · Earth Stud M6/M8", "جوايط عوازل البارات ومسامير التأريض", "عازل بوليستر أحمر بجويط داخلي لحمل البارات، ومسمار تأريض نحاس ملحوم بالصاج والباب.", "لوحات التوزيع MDB / SDB / ATS"),
        ("wall_anchor", "Steel Anchor M8 – M10", "خوابير ومسامير تثبيت الحائط (Anchors)", "مسامير تمدد حديد (إكسبانشن) لتحمل وزن اللوحة الثقيلة على الخرسانة أو الطوب دون سقوط.", "تثبيت اللوحات الحائطية في الموقع"),
        ("tek_screw", "M4.2 × 13 mm · Self-Drilling", "مسامير صاج سيلف دريل / تيكس (Tek)", "تحفر وتثبّت مباشرة في الصاج بدون بنطة؛ رأس بومبيه (Pan) أو سداسي لتثبيت السكك والمجاري.", "تثبيت سكك DIN ومجاري الكابلات بالباك بليت"),
        ("machine_screw", "M4 – M6 · Stainless / Zinc", "مسامير قلاووظ ماشين (Machine Screws)", "تُستخدم مع صامولة ووردة أو قلاووظ جاهز لتثبيت المكونات الثقيلة (MCCB / VFD / المحولات).", "تثبيت القواطع والإنفرتر والمراوح بالصاج"),
        ("countersunk_rivet", "M4/M5 CSK · Rivet 3.2–4.8mm", "مسامير رأس غاطس + برشام (Pop Rivets)", "الغاطس يختفي بمستوى السطح لعدم إعاقة الباب أو الفلتر، والبرشام لتثبيت التيكتات والمفصلات الدائم.", "تيكيتات الباب، الفلاتر، والأغطية الداخلية"),
        ("cage_nut", "M6 Spring-Steel + Nylon Washer", "صواميل قفصية للراكات (Cage Nuts)", "صامولة مربعة بكليبس زنبركي تدخل في الفتحات المربعة للراكات لتثبيت معدات الـ PLC والـ BMS.", "راكات وأجهزة PLC / BMS / الشبكات"),
    ]
    torque_rows = [
        ("M6", "8 – 10 N·m", "قواطع صغيرة وبارات N/PE"),
        ("M8", "18 – 22 N·m", "بارات 20×5 و 30×5 وعراوي 25–70 mm²"),
        ("M10", "35 – 42 N·m", "بارات 40×10 و 50×10 وعراوي 95–185 mm²"),
        ("M12", "60 – 70 N·m", "بارات رئيسية ≥ 800A–1600A"),
    ]
    t_html = "".join(
        f"<tr><td dir='ltr' class='mono-cell'><strong>{esc(sz)}</strong></td>"
        f"<td dir='ltr' class='c-price'>{esc(tq)}</td>"
        f"<td>{esc(us)}</td></tr>"
        for sz, tq, us in torque_rows
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — دليل أنواع المسامير والبراغي والورد في تجميع اللوحات", page_num)}
  <div class="content">
    <div class="sec-kicker">FASTENERS, BOLTS &amp; WASHERS GUIDE · دليل المسامير الكامل</div>
    <h2 class="sec-title">أنواع المسامير والصواميل والورد والبرشام المستخدمة داخل وخارج اللوحة</h2>
    <p class="lead">
      اختيار المسمار والوردة الخطأ سبب رئيسي لسخونة وصلات البارات وفك المكونات مع الاهتزاز. احفظ الأنواع الـ 8 التالية واستخدم دائماً <strong>مفتاح عزم (Torque Wrench)</strong> مع علامة فحص (<span dir="ltr">Torque Mark</span>) على مسامير البارات الرئيسية.
    </p>
    <div class="fastener-grid">
      {_render_glossary_cards(items)}
    </div>

    <div class="two-col" style="margin-top:6px;">
      <div>
        <div class="sub-heading" style="margin:0 0 3px;">جدول عزوم الربط القياسية لبارات النحاس (Grade 8.8)</div>
        <table class="data-table micro-table">
          <thead><tr><th style="width:18%">المسمار</th><th style="width:28%">عزم الربط</th><th style="width:54%">أين يُطبق؟</th></tr></thead>
          <tbody>{t_html}</tbody>
        </table>
      </div>
      <div class="callout-navy" style="padding:6px 9px; align-self:stretch;">
        <div class="callout-title" style="font-size:8pt;">3 قواعد ذهبية لمسامير وتأريض الورشة</div>
        <p style="font-size:7.1pt; line-height:1.4;">
          • <strong>ترتيب ربط البارات:</strong> رأس المسمار ← وردة مسطحة ← بارة + عروة ← وردة مسطحة ← وردة سوستة (أو بيلفيل) ← صامولة.<br/>
          • <strong>سر الوردة المشرشرة (Star Washer):</strong> ضعها أسفل صامولة التأريض <strong>لتخترق طبقة الدهان الإلكتروستاتيك</strong> وتعطي اتصالاً معدنياً حقيقياً.<br/>
          • <strong>الخامة المناسبة للبيئة:</strong> صلب مجلفن بالداخل · ستانلس <span dir="ltr">304</span> للمغاسل والرطوبة · نحاس أصفر للتيارات العالية جداً.
        </p>
      </div>
    </div>
  </div>
  {page_footer("القسم 2 — دليل أنواع المسامير والبراغي والورد وعزوم الربط", page_num)}
</section>
"""


def build_wire_sizing_rules_page(page_num: int = 11) -> str:
    amp_rows = [
        ("0.5 mm²", "3 – 5 A", "— (فيوز إشارة)", "فيرول 0.5", "إشارات تماثلية 4–20mA / 0–10V / PT100 (شيلد)"),
        ("0.75 mm²", "6 – 8 A", "فيوز 2A – 4A", "فيرول 0.75", "كنترول 24VDC (PLC / BMS / واجهة إنذار الحريق)"),
        ("1.0 mm²", "10 – 12 A", "MCB / فيوز 6A", "فيرول 1.0", "كنترول 220VAC وبوبينات الكونتاكتورات ولمبات الباب"),
        ("1.5 mm²", "15 – 18 A", "MCB 10A – 16A", "فيرول 1.5", "الإضاءة، كنترول ثقيل، محركات حتى 3 kW (4 HP)"),
        ("2.5 mm²", "21 – 25 A", "MCB 16A – 20A", "فيرول 2.5", "برايز، محولات تيار CT (إلزامي!)، محركات حتى 5.5 kW"),
        ("4.0 mm²", "28 – 34 A", "MCB 25A – 32A", "فيرول 4", "محركات 7.5 kW، تكييفات، سخانات غلايات حتى 18 kW"),
        ("6.0 mm²", "36 – 44 A", "MCB / MCCB 32–40A", "فيرول 6", "محركات 11 kW، مخارج غلايات 24 kW، لوحات DB فرعية"),
        ("10 mm²", "50 – 60 A", "MCCB 50A – 63A", "فيرول 10", "محركات 15–22 kW، سخانات 36 kW، ATS 63A"),
        ("16 mm²", "68 – 80 A", "MCCB 63A – 80A", "عروة 16 / فيرول", "محركات 30 kW، ATS 100A، تأريض رئيسي حتى 35 mm²"),
        ("25 mm²", "89 – 105 A", "MCCB 100A", "عروة نحاس 25", "محركات 37 kW، مغذيات SDB متوسطة، PFC 50 kVAR"),
        ("35 mm²", "110 – 130 A", "MCCB 125A", "عروة نحاس 35", "محركات 45–55 kW، ATS 125A، PFC 75 kVAR"),
        ("50 mm²", "134 – 160 A", "MCCB 160A", "عروة نحاس 50", "محركات 75 kW، ATS 160A، كابلات MDB فرعية"),
        ("70 – 95 mm²", "170 – 240 A", "MCCB 200 – 250A", "عروة نحاس 70/95", "مغذيات رئيسية (فوق 250A يُفضّل بارات نحاس)"),
    ]
    rows_html = "".join(
        f"<tr><td dir='ltr' class='mono-cell'><strong>{esc(a)}</strong></td>"
        f"<td dir='ltr'><strong>{esc(b)}</strong></td>"
        f"<td dir='ltr'>{esc(c)}</td>"
        f"<td>{esc(d)}</td>"
        f"<td>{esc(e)}</td></tr>"
        for a, b, c, d, e in amp_rows
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — دليل اختيار مقطع السلك (كم مللي؟) وجدول السعة", page_num)}
  <div class="content">
    <div class="sec-kicker">WIRE GAUGE SELECTION · إزاي تحدد كام مللي لكل خط</div>
    <h2 class="sec-title">القاعدة الهندسية لاختيار مقطع السلك النحاس (mm²) داخل وخارج اللوحة</h2>

    <div class="rule-grid-4" style="margin-bottom:6px">
      <div class="info-card rule-box">
        <h3>1. احسب تيار الحمل (FLA)</h3>
        <ul>
          <li>محرك 3 فاز: <span dir="ltr">I ≈ kW × 1.9 A</span></li>
          <li>سخان 3 فاز: <span dir="ltr">I ≈ kW × 1.52 A</span></li>
          <li>سخان 1 فاز: <span dir="ltr">I ≈ kW × 4.55 A</span></li>
        </ul>
      </div>
      <div class="info-card accent-border rule-box">
        <h3>2. اضرب في معامل الأمان</h3>
        <ul>
          <li>أحمال مستمرة (غلايات/مكثفات): <strong>× 1.25 – 1.35</strong></li>
          <li>للمكثفات PFC: <strong>× 1.43</strong> (التوافقيات)</li>
          <li>جو مصر (45°C): خذ مقاساً أعلى عند الحافة!</li>
        </ul>
      </div>
      <div class="info-card rule-box">
        <h3>3. طابق القاطع مع السلك</h3>
        <ul>
          <li>القاعدة المقدسة: <strong dir="ltr">I_load ≤ I_breaker ≤ I_wire</strong></li>
          <li>لا تركّب أبداً قاطع <span dir="ltr">32A</span> على سلك <span dir="ltr">2.5 mm²</span> لأن السلك سيحترق قبل أن يفصل القاطع!</li>
        </ul>
      </div>
      <div class="info-card warn-border rule-box">
        <h3>4. راجع هبوط الجهد (ΔV)</h3>
        <ul>
          <li>داخل اللوحة (أقل من متر): لا يهم الهبوط.</li>
          <li>للمحرك الميداني (&gt; 30 م): ارفع مقاساً أو اثنين ليبقى الهبوط <strong>≤ 3%</strong> للإضاءة و<strong>≤ 5%</strong> للمحركات.</li>
        </ul>
      </div>
    </div>

    <div class="sub-heading" style="margin-top:2px">جدول سعة الأسلاك النحاس (PVC داخل لوحة / مواسير عند ~40°C) والقاطع والفيرول المناسب</div>
    <table class="data-table mini-table">
      <thead>
        <tr>
          <th style="width:14%">المقطع (mm²)</th>
          <th style="width:15%">الأمبير الآمن</th>
          <th style="width:18%">القاطع المناسب</th>
          <th style="width:16%">الفيرول / العروة</th>
          <th style="width:37%">الاستخدام النموذجي في لوحات SH</th>
        </tr>
      </thead>
      <tbody>{rows_html}</tbody>
    </table>

    <div class="two-col" style="margin-top:7px">
      <div class="callout-navy" style="padding:7px 10px;">
        <div class="callout-title" style="font-size:8.4pt;">قاعدة حساب سلك التأريض الوقائي (PE — IEC 60364)</div>
        <p style="font-size:7.6pt; line-height:1.45;">
          • فازة <strong dir="ltr">S ≤ 16 mm²</strong> ← الأرضي <strong>يساويها (<span dir="ltr">PE = S</span>)</strong>.<br/>
          • فازة <strong dir="ltr">16 &lt; S ≤ 35 mm²</strong> ← الأرضي <strong><span dir="ltr">16 mm²</span></strong>.<br/>
          • فازة <strong dir="ltr">S &gt; 35 mm²</strong> ← الأرضي <strong>نصف الفازة (<span dir="ltr">PE = S / 2</span>)</strong>.
        </p>
      </div>
      <div class="callout-orange" style="padding:7px 10px; font-size:7.6pt; line-height:1.45;">
        <strong>قاعدتان ذهبيتان لا تُكسران أبداً في الورشة:</strong><br/>
        • <strong>أسلاك محول التيار (CT: S1–S2):</strong> <span dir="ltr">2.5 mm²</span> إلزامياً (حتى لو التيار 5A!) لتقليل الفقد وعدم خطأ القراءة — ولا يُفتح طرفا الـ CT أبداً تحت حمل!<br/>
        • <strong>سلك دوائر ستار/دلتا الفرعي:</strong> الكابل من Q1 لـ KM1/KM2 يحمل <strong>0.58 × FLA</strong> فقط، وليس تيار الخط الكامل!
      </div>
    </div>
  </div>
  {page_footer("القسم 2 — دليل اختيار مقطع السلك (كم مللي؟) وجدول السعة الكامل", page_num)}
</section>
"""


def build_wire_per_panel_page(page_num: int = 12) -> str:
    zones_svg = render_wire_zones_svg()
    panel_wires = [
        ("01", "غلايات ومكاوي البخار (2–36 kW)", "1 فاز: 2.5–4 mm² · 3 فاز: 4–10 mm² (سيليكون حراري 180°C!)", "1.0–1.5 mm² (أحمر C1–C4 / أزرق N)", "PT100 + WLR: 0.75 mm² (شيلد بعيد عن السخان)", "PE ≥ 2.5–6 mm² · ممنوع سلك PVC بجانب السخان"),
        ("02", "التشغيل المباشر (DOL · 1.5–11 kW)", "1.5 mm² (≤3 kW) · 2.5 (5.5) · 4 (7.5) · 6 (11 kW)", "1.0 mm² (C1–C5 + Latch 13–14)", "عوامة/برشر: 1.0–1.5 mm²", "PE = نفس مقطع الفازة · ترقيم طرفَي كل سلك"),
        ("03", "ستار / دلتا (11–37 kW)", "دخل Q1: 6–25 mm² · فروع KM1/2/3: 4–16 mm² (0.58×FLA)", "1.0 mm² (تايمر KT + إنترلوك)", "مفاتيح خارجية: 1.0 mm²", "PE = 6–16 mm² · 6 أسلاك مرقّمة للمحرك U1..V2"),
        ("04", "السوفت ستارتر (15–75 kW)", "6–10 mm² (15–22 kW) · 16–25 (30–37) · 35–50 (55–75 kW)", "1.0 mm² (DI1 / TOR / FAULT)", "مروحة + ثيرموستات: 1.0 mm²", "PE = 10–25 mm² · Bypass بنفس مقاس مسار القوى"),
        ("05", "إنفرتر VFD اقتصادي (2.2–75 kW)", "2.5–6 mm² (≤11 kW) · 10–25 (≤37) · 35–50 (≤75 kW)", "0.75–1.0 mm² (أمر تشغيل + RO)", "4–20mA / RS-485: 0.5–0.75 mm² شيلد", "PE = 4–25 mm² · فصل مجرى الشيلد ≥15 سم عن القوى"),
        ("06", "VFD الفئة الأولى + Bypass", "نفس مقاسات VFD + فرع Bypass كامل (6–50 mm²)", "1.0 mm² (مفتاح S1 + إنترلوك NC)", "4–20mA + Modbus: 0.5–0.75 mm² شيلد", "PE = 10–25 mm² · تأريض الشيلد عند جسم الـ VFD"),
        ("07", "التحويل التلقائي ATS (63–800A)", "10–16 mm² (63–100A) · 35–95 (125–250A) · بارات (≥400A)", "1.0–1.5 mm² (متحكم + إنترلوك)", "قياس فيوزات: 1.5 mm² · شاحن بطارية: 2.5 mm²", "PE = 16–50 mm² · N بنفس قدرة الفازة دائماً"),
        ("08", "أتمتة PLC / HMI", "تغذية 220VAC لـ SMPS: 1.5 mm² · مخارج ريليه: 1.5–2.5 mm²", "0.75–1.0 mm² (24VDC أزرق داكن)", "DI/AI/RS-485: 0.5–0.75 mm² شيلد", "PE = 2.5 mm² + فصل مجرى 24V عن 220/380VAC"),
        ("09", "التوزيع الرئيسية MDB (250–1600A)", "بارات نحاس 20×5 حتى 2×(50×10) mm (انظر ص 10)", "1.0 mm² (لمبات R/S/T + قياس فولت)", "CT (S1–S2): 2.5 mm² إلزامي!", "بارة PE رئيسية = 50% من بارة الفازة + ضفيرة باب"),
        ("10", "التوزيع الفرعية SDB / DB", "دخل Q0: 10–50 mm² · إضاءة 1.5–2.5 · برايز 2.5–4 · AC: 4–16", "1.0 mm² (لمبات بيان/مراقبة)", "— (أو SPD: 6–10 mm² قصير جداً)", "بارة N معزولة بعد كل RCCB + بارة PE مستقلة"),
        ("11", "إدارة المباني BMS / DDC", "تغذية 230VAC للمحولات: 1.5 mm² · تغذية 24VAC: 1.5 mm²", "0.75–1.0 mm² (ريليهات K1–K4)", "AI/AO (0–10V/NTC)/BACnet: 0.5–0.75 شيلد", "PE = 2.5 mm² · ترقيم مطابق 100% لـ Point Schedule"),
        ("12", "واجهة إنذار الحريق (FACP Int.)", "تغذية 230VAC + شاحن: 1.5 mm² (كابل مقاوم للحريق FR)", "0.75–1.0 mm² (مصفوفة 24VDC)", "دخل FACP + بطاريات 24V: 1.5 mm² FR", "PE = 2.5 mm² · لون أحمر RAL 3000 + مقاومات EOL"),
        ("13", "طلمبات مكافحة الحريق", "جوكي: 2.5–4 mm² · رئيسية: 6–50 mm² (كابل FR/مقاوم للحرارة)", "1.0–1.5 mm² (Latch دائم!)", "مفاتيح ضغط 8/7/6 bar: 1.0–1.5 mm²", "PE = 6–25 mm² · خط تغذية مستقل قبل القاطع العمومي"),
        ("14", "تحسين معامل القدرة PFC", "بارات/كابلات × 1.43: 6 mm² (10 kVAR) · 10 (15) · 16–25 (25 kVAR)", "1.0 mm² (منظم PF → KMC)", "CT (S1–S2): 2.5 mm² إلزامي + ثيرموستات 1.0", "PE = 10–25 mm² · تأريض أجسام جميع المكثفات"),
    ]
    pw_html = "".join(
        f"<tr><td class='c-num' dir='ltr'>{n}</td>"
        f"<td><strong>{esc(name)}</strong></td>"
        f"<td>{esc(pwr)}</td>"
        f"<td>{esc(ctrl)}</td>"
        f"<td>{esc(sig)}</td>"
        f"<td>{esc(pe)}</td></tr>"
        for n, name, pwr, ctrl, sig, pe in panel_wires
    )
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — خريطة مقاسات الأسلاك (كم مللي؟) لكل لوحة من الـ 14", page_num)}
  <div class="content">
    <div class="sec-kicker">PER-PANEL WIRE SCHEDULE · كل لوحة تاخد سلك كام مللي</div>
    <h2 class="sec-title">جدول التسليك العملي الجاهز لجميع اللوحات الـ 14 (قوى · كنترول · إشارات · أرضي)</h2>

    <div class="cad-svg-box" style="margin-bottom:6px">
      {zones_svg}
    </div>

    <table class="data-table mini-table">
      <thead>
        <tr>
          <th style="width:4%">#</th>
          <th style="width:19%">اللوحة</th>
          <th style="width:24%">سلك القوى (mm² + النوع)</th>
          <th style="width:16%">الكنترول (mm²)</th>
          <th style="width:17%">حساسات / قياس / CT</th>
          <th style="width:20%">التأريض PE وملاحظة حاسمة</th>
        </tr>
      </thead>
      <tbody>{pw_html}</tbody>
    </table>

    <div class="callout-navy" style="margin-top:6px; padding:7px 10px;">
      <div class="callout-title" style="font-size:8.3pt;">خلاصة سريعة تجهّز بيها مشتريات أي لوحة في دقيقة</div>
      <p style="font-size:7.5pt; line-height:1.42;">
        في أي لوحة تحكم عادية ستحتاج غالباً 3 لفّات ثابتة بالورشة: <strong><span dir="ltr">0.75 mm²</span></strong> (إشارات 24V/PLC/BMS) · <strong><span dir="ltr">1.0–1.5 mm²</span></strong> (كنترول 220V أحمر وأزرق) · <strong><span dir="ltr">2.5 mm²</span></strong> (محولات التيار CT والبرايز والقدرات الصغيرة) — ثم تضيف مقاس القوى المناسب (<span dir="ltr">4–50 mm²</span>) أو السيليكون الحراري للغلايات أو البارات النحاسية للوحات الأعلى من <span dir="ltr">250A</span>.
      </p>
    </div>
  </div>
  {page_footer("القسم 2 — خريطة مقاسات الأسلاك (كم مللي؟) لكل لوحة من اللوحات الـ 14", page_num)}
</section>
"""


def build_workshop_tools_page(page_num: int = 13) -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 2 — تجهيز الورشة: العُدد والأدوات والسلامة", page_num)}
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
  {page_footer("القسم 2 — تجهيز الورشة والعُدد وأجهزة القياس والسلامة", page_num)}
</section>
"""


def build_product_pages(product: dict, page_a: int) -> str:
    page_b = page_a + 1
    page_c = page_a + 2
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

    ab = ASBUILT_BY_ID[product["id"]]
    term_rows = "".join(
        f"<tr><td class='term-id' dir='ltr'>{esc(t)}</td>"
        f"<td class='wire-id' dir='ltr'>{esc(w)}</td>"
        f"<td>{esc(frm)}</td>"
        f"<td><strong>{esc(to)}</strong></td></tr>"
        for t, w, frm, to in ab["terminals"]
    )
    trace_rows = "".join(
        f"<div class='trace-row'><span class='trace-lbl'>{esc(lbl)}:</span> "
        f"<span class='trace-val'>{esc(val)}</span></div>"
        for lbl, val in ab["trace_steps"]
    )

    html_c = f"""
<section class="page cad-page">
  <div class="accent-bar-rtl"></div>
  {page_header(f"المنتج {product['num']} — الرسم الهندسي التنفيذي (As-Built · {ab['dwg_no']})", page_c)}
  <div class="content">
    <div class="cad-frame">
      <div class="cad-svg-box">
        {ab['schematic_svg']}
      </div>

      <div class="asbuilt-mid">
        <div class="term-panel">
          <div class="mini-head">جدول أطراف التوصيل (Terminal Strip Schedule — منين لـ فين)</div>
          <table class="data-table term-table">
            <thead>
              <tr>
                <th style="width:16%">الطرف</th>
                <th style="width:17%">السلك</th>
                <th style="width:32%">قادم من (داخل اللوحة)</th>
                <th style="width:35%">ذاهب إلى (الميدان / الباب)</th>
              </tr>
            </thead>
            <tbody>{term_rows}</tbody>
          </table>
        </div>
        <div class="ga-panel">
          <div class="mini-head">تخطيط اللوحة والباب (Panel GA Layout)</div>
          {ab['ga_svg']}
        </div>
      </div>

      <div class="trace-strip">
        <div class="trace-head">مسار التتبع السريع (Signal &amp; Power Trace — منين بيودي على فين)</div>
        {trace_rows}
      </div>

      <div class="cad-titleblock" dir="ltr">
        <div class="tb-cell tb-brand">
          <div class="tb-lbl">PANEL BUILDER</div>
          <div class="tb-val">SH Electrical &amp; Control Systems</div>
        </div>
        <div class="tb-cell tb-title">
          <div class="tb-lbl">DRAWING TITLE (AS-BUILT)</div>
          <div class="tb-val">{esc(ab['title_en'])}</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">DWG NO.</div>
          <div class="tb-val tb-orange">{esc(ab['dwg_no'])}</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">STANDARD</div>
          <div class="tb-val">IEC 60617</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">SUPPLY / POWER</div>
          <div class="tb-val">{esc(ab['supply_spec'])}</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">CONTROL / ENCLOSURE</div>
          <div class="tb-val">{esc(ab['ctrl_spec'])} · {esc(ab['enclosure_spec'])}</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">REV</div>
          <div class="tb-val">A</div>
        </div>
        <div class="tb-cell">
          <div class="tb-lbl">SHEET</div>
          <div class="tb-val">{page_c} / {TOTAL_PAGES}</div>
        </div>
      </div>
    </div>
  </div>
  {page_footer(f"مخطط As-Built التنفيذي ({ab['dwg_no']}): {product['title_ar']} — يوضع داخل جيب باب اللوحة", page_c)}
</section>
"""
    return html_a + html_b + html_c


def build_learning_roadmap_page(page_num: int = 50) -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 4 — خطة التعلّم العملية في 90 يوماً", page_num)}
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
  {page_footer("القسم 4 — خارطة طريق التعلّم العملية في 90 يوماً", page_num)}
</section>
"""


def build_business_pricing_page(page_num: int = 51) -> str:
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
  {page_header("القسم 4 — تأسيس المشروع: التسعير والماركات وجلب العملاء", page_num)}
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
  {page_footer("القسم 4 — تأسيس المشروع والتسعير واستراتيجية المبيعات B2B", page_num)}
</section>
"""


def build_fat_checklist_page(page_num: int = 52) -> str:
    return f"""
<section class="page">
  <div class="accent-bar-rtl"></div>
  {page_header("القسم 4 — قائمة فحص الجودة والتسليم النهائي (FAT Checklist)", page_num)}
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
  {page_footer("القسم 4 — قائمة فحص الجودة والتسليم النهائي (FAT Checklist)", page_num)}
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
          <div class="c-val" dir="ltr">https://shh-electrical.vercel.app/ar/</div>
        </div>
        <div class="c-card">
          <div class="c-label">الموقع الرسمي (English)</div>
          <div class="c-val" dir="ltr">https://shh-electrical.vercel.app/en/</div>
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
        product_sections += build_product_pages(prod, 16 + idx * 3)

    pages = (
        build_cover()
        + build_toc()
        + build_fundamentals_page()
        + build_glossary_page_1(4)
        + build_glossary_page_2(5)
        + build_sizing_standards_page(6)
        + build_iec_legend_page(7)
        + build_enclosure_sizing_page(8)
        + build_enclosure_matrix_page(9)
        + build_panel_hardware_part1_page(10)
        + build_panel_hardware_part2_page(11)
        + build_fasteners_bolts_page(12)
        + build_wire_sizing_rules_page(13)
        + build_wire_per_panel_page(14)
        + build_workshop_tools_page(15)
        + product_sections
        + build_learning_roadmap_page(58)
        + build_business_pricing_page(59)
        + build_fat_checklist_page(60)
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

/* CAD As-Built Sheet (Page C) */
.cad-page .p-header {{
  margin-bottom: 5px;
  padding-bottom: 4px;
}}
.cad-frame {{
  border: 1.5px solid var(--navy);
  border-radius: 4px;
  padding: 5px 6px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  background: var(--white);
}}
.cad-svg-box {{
  width: 100%;
  border-radius: 3px;
  overflow: hidden;
}}
.asbuilt-svg {{
  display: block;
  width: 100%;
  height: auto;
  background: var(--white);
}}
.asbuilt-mid {{
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 6px;
  margin-top: 5px;
  align-items: stretch;
}}
.term-panel, .ga-panel {{
  border: 1px solid var(--line);
  border-radius: 4px;
  background: #F8FAFC;
  padding: 4px 5px;
  display: flex;
  flex-direction: column;
}}
.mini-head {{
  font-size: 7.4pt;
  font-weight: 700;
  color: var(--white);
  background: var(--navy);
  padding: 2.5px 6px;
  border-radius: 2.5px;
  margin-bottom: 4px;
}}
.term-table {{
  margin-bottom: 0;
  font-size: 6.9pt;
}}
.term-table th {{
  padding: 2.5px 4px;
  font-size: 6.8pt;
  background: #1E3A5F;
  border-color: #1E3A5F;
}}
.term-table td {{
  padding: 2.3px 4px;
  font-size: 6.8pt;
  line-height: 1.28;
}}
.term-id {{
  font-family: 'SHLatin', monospace;
  font-weight: 700;
  color: var(--orange);
  white-space: nowrap;
}}
.wire-id {{
  font-family: 'SHLatin', monospace;
  font-weight: 700;
  color: var(--navy);
  white-space: nowrap;
}}
.ga-svg {{
  display: block;
  width: 100%;
  height: auto;
  margin: auto 0;
}}
.trace-strip {{
  margin-top: 5px;
  margin-bottom: 5px;
  background: #FFFBF7;
  border: 1px solid #FDBA74;
  border-right: 3.5px solid var(--orange);
  border-radius: 3.5px;
  padding: 4px 7px;
}}
.trace-head {{
  font-size: 7.4pt;
  font-weight: 700;
  color: #9A3412;
  margin-bottom: 2px;
}}
.trace-row {{
  font-size: 6.95pt;
  line-height: 1.36;
  color: #1E293B;
  margin-bottom: 1.5px;
}}
.trace-lbl {{
  font-weight: 700;
  color: var(--navy);
}}
.cad-titleblock {{
  margin-top: auto;
  display: grid;
  grid-template-columns: 1.35fr 1.65fr 0.72fr 0.68fr;
  border: 1.2px solid var(--navy);
  background: var(--slate);
}}
.tb-cell {{
  border-left: 0.8px solid var(--line);
  border-top: 0.8px solid var(--line);
  padding: 2.5px 5px;
  text-align: left;
}}
.tb-cell:nth-child(-n+4) {{
  border-top: none;
}}
.tb-cell:nth-child(4n) {{
  border-left: none;
}}
.tb-lbl {{
  font-family: 'SHLatin', sans-serif;
  font-size: 5.5pt;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.3px;
}}
.tb-val {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.7pt;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.22;
}}
.tb-orange {{
  color: var(--orange);
}}

/* Sizing, Hardware & Wire Gauge Sections (Pages 7-12) */
.mini-table th {{
  padding: 3px 4.5px;
  font-size: 6.9pt;
}}
.mini-table td {{
  padding: 2.6px 4.5px;
  font-size: 6.9pt;
  line-height: 1.32;
}}
.mono-cell {{
  font-family: 'SHLatin', 'SHArabic', sans-serif;
  font-size: 6.7pt;
}}
.rule-grid-4 {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
}}
.rule-box {{
  padding: 6.5px 9px;
}}
.rule-box h3 {{
  font-size: 8.6pt;
  margin-bottom: 3.5px;
}}
.rule-box ul {{
  font-size: 7.5pt;
  line-height: 1.42;
}}
.rule-box li {{
  margin-bottom: 2.5px;
}}
.ferrule-strip {{
  margin-top: 6px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 5px 7px;
}}
.ferrule-title {{
  font-size: 7.4pt;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 4px;
}}
.ferrule-grid {{
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  gap: 4px;
}}
.ferrule-chip {{
  border: 1px solid #94A3B8;
  border-radius: 3px;
  padding: 3px 2px;
  text-align: center;
  font-size: 6.3pt;
  line-height: 1.2;
}}
.ferrule-chip strong {{
  display: block;
  font-family: 'SHLatin', sans-serif;
  font-size: 6.5pt;
}}

/* Illustrated Glossary, Fasteners & Hardware Photo Strips */
.glossary-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 4px;
}}
.fastener-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin-top: 3px;
}}
.glossary-card {{
  display: flex;
  align-items: stretch;
  gap: 8px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-top: 2.5px solid var(--navy);
  border-radius: 5px;
  padding: 6px 7px;
}}
.glossary-img-wrap {{
  flex: 0 0 32mm;
  height: 28mm;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  overflow: hidden;
}}
.glossary-img-wrap img {{
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}}
.fastener-grid .glossary-img-wrap {{
  flex: 0 0 30mm;
  height: 25mm;
}}
.glossary-body {{
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}}
.glossary-code {{
  font-family: 'SHLatin', monospace;
  font-size: 6.7pt;
  font-weight: 700;
  color: var(--orange);
  line-height: 1.2;
}}
.glossary-name {{
  font-size: 8.6pt;
  font-weight: 700;
  color: var(--navy);
  margin: 1px 0 2px;
  line-height: 1.25;
}}
.glossary-desc {{
  margin: 0;
  font-size: 7pt;
  line-height: 1.38;
  color: #334155;
}}
.glossary-usage {{
  margin-top: auto;
  padding-top: 3px;
  font-size: 6.5pt;
  color: var(--navy);
  border-top: 0.6px dashed var(--line);
}}
.photo-strip-4 {{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: 4px;
}}
.photo-card {{
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 4px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}}
.photo-card img {{
  width: 100%;
  object-fit: contain;
  background: var(--white);
  padding: 2px;
  display: block;
}}
.photo-cap {{
  background: var(--slate);
  border-top: 0.6px solid var(--line);
  padding: 2px 3px;
  font-size: 6.2pt;
  font-weight: 700;
  color: var(--navy);
  text-align: center;
  line-height: 1.22;
}}
.micro-table th {{
  padding: 2.3px 4.5px;
  font-size: 6.7pt;
}}
.micro-table td {{
  padding: 2.1px 4.5px;
  font-size: 6.65pt;
  line-height: 1.26;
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
