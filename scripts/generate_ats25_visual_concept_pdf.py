#!/usr/bin/env python3
"""Generate a 2-page A4 RTL Visual Concept & Real Component Identification PDF.

Project: ATS 25 kVA (4-Pole ABB) + Dedicated UPS 10 kVA Output Feeder
Ref: SH-VIS-2026-ATS25
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
PUBLIC = ROOT / "public"
PARTS_DIR = Path(__file__).resolve().parent / "parts_photos"
RENDERS_DIR = ROOT / "quotations" / "renders"
OUT_DIR = ROOT / "quotations"
OUT_PDF = OUT_DIR / "SH-VISUAL-CONCEPT-ATS25-Panel.pdf"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

DOC_REF = "SH-VIS-2026-ATS25"
DOC_DATE = "26 / 12 / 2026"
SUPPLIER_AR = "SH للأنظمة الكهربائية والتحكم"
SUPPLIER_EN = "SH Electrical & Control Systems"
SUPPLIER_PHONE = "0115 580 4733"
SUPPLIER_WEB_DISPLAY = "shh-electrical.vercel.app/ar/"


def uri(path: Path) -> str:
    return path.resolve().as_uri()


def logo_mark_svg(size: int = 40) -> str:
    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}" role="img" aria-label="SH">
      <rect x="0" y="0" width="64" height="64" rx="5" fill="#0F233C"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="3" fill="none" stroke="#F26522" stroke-width="2"/>
      <text x="32" y="40" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="25" font-weight="700" fill="#F26522" letter-spacing="-0.5">SH</text>
      <path d="M11 54 H53" stroke="#F26522" stroke-width="2.75" stroke-linecap="square"/>
      <circle cx="53" cy="54" r="3.4" fill="#F26522"/>
    </svg>
    """


def build_html() -> str:
    f_ar_reg = uri(FONTS / "NotoSansArabic-Regular.ttf")
    f_ar_bold = uri(FONTS / "NotoSansArabic-Bold.ttf")
    f_lat_reg = uri(FONTS / "NotoSans-Regular.ttf")
    f_lat_bold = uri(FONTS / "NotoSans-Bold.ttf")
    abb_logo = uri(PUBLIC / "brands" / "abb.svg")
    elsewedy_logo = uri(PUBLIC / "brands" / "elsewedy.svg")
    logo_lg = logo_mark_svg(40)
    logo_sm = logo_mark_svg(26)

    open_render = uri(RENDERS_DIR / "ATS25-Open-Panel-Concept.jpg")
    closed_render = uri(RENDERS_DIR / "ATS25-Front-Door-Closed.jpg")

    component_cards = [
        ("mcb.jpg", "قواطع الحماية MCB", "ABB S204-C50 • S204-C32 • S201-C6", "دخول الرئيسي والمولد (4P)، مخرج الـ UPS (32A 4P)، وحماية الكونترول (8× 6A)."),
        ("contactor.jpg", "كونتاكتورات الباور والإنترلوك", "ABB AF40-40-00-13 + VM96-4 + CA4-22M", "كونتاكتوران 4 أقطاب (70A AC-1) بملف إلكتروني 100–250V مع إنترلوك ميكانيكي وكهربي."),
        ("interposing_relay.jpg", "ريلاي العزل والقاعدة", "ABB CR-P + DIN Socket", "عزل إشارة أمر تشغيل المولد الأوتوماتيك <span class=\"ltr\">(Remote Start)</span>."),
        ("lamps_buttons.jpg", "تجهيزات الباب الأمامي", "LED 22mm • Selector • E-Stop (2×NC)", "6 لمبات بيان، مفتاح <span class=\"ltr\">Auto/0/Man</span>، وزر طوارئ بنقطتين&nbsp;<span class=\"ltr\">NC</span>."),
        ("din_duct.jpg", "الأوميجا والداكت المثقب", "DIN Rail 35mm • PVC Duct 40×60mm", "تنظيم مسارات أسلاك الباور والكنترول وحمل جميع القواطع والكونتاكتورات."),
        ("terminals_glands.jpg", "الروزتات وغدد الكابلات", "TB 16/10/2.5 mm² • PG29/PG21/PG13.5", "نقاط ربط مرقمة للداخل والخارج مع غدد سفلية لعزل ومنع دخول الأتربة."),
        ("wires_flex.jpg", "أسلاك السويدي المرنة", "16 / 10 / 6 / 2.5 / 1.5 mm² Flex", "شعر مرن نحاس صافي بألوان الفازات القياسية (أحمر/أصفر/أزرق/أسود/أخضر وأصفر)."),
        ("ferrules_markers.jpg", "ترامل الشعر وأرقام السلوك", "Bootlace Ferrules • Markers W01–W16", "كبس كل طرف سلك لمنع الترخيم والسخونة وترقيم الطرفين لسهولة الصيانة."),
        ("comb_neutral_pe.jpg", "بارات النحاس والتأريض", "PE Copper Bar • Dist. Block 4P 125A", "توزيع خرج الكونتاكتورات وتجميع تأريض الكابلات وجسم اللوحة والباب."),
    ]

    cards_html = "\n".join(
        f"""
        <div class="part-card">
          <div class="part-img-wrap">
            <img src="{uri(PARTS_DIR / fname)}" alt="{title}">
          </div>
          <div class="part-body">
            <div class="part-title">{title}</div>
            <div class="part-code ltr">{code}</div>
            <div class="part-desc">{desc}</div>
          </div>
        </div>
        """
        for fname, title, code, desc in component_cards
    )

    legend_items = [
        ("01", "صف DIN 1 (يسار)", "قواطع الدخول Q1, Q2", "ABB S204-C50 (4P)"),
        ("02", "صف DIN 1 (وسط)", "قواطع الكونترول والقياس F1–F8", "ABB S201-C6 (1P)"),
        ("03", "صف DIN 1 (يمين)", "ريلاي عزل تشغيل المولد R1", "ABB CR-P • DIN Socket"),
        ("04", "صف DIN 2 (يسار)", "كونتاكتورات التحويل KM1, KM2", "AF40-40 + VM96-4 + CA4"),
        ("05", "صف DIN 2 (يمين)", "شاحن بطارية المولد", "SmartGen BAC06A (12V/5A)"),
        ("06", "صف DIN 3 (يسار)", "بلوك توزيع نحاس 4 بارات", "4P 125A • Clear IP20 Cover"),
        ("07", "صف DIN 3 (وسط — برتقالي)", "قاطع مخرج الـ UPS المباشر", "Q_UPS: ABB S204-C32 (4P)"),
        ("08", "صف DIN 3 (يمين)", "قاطع باقي الأحمال العادية", "Q3: ABB S204-C50 (4P)"),
        ("09", "صف DIN 4 + القاعدة", "الروزتات + الإيرث + الغدد", "TB-M/G/UPS/LOAD/CTRL"),
        ("10", "واجهة الباب (أعلى)", "شاشة التحويل الأوتوماتيكي", "SmartGen HAT560N (130×111)"),
        ("11", "واجهة الباب (وسط)", "6 لمبات بيان + سلكتور + طوارئ", "LED 22mm • Auto/0/Man"),
        ("12", "ضهر الباب (الداخل)", "ضفيرة حلزونية + إيرث + جيب", "سماح مفصلة + As-Built"),
    ]

    legend_html = "\n".join(
        f"""
        <div class="leg-item{' accent' if num in ('04', '07', '10') else ''}">
          <span class="leg-num">{num}</span>
          <div class="leg-txt">
            <div class="leg-loc">{loc}</div>
            <div class="leg-name">{name}</div>
            <div class="leg-code ltr">{code}</div>
          </div>
        </div>
        """
        for num, loc, name, code in legend_items
    )

    def footer_bar(page_num: int) -> str:
        return f"""
        <div class="footer">
          <div class="footer-brands">
            <span>المكونات:</span>
            <img src="{abb_logo}" alt="ABB" style="height:11px;">
            <img src="{elsewedy_logo}" alt="Elsewedy Electric" style="height:15px;">
          </div>
          <div class="footer-contact">
            <span>{SUPPLIER_AR}</span>
            <span style="color:#CBD5E1;">|</span>
            <span class="ltr">{SUPPLIER_PHONE}</span>
            <span style="color:#CBD5E1;">|</span>
            <span class="ltr">{SUPPLIER_WEB_DISPLAY}</span>
          </div>
          <div class="footer-page">{page_num} / 2</div>
        </div>
        """

    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>{DOC_REF} — الشكل التصوري النهائي للوحة</title>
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
  --orange-soft: #FFF7F2;
  --orange-border: #FDBA74;
  --slate: #F4F6F9;
  --white: #FFFFFF;
  --muted: #5A6B7D;
  --line: #D8DEE6;
  --text: #0F233C;
}}

@page {{
  size: A4;
  margin: 0;
}}

* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}}

html, body {{
  font-family: 'SHArabic', 'SHLatin', sans-serif;
  color: var(--text);
  background: var(--white);
  direction: rtl;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}}

.ltr {{
  direction: ltr;
  unicode-bidi: isolate;
  font-family: 'SHLatin', 'SHArabic', sans-serif;
}}

.page {{
  position: relative;
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  page-break-after: always;
  background: var(--white);
}}

.page:last-child {{
  page-break-after: auto;
}}

/* HEADER */
.hero-header {{
  background: var(--navy);
  color: var(--white);
  border-bottom: 3.5px solid var(--orange);
  padding: 13px 28px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}}

.brand-wrap {{
  display: flex;
  align-items: center;
  gap: 10px;
}}

.brand-text .ar-name {{
  font-size: 12.8pt;
  font-weight: 700;
  line-height: 1.25;
}}

.brand-text .en-name {{
  font-family: 'SHLatin', sans-serif;
  font-size: 7.3pt;
  color: #CBD5E1;
  direction: ltr;
  text-align: right;
}}

.brand-text .tagline {{
  font-size: 6.9pt;
  color: #FDBA74;
  margin-top: 1px;
}}

.doc-meta {{
  text-align: left;
  border-right: 1px solid rgba(255,255,255,0.22);
  padding-right: 14px;
  min-width: 235px;
}}

.doc-meta .dm-title {{
  font-size: 11.4pt;
  font-weight: 700;
  line-height: 1.2;
}}

.doc-meta .dm-sub {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.3pt;
  letter-spacing: 0.6px;
  color: var(--orange);
  font-weight: 700;
  margin-top: 2px;
  direction: ltr;
}}

.doc-meta .dm-info {{
  font-size: 7pt;
  color: #E2E8F0;
  margin-top: 4px;
  line-height: 1.45;
}}

/* COMPACT HEADER */
.compact-header {{
  background: var(--navy);
  color: var(--white);
  border-bottom: 3px solid var(--orange);
  padding: 9px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.compact-header .ch-brand {{
  display: flex;
  align-items: center;
  gap: 9px;
}}

.compact-header .ch-title {{
  font-size: 9.6pt;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
}}

.compact-header .ch-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.4pt;
  color: #CBD5E1;
  display: block;
  direction: ltr;
  text-align: right;
  white-space: nowrap;
}}

.compact-header .ch-meta {{
  font-size: 6.8pt;
  color: #E2E8F0;
  display: flex;
  align-items: center;
  gap: 9px;
  white-space: nowrap;
}}

.compact-header .ch-badge {{
  background: rgba(242,101,34,0.2);
  border: 1px solid var(--orange);
  color: #FDBA74;
  padding: 2px 7px;
  border-radius: 3px;
  font-size: 6.7pt;
  font-weight: 700;
  white-space: nowrap;
}}

.content {{
  padding: 12px 28px 0;
}}

.section-head {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1.5px solid var(--navy);
  padding-bottom: 3px;
  margin-bottom: 8px;
}}

.section-head h2 {{
  font-size: 9.5pt;
  font-weight: 700;
  color: var(--navy);
  display: flex;
  align-items: center;
  gap: 6px;
}}

.section-head h2::before {{
  content: "";
  display: inline-block;
  width: 4px;
  height: 12px;
  background: var(--orange);
  border-radius: 1px;
}}

.section-head .sec-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.4pt;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.4px;
  direction: ltr;
}}

/* HERO VISUAL SHOWCASE (PAGE 1) */
.renders-grid {{
  display: grid;
  grid-template-columns: 1.38fr 0.78fr;
  gap: 10px;
  margin-bottom: 12px;
}}

.render-card {{
  border: 1.2px solid var(--line);
  border-radius: 5px;
  overflow: hidden;
  background: var(--white);
  display: flex;
  flex-direction: column;
}}

.render-card.primary {{
  border-color: var(--navy);
}}

.render-img-box {{
  background: #E9EEF3;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  height: 92mm;
}}

.render-img-box img {{
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}}

.render-cap {{
  background: var(--navy);
  color: var(--white);
  padding: 5.5px 10px;
  font-size: 7.1pt;
  line-height: 1.38;
  border-top: 2.5px solid var(--orange);
}}

.render-cap strong {{
  color: #FDBA74;
}}

/* 12-POINT COMPONENT KEY GRID */
.legend-grid {{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 7px;
  margin-bottom: 11px;
}}

.leg-item {{
  display: flex;
  align-items: flex-start;
  gap: 7px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 6.5px 8px;
}}

.leg-item.accent {{
  background: var(--orange-soft);
  border-color: var(--orange-border);
}}

.leg-num {{
  background: var(--navy);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.9pt;
  font-weight: 700;
  padding: 2px 5px;
  border-radius: 3px;
  flex-shrink: 0;
  margin-top: 1px;
}}

.leg-item.accent .leg-num {{
  background: var(--orange);
}}

.leg-txt {{
  min-width: 0;
}}

.leg-loc {{
  font-size: 6.4pt;
  color: var(--muted);
  font-weight: 700;
  margin-bottom: 1px;
}}

.leg-name {{
  font-size: 7.2pt;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.28;
}}

.leg-code {{
  font-size: 6.3pt;
  color: #334155;
  margin-top: 1px;
}}

.spec-strip {{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 7px;
  margin-bottom: 9px;
}}

.sp-box {{
  border: 1px solid var(--line);
  border-top: 2px solid var(--navy);
  border-radius: 3px;
  padding: 5px 8px;
  text-align: center;
  background: var(--white);
}}

.sp-box .sp-k {{
  font-size: 6.3pt;
  color: var(--muted);
}}

.sp-box .sp-v {{
  font-size: 7.5pt;
  font-weight: 700;
  color: var(--navy);
  margin-top: 1px;
}}

.note-strip {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3.5px solid var(--orange);
  border-radius: 3px;
  padding: 6.5px 10px;
  font-size: 7pt;
  color: #334155;
  line-height: 1.48;
}}

.note-strip strong {{
  color: var(--navy);
}}

/* PAGE 2: 3x3 REAL COMPONENT PHOTO GRID */
.parts-grid {{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
  margin-bottom: 11px;
}}

.part-card {{
  border: 1px solid var(--line);
  border-radius: 5px;
  overflow: hidden;
  background: var(--white);
  display: flex;
  flex-direction: column;
}}

.part-img-wrap {{
  height: 46mm;
  background: var(--white);
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
}}

.part-img-wrap img {{
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}}

.part-body {{
  padding: 6.5px 8px 7px;
  background: var(--slate);
  flex: 1;
}}

.part-title {{
  font-size: 7.9pt;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.25;
  margin-bottom: 2px;
}}

.part-code {{
  font-size: 6.1pt;
  font-weight: 700;
  color: #C2410C;
  background: var(--orange-soft);
  border: 0.6px solid var(--orange-border);
  border-radius: 2px;
  padding: 1px 4px;
  display: inline-block;
  margin-bottom: 3px;
}}

.part-desc {{
  font-size: 6.65pt;
  color: #334155;
  line-height: 1.38;
}}

/* PACKAGE SUMMARY BOX */
.pkg-box {{
  border: 1.2px solid var(--navy);
  border-radius: 5px;
  overflow: hidden;
  margin-top: 4px;
}}

.pkg-head {{
  background: var(--navy);
  color: var(--white);
  padding: 6px 12px;
  font-size: 8pt;
  font-weight: 700;
  border-bottom: 2px solid var(--orange);
}}

.pkg-grid {{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: var(--slate);
}}

.pkg-item {{
  padding: 7.5px 10px;
  font-size: 6.95pt;
  line-height: 1.45;
  color: #334155;
}}

.pkg-item + .pkg-item {{
  border-right: 1px solid var(--line);
}}

.pkg-item strong {{
  display: block;
  color: var(--navy);
  font-size: 7.4pt;
  margin-bottom: 2px;
}}

.pkg-item .file-tag {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.1pt;
  color: #C2410C;
  font-weight: 700;
  direction: ltr;
  display: inline-block;
  margin-top: 2px;
}}

/* FOOTER */
.footer {{
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  border-top: 1.5px solid var(--line);
  background: var(--slate);
  padding: 7px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 6.7pt;
  color: var(--muted);
}}

.footer-brands {{
  display: flex;
  align-items: center;
  gap: 8px;
}}

.footer-contact {{
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--navy);
  font-weight: 700;
}}

.footer-page {{
  background: var(--navy);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.7pt;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 3px;
  direction: ltr;
}}
</style>
</head>
<body>

<!-- ==================== PAGE 1: VISUAL CONCEPT ==================== -->
<div class="page">
  <div class="hero-header">
    <div class="brand-wrap">
      {logo_lg}
      <div class="brand-text">
        <div class="ar-name">{SUPPLIER_AR}</div>
        <div class="en-name">{SUPPLIER_EN}</div>
        <div class="tagline">اللوحات الكهربائية • التحكم • ATS • BMS • الفاير</div>
      </div>
    </div>
    <div class="doc-meta">
      <div class="dm-title">الشكل التصوري النهائي للوحة</div>
      <div class="dm-sub">FINAL PANEL VISUAL CONCEPT — ATS 25 kVA</div>
      <div class="dm-info">
        <div>المواصفة: <strong class="ltr">ATS 25 kVA (4P ABB) + UPS 10 kVA</strong></div>
        <div>المرجع: <strong class="ltr">{DOC_REF}</strong> &nbsp;|&nbsp; التاريخ: <strong class="ltr">{DOC_DATE}</strong></div>
      </div>
    </div>
  </div>

  <div class="content">
    <div class="section-head">
      <h2>التصور الواقعي للوحة بعد التقفيل (من الداخل والواجهة الأمامية)</h2>
      <span class="sec-en">PHOTOREALISTIC CONCEPT — 60×80×25 cm RAL 7035 IP54</span>
    </div>

    <div class="renders-grid">
      <div class="render-card primary">
        <div class="render-img-box">
          <img src="{open_render}" alt="منظور اللوحة مفتوحة من الداخل">
        </div>
        <div class="render-cap">
          <strong>منظور اللوحة مفتوحة:</strong> البلاتينة الداخلية 4 صفوف (قواطع ABB + كونتاكتورات AF40 بإنترلوك + شاحن + بلوك توزيع + قاطع UPS + روزتات وبارة إيرث) + تجهيزات ضهر الباب والضفيرة الحلزونية.
        </div>
      </div>
      <div class="render-card">
        <div class="render-img-box">
          <img src="{closed_render}" alt="الواجهة الأمامية للوحة مغلقة">
        </div>
        <div class="render-cap">
          <strong>الواجهة الأمامية:</strong> شاشة <span class="ltr">SmartGen HAT560N</span> + 6 لمبات بيان <span class="ltr">LED</span> + سلكتور + <span class="ltr">E-Stop</span> + لوحة اسم <span class="ltr">SH</span>.
        </div>
      </div>
    </div>

    <div class="spec-strip">
      <div class="sp-box">
        <div class="sp-k">مقاس الكابينة الصاج</div>
        <div class="sp-v ltr">60 × 80 × 25 cm</div>
      </div>
      <div class="sp-box">
        <div class="sp-k">الدهان ودرجة الحماية</div>
        <div class="sp-v ltr">RAL 7035 • IP54</div>
      </div>
      <div class="sp-box">
        <div class="sp-k">مكونات الباور</div>
        <div class="sp-v ltr">ABB 4-Pole (AF40 + S204)</div>
      </div>
      <div class="sp-box">
        <div class="sp-k">غدد الكابلات السفلية</div>
        <div class="sp-v ltr">3×PG29 + 1×PG21 + 2×PG13.5</div>
      </div>
    </div>

    <div class="section-head">
      <h2>خريطة تمييز كل مكون في الصورة (من فوق لتحت)</h2>
      <span class="sec-en">COMPONENT LOCATION MAP (01 – 12)</span>
    </div>

    <div class="legend-grid">
      {legend_html}
    </div>

    <div class="note-strip">
      <strong>تنبيه توضيحي:</strong> الصور المعروضة هي <strong>تصور هندسي واقعي (Concept Render)</strong> مبني بدقة على مقاس الكابينة <span class="ltr">60×80×25 cm</span> وتوزيع الـ 4 صفوف الموجود في مخطط <span class="ltr">DWG-03</span>؛ قد تختلف بعض التفاصيل الشكلية الدقيقة (مثل طباعة حروف حلقة زر الـ <span class="ltr">E-Stop</span> أو المسافات المليمترية بين القواطع) قليلاً عن المكونات الأصلية الفعلية عند التجميع. راجع <strong>صفحة 2</strong> لصور المكونات الحقيقية.
    </div>
  </div>

  {footer_bar(1)}
</div>

<!-- ==================== PAGE 2: REAL COMPONENT PHOTOS ==================== -->
<div class="page">
  <div class="compact-header">
    <div class="ch-brand">
      {logo_sm}
      <div>
        <div class="ch-title">دليل التعرف البصري على المكونات الحقيقية</div>
        <span class="ch-en">REAL COMPONENT PHOTO IDENTIFICATION GUIDE</span>
      </div>
    </div>
    <div class="ch-meta">
      <span>المرجع: <strong class="ltr">{DOC_REF}</strong></span>
      <span><strong class="ltr">ATS 25 kVA (ABB)</strong></span>
      <span class="ch-badge">صفحة 2 من 2</span>
    </div>
  </div>

  <div class="content">
    <div style="font-size:7.3pt; color:#5A6B7D; margin-bottom:8px;">
      صور مرجعية حقيقية لفئات المكونات الأساسية عشان تميّز شكل كل قطعة بسهولة وانت بتشتري من وسط البلد أو بترتبها على البلاتينة في الورشة.
    </div>

    <div class="parts-grid">
      {cards_html}
    </div>

    <div class="pkg-box">
      <div class="pkg-head">ملخص باكدج الملفات الجاهزة للمشروع (داخل مجلد <span class="ltr">quotations/</span>)</div>
      <div class="pkg-grid">
        <div class="pkg-item">
          <strong>1. عرض السعر الرسمي للعميل</strong>
          صفحتان A4 جاهزتان للإرسال لـ م/ إسماعيل الطويل (المواصفات + السعر 58,500 ج.م + الشروط + التوقيع).
          <span class="file-tag">SH-QT-2026-ATS25-InfraTech.pdf</span>
        </div>
        <div class="pkg-item">
          <strong>2. دليل التنفيذ والـ As-Built</strong>
          6 صفحات A4 (خريطة وسط البلد + قائمة مشتريات + 3 رسومات باور وكونترول وميكانيكا + خطوات وبرمجة).
          <span class="file-tag">SH-WORKSHOP-ATS25-AsBuilt-Guide.pdf</span>
        </div>
        <div class="pkg-item">
          <strong>3. الشكل التصوري + صور المكونات</strong>
          صفحتان A4 (هذا الملف) + الصورتان بدقة عالية في <span class="ltr">quotations/renders/</span> للعرض والتوثيق.
          <span class="file-tag">SH-VISUAL-CONCEPT-ATS25-Panel.pdf</span>
        </div>
      </div>
    </div>

    <div class="note-strip" style="margin-top:9px; text-align:center;">
      <strong>ملحوظة:</strong> صور المكونات أعلاه توضيحية للفئات الهندسية من أرشيف الورشة؛ عند الشراء التزم حرفياً بالأكواد الدقيقة المذكورة في قائمة المشتريات (صفحة 2 من دليل التنفيذ) — وبالأخص <span class="ltr">ABB AF40-40-00-13</span> و<span class="ltr">ABB VM96-4</span> و<span class="ltr">SmartGen HAT560N</span>.
    </div>
  </div>

  {footer_bar(2)}
</div>

</body>
</html>
"""


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    html_content = build_html()
    with tempfile.TemporaryDirectory(prefix="sh-vis-") as tmpdir:
        tmp_path = Path(tmpdir)
        html_file = tmp_path / "concept.html"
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

    size_kb = OUT_PDF.stat().st_size / 1024
    print(f"Generated: {OUT_PDF} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
