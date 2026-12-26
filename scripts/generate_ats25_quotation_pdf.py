#!/usr/bin/env python3
"""Generate a 2-page A4 RTL branded PDF quotation for SH Electrical & Control Systems.

Client: Infra Tech Technology — Eng. Ismail El-Tawil
Subject: ATS 25 kVA (4-Pole, ABB) with dedicated UPS 10 kVA output feeder
Ref: SH-QT-2026-ATS25
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
PUBLIC = ROOT / "public"
OUT_DIR = ROOT / "quotations"
OUT_PDF = OUT_DIR / "SH-QT-2026-ATS25-InfraTech.pdf"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# Quotation parameters (easy to update and regenerate)
QUOTE_REF = "SH-QT-2026-ATS25"
QUOTE_DATE = "24 / 12 / 2026"
QUOTE_VALIDITY = "7 أيام"
TOTAL_PRICE = 58_500
CHARGER_DISCOUNT = 2_500
TOTAL_WITHOUT_CHARGER = TOTAL_PRICE - CHARGER_DISCOUNT
PRICE_IN_WORDS = "فقط ثمانية وخمسون ألفاً وخمسمائة جنيهاً مصرياً لا غير"

CLIENT_COMPANY = "شركة إنفرا تك تكنولوجي (<span class=\"ltr\">Infra Tech Technology</span>)"
CLIENT_CONTACT = "م/ إسماعيل الطويل"
PROJECT_TITLE = "لوحة تحويل أوتوماتيكي <span class=\"ltr\">ATS 25 kVA</span> مع مخرج مخصص لـ <span class=\"ltr\">UPS 10 kVA</span>"

SUPPLIER_AR = "SH للأنظمة الكهربائية والتحكم"
SUPPLIER_EN = "SH Electrical & Control Systems"
SUPPLIER_TAGLINE = "اللوحات الكهربائية • التحكم • ATS • BMS • الفاير"
SUPPLIER_ADDRESS = "جسر السويس — القاهرة الكبرى"
SUPPLIER_PHONE = "0115 580 4733"
SUPPLIER_PHONE_INTL = "+20 115 580 4733"
SUPPLIER_EMAIL = "sayedhany975@gmail.com"
SUPPLIER_WEB = "https://shh-electrical.vercel.app/ar/"
SUPPLIER_WEB_DISPLAY = "shh-electrical.vercel.app/ar/"
FOUNDER_NAME = "م/ السيد هاني راشد"


def uri(path: Path) -> str:
    return path.resolve().as_uri()


def logo_mark_svg(size: int = 44) -> str:
    return f"""
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{size}" height="{size}" role="img" aria-label="SH">
      <rect x="0" y="0" width="64" height="64" rx="5" fill="#0F233C"/>
      <rect x="4.5" y="4.5" width="55" height="55" rx="3" fill="none" stroke="#F26522" stroke-width="2"/>
      <text x="32" y="40" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="25" font-weight="700" fill="#F26522" letter-spacing="-0.5">SH</text>
      <path d="M11 54 H53" stroke="#F26522" stroke-width="2.75" stroke-linecap="square"/>
      <circle cx="53" cy="54" r="3.4" fill="#F26522"/>
    </svg>
    """


def single_line_diagram_svg() -> str:
    """Crisp vector single-line power & control architecture diagram (LTR coordinates inside RTL page)."""
    return """
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 315" width="100%" style="display:block; direction:ltr;">
      <defs>
        <marker id="arrNavy" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#0F233C"/>
        </marker>
        <marker id="arrOrange" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#F26522"/>
        </marker>
        <marker id="arrMuted" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#5A6B7D"/>
        </marker>
      </defs>

      <!-- Subtle diagram background frame -->
      <rect x="1" y="1" width="738" height="313" rx="6" fill="#F8FAFC" stroke="#D8DEE6" stroke-width="1"/>
      <rect x="1" y="1" width="526" height="313" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.8"/>

      <!-- Zone labels -->
      <text x="264" y="18" text-anchor="middle" direction="rtl" font-family="SHArabic, SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#5A6B7D">دائرة الباور والتحويل (<tspan direction="ltr">Power Circuit — 4-Pole ATS</tspan>)</text>
      <text x="633" y="18" text-anchor="middle" direction="rtl" font-family="SHArabic, SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#5A6B7D">التحكم والحماية والشحن</text>

      <!-- MAINS SOURCE (Left) -->
      <rect x="38" y="30" width="154" height="34" rx="4" fill="#0F233C"/>
      <text x="115" y="45" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">MAINS (Grid Supply)</text>
      <text x="115" y="57" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8" fill="#CBD5E1">3Ph + N • 380/400V • 50Hz</text>

      <!-- GEN SOURCE (Right of Power Zone) -->
      <rect x="336" y="30" width="154" height="34" rx="4" fill="#0F233C"/>
      <text x="413" y="45" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">GENERATOR 25 kVA</text>
      <text x="413" y="57" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8" fill="#CBD5E1">3Ph + N • 380/400V • 50Hz</text>

      <!-- Lines from sources to Q1 / Q2 -->
      <line x1="115" y1="64" x2="115" y2="80" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>
      <line x1="413" y1="64" x2="413" y2="80" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>
      <text x="108" y="74" text-anchor="end" font-family="SHLatin, sans-serif" font-size="7" fill="#5A6B7D">TB-M</text>
      <text x="420" y="74" text-anchor="start" font-family="SHLatin, sans-serif" font-size="7" fill="#5A6B7D">TB-G</text>

      <!-- Q1 MCB -->
      <rect x="46" y="82" width="138" height="32" rx="4" fill="#F4F6F9" stroke="#0F233C" stroke-width="1.3"/>
      <text x="115" y="96" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#0F233C">Q1: ABB S204-C50</text>
      <text x="115" y="108" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" fill="#5A6B7D">MCB 4P • 50A / 6kA</text>

      <!-- Q2 MCB -->
      <rect x="344" y="82" width="138" height="32" rx="4" fill="#F4F6F9" stroke="#0F233C" stroke-width="1.3"/>
      <text x="413" y="96" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#0F233C">Q2: ABB S204-C50</text>
      <text x="413" y="108" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" fill="#5A6B7D">MCB 4P • 50A / 6kA</text>

      <!-- Lines from Q1/Q2 to KM1/KM2 -->
      <line x1="115" y1="114" x2="115" y2="132" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>
      <line x1="413" y1="114" x2="413" y2="132" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>

      <!-- KM1 Contactor -->
      <rect x="42" y="134" width="146" height="40" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.6"/>
      <rect x="42" y="134" width="146" height="5" rx="2" fill="#0F233C"/>
      <text x="115" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#0F233C">KM1: ABB AF40-40</text>
      <text x="115" y="165" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" fill="#5A6B7D">4P • 70A AC-1 • 100–250V Coil</text>

      <!-- KM2 Contactor -->
      <rect x="340" y="134" width="146" height="40" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.6"/>
      <rect x="340" y="134" width="146" height="5" rx="2" fill="#0F233C"/>
      <text x="413" y="152" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#0F233C">KM2: ABB AF40-40</text>
      <text x="413" y="165" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" fill="#5A6B7D">4P • 70A AC-1 • 100–250V Coil</text>

      <!-- Mechanical & Electrical Interlock dashed badge between KM1 and KM2 -->
      <line x1="188" y1="154" x2="205" y2="154" stroke="#F26522" stroke-width="1.6" stroke-dasharray="3,2"/>
      <line x1="323" y1="154" x2="340" y2="154" stroke="#F26522" stroke-width="1.6" stroke-dasharray="3,2"/>
      <rect x="205" y="136" width="118" height="36" rx="4" fill="#FFF7F2" stroke="#F26522" stroke-width="1.3" stroke-dasharray="4,2"/>
      <text x="264" y="151" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.6" font-weight="700" fill="#C2410C">Mech. + Elec. Interlock</text>
      <text x="264" y="163" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" fill="#9A3412">ABB VM96-4 + CA4-22M</text>

      <!-- Common ATS Output Bus (16mm2) -->
      <path d="M 115 174 L 115 190 L 413 190 L 413 174" fill="none" stroke="#0F233C" stroke-width="2.2"/>
      <rect x="208" y="182" width="112" height="15" rx="3" fill="#0F233C"/>
      <text x="264" y="192.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" font-weight="700" fill="#FFFFFF">Common Bus • 4×16 mm²</text>
      <line x1="264" y1="197" x2="264" y2="208" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>

      <!-- Distribution Block -->
      <rect x="164" y="210" width="200" height="26" rx="4" fill="#EDF2F7" stroke="#0F233C" stroke-width="1.4"/>
      <text x="264" y="226.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9" font-weight="700" fill="#0F233C">Distribution Block 4P • 125A (IP20)</text>

      <!-- Two Output Branches -->
      <path d="M 210 236 L 210 245 L 122 245 L 122 252" fill="none" stroke="#F26522" stroke-width="2" marker-end="url(#arrOrange)"/>
      <path d="M 318 236 L 318 245 L 406 245 L 406 252" fill="none" stroke="#0F233C" stroke-width="2" marker-end="url(#arrNavy)"/>
      <text x="155" y="242.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#C2410C">10 mm²</text>
      <text x="372" y="242.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" font-weight="700" fill="#0F233C">16 mm²</text>

      <!-- Branch A: Dedicated UPS Feeder -->
      <rect x="30" y="254" width="184" height="50" rx="5" fill="#FFF7F2" stroke="#F26522" stroke-width="1.7"/>
      <rect x="30" y="254" width="184" height="14" rx="4" fill="#F26522"/>
      <text x="122" y="264" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.5" font-weight="700" fill="#FFFFFF">DEDICATED UPS FEEDER (TB-UPS)</text>
      <text x="122" y="281" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9" font-weight="700" fill="#0F233C">Q_UPS: ABB S204-C32 (4P / 32A)</text>
      <text x="122" y="295" text-anchor="middle" direction="rtl" font-family="SHArabic, SHLatin, sans-serif" font-size="8.6" font-weight="700" fill="#C2410C">تغذية مباشرة إلى <tspan direction="ltr">UPS 10 kVA</tspan></text>

      <!-- Branch B: Normal Loads Feeder -->
      <rect x="314" y="254" width="184" height="50" rx="5" fill="#F4F6F9" stroke="#0F233C" stroke-width="1.4"/>
      <rect x="314" y="254" width="184" height="14" rx="4" fill="#0F233C"/>
      <text x="406" y="264" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.5" font-weight="700" fill="#FFFFFF">GENERAL LOADS FEEDER (TB-LOAD)</text>
      <text x="406" y="281" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9" font-weight="700" fill="#0F233C">Q3: ABB S204-C50 (4P / 50A)</text>
      <text x="406" y="295" text-anchor="middle" font-family="SHArabic, SHLatin, sans-serif" font-size="8.6" font-weight="700" fill="#0F233C">باقي الأحمال العادية</text>

      <!-- CONTROL ZONE (Right Panel) -->
      <!-- Sensing arrows from sources -->
      <path d="M 192 47 L 548 47" fill="none" stroke="#5A6B7D" stroke-width="1" stroke-dasharray="3,2"/>
      <circle cx="192" cy="47" r="2.2" fill="#5A6B7D"/>
      <rect x="548" y="34" width="170" height="26" rx="4" fill="#FFFFFF" stroke="#5A6B7D" stroke-width="1"/>
      <text x="633" y="46" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.8" font-weight="700" fill="#0F233C">ABB S201-C6 (×8)</text>
      <text x="633" y="55.5" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">Voltage Sensing &amp; Control Protection</text>
      <path d="M 490 47 L 548 47" fill="none" stroke="#5A6B7D" stroke-width="1" stroke-dasharray="3,2"/>
      <circle cx="490" cy="47" r="2.2" fill="#5A6B7D"/>

      <!-- Arrow sensing to Controller -->
      <line x1="633" y1="60" x2="633" y2="80" stroke="#5A6B7D" stroke-width="1.3" marker-end="url(#arrMuted)"/>

      <!-- SmartGen Controller Box -->
      <rect x="548" y="82" width="170" height="86" rx="5" fill="#0F233C"/>
      <rect x="548" y="82" width="170" height="6" rx="2" fill="#F26522"/>
      <text x="633" y="102" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">SmartGen HAT560N</text>
      <text x="633" y="114" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.6" fill="#FDBA74">Digital ATS Controller</text>
      <line x1="564" y1="122" x2="702" y2="122" stroke="#334155" stroke-width="0.9"/>
      <text x="633" y="135" text-anchor="middle" font-family="SHArabic, SHLatin, sans-serif" font-size="7.6" fill="#E2E8F0">مراقبة الجهد • التردد • تتابع الفازات</text>
      <text x="633" y="147" text-anchor="middle" font-family="SHArabic, SHLatin, sans-serif" font-size="7.6" fill="#E2E8F0">أزمنة التسخين والتبريد والتحويل (3–5 ث)</text>
      <text x="633" y="159" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7" fill="#94A3B8">Auto / 0 / Manual + LEDs + E-Stop</text>

      <!-- Command dashed line from Controller to KM2/KM1 -->
      <path d="M 548 144 L 516 144 L 516 154 L 488 154" fill="none" stroke="#F26522" stroke-width="1.2" stroke-dasharray="3,2" marker-end="url(#arrOrange)"/>
      <text x="530" y="139" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.4" font-weight="700" fill="#C2410C">CMD</text>

      <!-- Arrow Controller to Relay -->
      <line x1="633" y1="168" x2="633" y2="188" stroke="#5A6B7D" stroke-width="1.3" marker-end="url(#arrMuted)"/>

      <!-- Remote Start Relay -->
      <rect x="548" y="190" width="170" height="44" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.2"/>
      <text x="633" y="206" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#0F233C">ABB CR-P Isolation Relay</text>
      <text x="633" y="218" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" fill="#C2410C">Remote Start • Dry Contact</text>
      <text x="633" y="229" text-anchor="middle" font-family="SHArabic, SHLatin, sans-serif" font-size="7.2" fill="#5A6B7D">إشارة تشغيل/إيقاف المولد أوتوماتيك</text>

      <!-- Battery Charger -->
      <rect x="548" y="246" width="170" height="44" rx="4" fill="#FFFFFF" stroke="#0F233C" stroke-width="1.2"/>
      <text x="633" y="262" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="8.4" font-weight="700" fill="#0F233C">SmartGen BAC06A Charger</text>
      <text x="633" y="274" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="7.4" fill="#5A6B7D">12V DC / 5A • Float Charge</text>
      <text x="633" y="285" text-anchor="middle" font-family="SHArabic, SHLatin, sans-serif" font-size="7.2" fill="#5A6B7D">شاحن بطارية المولد (اختياري بالخصم)</text>

      <!-- Small caption at bottom right -->
      <text x="633" y="304" text-anchor="middle" font-family="SHLatin, sans-serif" font-size="6.8" fill="#5A6B7D">PE Bar + Door Earth Bonding (6 mm²)</text>
    </svg>
    """


def build_html() -> str:
    f_ar_reg = uri(FONTS / "NotoSansArabic-Regular.ttf")
    f_ar_bold = uri(FONTS / "NotoSansArabic-Bold.ttf")
    f_lat_reg = uri(FONTS / "NotoSans-Regular.ttf")
    f_lat_bold = uri(FONTS / "NotoSans-Bold.ttf")
    abb_logo = uri(PUBLIC / "brands" / "abb.svg")
    elsewedy_logo = uri(PUBLIC / "brands" / "elsewedy.svg")
    logo_svg = logo_mark_svg(44)
    logo_svg_sm = logo_mark_svg(30)
    diagram_svg = single_line_diagram_svg()

    price_fmt = f"{TOTAL_PRICE:,}"
    discount_fmt = f"{CHARGER_DISCOUNT:,}"
    no_charger_fmt = f"{TOTAL_WITHOUT_CHARGER:,}"

    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>{QUOTE_REF} — {SUPPLIER_AR}</title>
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
  padding: 15px 30px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}}

.brand-wrap {{
  display: flex;
  align-items: center;
  gap: 11px;
}}

.brand-text .ar-name {{
  font-size: 13.5pt;
  font-weight: 700;
  line-height: 1.25;
  color: var(--white);
}}

.brand-text .en-name {{
  font-family: 'SHLatin', sans-serif;
  font-size: 8pt;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: #CBD5E1;
  direction: ltr;
  text-align: right;
  margin-top: 1px;
}}

.brand-text .tagline {{
  font-size: 7.5pt;
  color: #FDBA74;
  margin-top: 2px;
}}

.quote-meta {{
  text-align: left;
  border-right: 1px solid rgba(255, 255, 255, 0.22);
  padding-right: 16px;
  min-width: 195px;
}}

.quote-meta .q-title {{
  font-size: 12.5pt;
  font-weight: 700;
  color: var(--white);
  line-height: 1.2;
}}

.quote-meta .q-sub {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.8pt;
  letter-spacing: 0.9px;
  color: var(--orange);
  font-weight: 700;
  margin-top: 2px;
  direction: ltr;
}}

.quote-meta .meta-grid {{
  margin-top: 6px;
  font-size: 7.4pt;
  line-height: 1.55;
  color: #E2E8F0;
}}

.quote-meta .meta-grid strong {{
  color: var(--white);
}}

/* COMPACT HEADER (PAGE 2) */
.compact-header {{
  background: var(--navy);
  color: var(--white);
  border-bottom: 3px solid var(--orange);
  padding: 10px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}}

.compact-header .ch-brand {{
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 10.5pt;
  font-weight: 700;
}}

.compact-header .ch-brand .ch-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 7.4pt;
  font-weight: 400;
  color: #CBD5E1;
  display: block;
}}

.compact-header .ch-meta {{
  font-size: 7.6pt;
  color: #E2E8F0;
  display: flex;
  align-items: center;
  gap: 12px;
}}

.compact-header .ch-badge {{
  background: rgba(242, 101, 34, 0.18);
  border: 1px solid var(--orange);
  color: #FDBA74;
  padding: 2px 8px;
  border-radius: 3px;
  font-size: 7.2pt;
  font-weight: 700;
}}

/* BODY CONTAINER */
.content {{
  padding: 12px 30px 0;
}}

.page-2 .content {{
  padding: 10px 30px 0;
}}

/* INFO STRIP */
.info-strip {{
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3.5px solid var(--navy);
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}}

.info-col {{
  padding: 8px 13px;
}}

.info-col + .info-col {{
  border-right: 1px solid var(--line);
}}

.info-label {{
  font-size: 7pt;
  font-weight: 700;
  color: var(--orange);
  letter-spacing: 0.2px;
  margin-bottom: 2px;
}}

.info-title {{
  font-size: 9.4pt;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.3;
}}

.info-line {{
  font-size: 7.5pt;
  color: var(--muted);
  line-height: 1.48;
  margin-top: 2px;
}}

.info-line strong {{
  color: var(--navy);
}}

/* KPI PILLS */
.kpi-row {{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 11px;
}}

.kpi-card {{
  border: 1px solid var(--line);
  border-top: 2.5px solid var(--navy);
  border-radius: 4px;
  padding: 6px 8px;
  background: var(--white);
  text-align: center;
}}

.kpi-card.accent {{
  border-top-color: var(--orange);
  background: var(--orange-soft);
  border-color: var(--orange-border);
}}

.kpi-card .k-label {{
  font-size: 6.7pt;
  color: var(--muted);
  margin-bottom: 2px;
}}

.kpi-card .k-val {{
  font-size: 7.8pt;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.32;
}}

/* SECTION HEADING */
.section-head {{
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1.5px solid var(--navy);
  padding-bottom: 3.5px;
  margin-bottom: 7px;
}}

.section-head h2 {{
  font-size: 9.7pt;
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
  height: 13px;
  background: var(--orange);
  border-radius: 1px;
}}

.section-head .sec-en {{
  font-family: 'SHLatin', sans-serif;
  font-size: 6.9pt;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.5px;
  direction: ltr;
}}

/* TABLES */
table {{
  width: 100%;
  border-collapse: collapse;
}}

.price-table {{
  margin-bottom: 9px;
  border: 1px solid var(--line);
}}

.price-table thead th {{
  background: var(--navy);
  color: var(--white);
  font-size: 7.8pt;
  font-weight: 700;
  padding: 7px 8px;
  text-align: right;
  border-left: 1px solid rgba(255, 255, 255, 0.14);
}}

.price-table thead th:last-child {{
  border-left: none;
}}

.price-table thead th.c,
.price-table tbody td.c {{
  text-align: center;
}}

.price-table tbody td {{
  padding: 8px 9px;
  font-size: 7.8pt;
  line-height: 1.48;
  vertical-align: top;
  border-bottom: 1px solid var(--line);
  border-left: 1px solid var(--line);
}}

.price-table tbody td:last-child {{
  border-left: none;
}}

.item-title {{
  font-weight: 700;
  font-size: 8.8pt;
  color: var(--navy);
  margin-bottom: 3px;
}}

.item-desc {{
  color: #334155;
  font-size: 7.6pt;
  line-height: 1.52;
}}

.price-num {{
  font-weight: 700;
  font-size: 9pt;
  color: var(--navy);
  white-space: nowrap;
}}

/* TOTALS CALLOUT */
.totals-box {{
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 0;
  border: 1.5px solid var(--navy);
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 10px;
}}

.totals-opt {{
  background: var(--orange-soft);
  border-left: 1px solid var(--line);
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}}

.totals-opt .opt-title {{
  font-size: 7.4pt;
  font-weight: 700;
  color: #C2410C;
  margin-bottom: 2px;
}}

.totals-opt .opt-body {{
  font-size: 7.4pt;
  color: #334155;
  line-height: 1.45;
}}

.totals-main {{
  background: var(--navy);
  color: var(--white);
  padding: 9px 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
}}

.totals-main .tm-row {{
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}}

.totals-main .tm-label {{
  font-size: 7.5pt;
  color: #CBD5E1;
}}

.totals-main .tm-value {{
  font-size: 14pt;
  font-weight: 700;
  color: var(--white);
  white-space: nowrap;
}}

.totals-main .tm-value span {{
  color: var(--orange);
  font-size: 9.5pt;
}}

.totals-main .tm-words {{
  width: 100%;
  text-align: right;
  font-size: 6.9pt;
  color: #FDBA74;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  margin-top: 4px;
  padding-top: 3px;
}}

/* SPECS TABLE */
.specs-table {{
  border: 1px solid var(--line);
}}

.specs-table thead th {{
  background: var(--slate);
  color: var(--navy);
  font-size: 7.8pt;
  font-weight: 700;
  padding: 6.5px 10px;
  text-align: right;
  border-bottom: 1.5px solid var(--navy);
}}

.specs-table tbody td {{
  padding: 5.5px 9px;
  font-size: 7.5pt;
  line-height: 1.44;
  vertical-align: top;
  border-bottom: 1px solid var(--line);
}}

.specs-table tbody tr:nth-child(even) td {{
  background: #FAFBFD;
}}

.specs-table tbody tr:last-child td {{
  border-bottom: none;
}}

.specs-table td.spec-cat {{
  width: 26%;
  font-weight: 700;
  color: var(--navy);
  border-left: 1px solid var(--line);
  background: #F8FAFC !important;
}}

.specs-table td.spec-detail {{
  color: #1E293B;
}}

.tag-code {{
  display: inline-block;
  background: #EDF2F7;
  color: var(--navy);
  font-family: 'SHLatin', sans-serif;
  font-size: 7pt;
  font-weight: 700;
  padding: 0.5px 4px;
  border-radius: 2.5px;
  border: 0.6px solid #CBD5E1;
  direction: ltr;
  unicode-bidi: isolate;
}}

.note-bar {{
  margin-top: 8px;
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3px solid var(--orange);
  padding: 6px 10px;
  font-size: 7.1pt;
  color: var(--muted);
  line-height: 1.45;
  border-radius: 3px;
}}

.note-bar strong {{
  color: var(--navy);
}}

/* PAGE 2 SPECIFIC */
.diagram-wrap {{
  margin-bottom: 10px;
}}

.standards-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  margin-bottom: 10px;
}}

.std-card {{
  background: var(--slate);
  border: 1px solid var(--line);
  border-right: 3px solid var(--navy);
  border-radius: 4px;
  padding: 6.5px 10px;
}}

.std-card.orange-accent {{
  border-right-color: var(--orange);
}}

.std-card .sc-title {{
  font-size: 8pt;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 1.5px;
}}

.std-card .sc-body {{
  font-size: 7.15pt;
  color: #334155;
  line-height: 1.42;
}}

.terms-table {{
  border: 1px solid var(--line);
  margin-bottom: 10px;
}}

.terms-table td {{
  padding: 5.5px 10px;
  font-size: 7.45pt;
  line-height: 1.42;
  border-bottom: 1px solid var(--line);
  vertical-align: top;
}}

.terms-table tr:last-child td {{
  border-bottom: none;
}}

.terms-table td.t-key {{
  width: 24%;
  font-weight: 700;
  color: var(--navy);
  background: var(--slate);
  border-left: 1px solid var(--line);
}}

.confirm-box {{
  background: var(--orange-soft);
  border: 1.2px solid var(--orange-border);
  border-right: 4px solid var(--orange);
  border-radius: 4px;
  padding: 7.5px 12px;
  margin-bottom: 10px;
}}

.confirm-box .cb-head {{
  font-size: 8.1pt;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 3.5px;
}}

.confirm-item {{
  display: flex;
  align-items: baseline;
  gap: 7px;
  font-size: 7.35pt;
  color: #1E293B;
  line-height: 1.55;
}}

.chk {{
  display: inline-block;
  width: 9px;
  height: 9px;
  border: 1.1px solid var(--navy);
  border-radius: 1.5px;
  background: var(--white);
  vertical-align: -1px;
  margin-left: 2px;
  flex-shrink: 0;
}}

.sig-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  margin-top: 4px;
}}

.sig-card {{
  border: 1px solid var(--line);
  border-radius: 4px;
  padding: 8px 13px 9px;
  background: var(--white);
  min-height: 76px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}}

.sig-card .sg-role {{
  font-size: 6.9pt;
  font-weight: 700;
  color: var(--orange);
  margin-bottom: 1.5px;
}}

.sig-card .sg-org {{
  font-size: 8.4pt;
  font-weight: 700;
  color: var(--navy);
}}

.sig-card .sg-name {{
  font-size: 7.4pt;
  color: var(--muted);
  margin-top: 1px;
}}

.sig-line {{
  margin-top: 18px;
  border-top: 1px dashed #94A3B8;
  padding-top: 3.5px;
  display: flex;
  justify-content: space-between;
  font-size: 6.8pt;
  color: var(--muted);
}}

/* FOOTER */
.footer {{
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  border-top: 1.5px solid var(--line);
  background: var(--slate);
  padding: 8px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 6.9pt;
  color: var(--muted);
}}

.footer-brands {{
  display: flex;
  align-items: center;
  gap: 10px;
}}

.footer-brands span {{
  font-size: 6.6pt;
  color: var(--muted);
}}

.footer-brands img {{
  display: block;
  object-fit: contain;
}}

.footer-contact {{
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--navy);
  font-weight: 700;
}}

.footer-page {{
  background: var(--navy);
  color: var(--white);
  font-family: 'SHLatin', sans-serif;
  font-size: 6.8pt;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 3px;
  direction: ltr;
}}
</style>
</head>
<body>

<!-- ==================== PAGE 1 ==================== -->
<div class="page page-1">
  <div class="hero-header">
    <div class="brand-wrap">
      {logo_svg}
      <div class="brand-text">
        <div class="ar-name">{SUPPLIER_AR}</div>
        <div class="en-name">{SUPPLIER_EN}</div>
        <div class="tagline">{SUPPLIER_TAGLINE}</div>
      </div>
    </div>
    <div class="quote-meta">
      <div class="q-title">عرض سعر فني ومالي</div>
      <div class="q-sub">TECHNICAL &amp; COMMERCIAL QUOTATION</div>
      <div class="meta-grid">
        <div>رقم العرض: <strong class="ltr">{QUOTE_REF}</strong></div>
        <div>التاريخ: <strong class="ltr">{QUOTE_DATE}</strong> &nbsp;|&nbsp; الصلاحية: <strong>{QUOTE_VALIDITY}</strong></div>
      </div>
    </div>
  </div>

  <div class="content">
    <!-- Client / Supplier Strip -->
    <div class="info-strip">
      <div class="info-col">
        <div class="info-label">إلى السادة (العميل)</div>
        <div class="info-title">{CLIENT_COMPANY}</div>
        <div class="info-line">عناية السيد المهندس: <strong>{CLIENT_CONTACT}</strong></div>
        <div class="info-line">المشروع: <strong>{PROJECT_TITLE}</strong></div>
      </div>
      <div class="info-col">
        <div class="info-label">مقدم من</div>
        <div class="info-title">{SUPPLIER_AR}</div>
        <div class="info-line">{SUPPLIER_ADDRESS} &nbsp;|&nbsp; تليفون/واتساب: <strong class="ltr">{SUPPLIER_PHONE}</strong></div>
        <div class="info-line"><span class="ltr">{SUPPLIER_EMAIL}</span> &nbsp;|&nbsp; <span class="ltr">{SUPPLIER_WEB_DISPLAY}</span></div>
      </div>
    </div>

    <!-- 4 Technical KPIs -->
    <div class="kpi-row">
      <div class="kpi-card">
        <div class="k-label">القدرة والنظام</div>
        <div class="k-val ltr">25 kVA • 3-Phase 400V • 4P</div>
      </div>
      <div class="kpi-card">
        <div class="k-label">مكونات الباور</div>
        <div class="k-val">ABB أصلية <span class="ltr">(AF40 + S204)</span></div>
      </div>
      <div class="kpi-card accent">
        <div class="k-label">مخرج الـ UPS المخصص</div>
        <div class="k-val">قاطع <span class="ltr">ABB S204-C32 (4P)</span></div>
      </div>
      <div class="kpi-card">
        <div class="k-label">الكابينة والضمان</div>
        <div class="k-val"><span class="ltr">60×80×25</span> سم • <span class="ltr">IP54</span><br>ضمان سنة كاملة</div>
      </div>
    </div>

    <!-- Pricing Table -->
    <div class="section-head">
      <h2>جدول الكميات والأسعار</h2>
      <span class="sec-en">BILL OF QUANTITIES &amp; PRICING</span>
    </div>

    <table class="price-table">
      <thead>
        <tr>
          <th class="c" style="width: 34px;">م</th>
          <th>البيان والمواصفات المختصرة</th>
          <th class="c" style="width: 58px;">الكمية</th>
          <th class="c" style="width: 98px;">سعر الوحدة</th>
          <th class="c" style="width: 102px;">الإجمالي</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c" style="font-weight:700;">01</td>
          <td>
            <div class="item-title">لوحة تحويل أوتوماتيكي ATS 25 kVA (4-Pole / 3-Phase 400V) — مكونات ABB أصلية</div>
            <div class="item-desc">
              تحويل أوتوماتيكي كامل بين التيار العمومي ومولد <span class="ltr">25 kVA</span> باستخدام 2 كونتاكتور <span class="tag-code">ABB AF40-40</span> وإنترلوك ميكانيكي وكهربي مزدوج <span class="tag-code">VM96-4</span>، مع شاشة تحكم ديجيتال <span class="tag-code">SmartGen HAT560N</span>، قاطع خروج مخصص لتغذية الـ <strong class="ltr">UPS 10 kVA</strong> (<span class="tag-code">ABB 32A 4P</span>)، قاطع خروج لباقي الأحمال (<span class="tag-code">ABB 50A 4P</span>)، شاحن بطارية مولد أوتوماتيك <span class="tag-code">12V/5A</span>، تجميع بأسلاك السويدي داخل كابينة صاج <span class="ltr">60×80×25</span> سم <span class="ltr">IP54</span>، مع مخطط <span class="ltr">As-Built</span> واختبار كامل بالورشة (<span class="ltr">FAT</span>).
            </div>
          </td>
          <td class="c" style="font-weight:700;">1</td>
          <td class="c price-num">{price_fmt} ج.م</td>
          <td class="c price-num">{price_fmt} ج.م</td>
        </tr>
      </tbody>
    </table>

    <!-- Totals Callout Box -->
    <div class="totals-box">
      <div class="totals-opt">
        <div class="opt-title">خصم اختياري — شاحن بطارية المولد</div>
        <div class="opt-body">
          في حالة وجود شاحن بطارية مستقل بالمولد وعدم الحاجة للشاحن المدرج داخل اللوحة، يُخصم مبلغ <strong>{discount_fmt} ج.م</strong> ليصبح الإجمالي <strong>{no_charger_fmt} ج.م</strong>.
        </div>
      </div>
      <div class="totals-main">
        <div class="tm-row">
          <div class="tm-label">الإجمالي (قبل ض.ق.م 14%):</div>
          <div class="tm-value">{price_fmt} <span>ج.م</span></div>
        </div>
        <div class="tm-words">{PRICE_IN_WORDS}</div>
      </div>
    </div>

    <!-- Detailed Specs Table -->
    <div class="section-head">
      <h2>المواصفات الفنية التفصيلية للمكونات</h2>
      <span class="sec-en">DETAILED TECHNICAL SPECIFICATION</span>
    </div>

    <table class="specs-table">
      <thead>
        <tr>
          <th>القسم / البند</th>
          <th>التفاصيل والموديلات المقترحة</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="spec-cat">قواطع الدخول<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(الرئيسي والمولد)</span></td>
          <td class="spec-detail">
            عدد (2) قاطع <strong>ABB</strong> رباعي الأقطاب <span class="tag-code">S204-C50</span> (4P، قدرة 50A/63A، سعة قطع 6kA) لفصل الـ 3 فازات + النيوترال بالكامل حمايةً للـ UPS ومنعاً لأي تيارات دوّارة بين نيوترال الشبكة ونيوترال المولد.
          </td>
        </tr>
        <tr>
          <td class="spec-cat">وحدة التحويل والإنترلوك<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(Power Switching)</span></td>
          <td class="spec-detail">
            عدد (2) كونتاكتور باور <strong>ABB</strong> رباعي الأقطاب <span class="tag-code">AF40-40-00-13</span> (تحمل مستمر 70A AC-1، ملف إلكتروني واسع النطاق 100–250V AC/DC مقاوم لتذبذب الجهد) + إنترلوك ميكانيكي <span class="tag-code">ABB VM96-4</span> + إنترلوك كهربي مزدوج ونقاط مساعدة <span class="tag-code">ABB CA4-22M</span> (2NO+2NC) لمنع تداخل المصدرين نهائياً.
          </td>
        </tr>
        <tr>
          <td class="spec-cat">تفريع الخرج ومخرج الـ UPS<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(Output Feeders)</span></td>
          <td class="spec-detail">
            بلوك توزيع نحاس معزول <span class="tag-code">4P 125A</span> (IP20) بعد خرج الكونتاكتورات يغذي فرعين مستقلين:<br>
            <strong>1) مخرج مباشر للـ UPS (10 kVA):</strong> قاطع <span class="tag-code">ABB S204-C32</span> (4P 32A Curve C) متصل بروزتات خروج مخصصة ومُرقّمة <span class="tag-code">TB-UPS</span> بأسلاك 10 مم² لتوصيل الـ UPS مباشرة دون فصل كاذب مع تيار البداية وشحن البطاريات.<br>
            <strong>2) مخرج باقي الأحمال العادية:</strong> قاطع <span class="tag-code">ABB S204-C50</span> (4P 50A) متصل بروزتات <span class="tag-code">TB-LOAD</span> (16 مم²).
          </td>
        </tr>
        <tr>
          <td class="spec-cat">وحدة التحكم والحماية والشحن<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(Control &amp; Monitoring)</span></td>
          <td class="spec-detail">
            شاشة تحكم ATS ديجيتال <span class="tag-code">SmartGen HAT560N</span> لمراقبة الجهد والتردد وتتابع الفازات للمصدرين + تشغيل وإيقاف المولد أوتوماتيك (Dry Contact) عبر ريلاي عزل <span class="tag-code">ABB CR-P</span> + ضبط أزمنة التسخين والتبريد وزمن التحويل الآمن للـ UPS + عدد (8) قواطع حماية كنترول وقياس <span class="tag-code">ABB S201-C6</span> + شاحن بطارية مولد أوتوماتيك <span class="tag-code">12V/5A</span>.
          </td>
        </tr>
        <tr>
          <td class="spec-cat">تجهيزات الباب والبيان<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(Door Mounted)</span></td>
          <td class="spec-detail">
            عدد (6) لمبات بيان LED مقاس 22mm (توفر الرئيسي/المولد، تشغيل الرئيسي/المولد، وضع Auto، عطل) + مفتاح سلكتور 3 أوضاع <span class="tag-code">Auto / 0 / Manual</span> + زر إيقاف طوارئ (Emergency Stop) + ليبلات محفورة باللغة العربية/الإنجليزية.
          </td>
        </tr>
        <tr>
          <td class="spec-cat">الكابينة الصاج والوايرنج<br><span style="font-weight:400; color:#5A6B7D; font-size:6.9pt;">(Enclosure &amp; Wiring)</span></td>
          <td class="spec-detail">
            كابينة صاج مقاس <strong class="ltr">60×80×25</strong> سم (سمك <span class="ltr">1.5</span> مم، بلاتينة داخلية <span class="ltr">2</span> مم، دهان إلكتروستاتيك <span class="tag-code">RAL 7035</span>، درجة حماية <span class="tag-code">IP54</span>)، تجميع بأسلاك <strong>السويدي</strong> المرنة المعتمدة (<span class="ltr">16 mm²</span> باور، <span class="ltr">10 mm²</span> مخرج UPS، <span class="ltr">6 mm²</span> تأريض، <span class="ltr">1.5 mm²</span> كنترول)، داكتات PVC مثقبة <span class="ltr">40×60</span>، ترامل مكبوسة، ترقيم كامل للأسلاك (<span class="ltr">Ferrules</span>)، بارة إيرث، وغدد كابلات سفلية (<span class="tag-code">3×PG29 + 1×PG21 + 2×PG13.5</span>).
          </td>
        </tr>
      </tbody>
    </table>

    <div class="note-bar">
      <strong>ملاحظة هندسية:</strong> الأسعار الموضحة تشمل مكونات أصلية مضمونة، ومبنية على أن المصدرين (الرئيسي والمولد) والـ UPS يعملون بنظام <strong>3 فاز 380/400V</strong>. يرجى مراجعة المخطط الهندسي المبدئي ونقاط التأكيد الفنية في <strong>صفحة 2</strong> قبل التعميد وبدء التصنيع.
    </div>
  </div>

  <!-- Footer Page 1 -->
  <div class="footer">
    <div class="footer-brands">
      <span>المكونات المستخدمة في التجميع:</span>
      <img src="{abb_logo}" alt="ABB" style="height:12px;">
      <img src="{elsewedy_logo}" alt="Elsewedy Electric" style="height:16px;">
    </div>
    <div class="footer-contact">
      <span class="ltr">{SUPPLIER_PHONE}</span>
      <span style="color:#CBD5E1;">|</span>
      <span class="ltr">{SUPPLIER_WEB_DISPLAY}</span>
    </div>
    <div class="footer-page">1 / 2</div>
  </div>
</div>

<!-- ==================== PAGE 2 ==================== -->
<div class="page page-2">
  <div class="compact-header">
    <div class="ch-brand">
      {logo_svg_sm}
      <div>
        <div>{SUPPLIER_AR}</div>
        <span class="ch-en">{SUPPLIER_EN}</span>
      </div>
    </div>
    <div class="ch-meta">
      <span>المرجع: <strong class="ltr">{QUOTE_REF}</strong></span>
      <span>التاريخ: <strong class="ltr">{QUOTE_DATE}</strong></span>
      <span class="ch-badge">صفحة 2 من 2</span>
    </div>
  </div>

  <div class="content">
    <!-- Single-Line Architecture Diagram -->
    <div class="section-head">
      <h2>المخطط الهندسي المبدئي للتوصيل</h2>
      <span class="sec-en">SINGLE-LINE ARCHITECTURE DIAGRAM</span>
    </div>
    <div class="diagram-wrap">
      {diagram_svg}
    </div>

    <!-- Scope of Delivery & Engineering Standards -->
    <div class="section-head">
      <h2>نطاق التسليم ومعايير الجودة الهندسية</h2>
      <span class="sec-en">SCOPE OF DELIVERY &amp; QUALITY STANDARDS</span>
    </div>
    <div class="standards-grid">
      <div class="std-card">
        <div class="sc-title">التوثيق الهندسي والترقيم</div>
        <div class="sc-body">تسليم مخطط توصيل مطبوع (<span class="ltr">As-Built Schematic</span>) داخل جيب باب اللوحة، مع ترقيم كامل لكافة الأسلاك والروزتات ومكونات اللوحة لتسهيل الصيانة المستقبلية.</div>
      </div>
      <div class="std-card">
        <div class="sc-title">جودة التجميع والوايرنج</div>
        <div class="sc-body">تجميع باستخدام أسلاك السويدي المرنة المعتمدة، ترامل معزولة ومكبوسة على كل نقطة ربط، داكتات كابلات منظمة، وأكواد ألوان قياسية للفازات والنيوترال والتأريض.</div>
      </div>
      <div class="std-card orange-accent">
        <div class="sc-title">اختبار الورشة قبل التسليم (FAT)</div>
        <div class="sc-body">اختبار الإنترلوك الميكانيكي والكهربي، محاكاة انقطاع ورجوع التيار العمومي، التحقق من إشارة تشغيل المولد، وضبط زمن التحويل الآمن للـ UPS (<span class="ltr">3–5 sec</span>).</div>
      </div>
      <div class="std-card orange-accent">
        <div class="sc-title">الضمان والدعم الفني</div>
        <div class="sc-body">ضمان شامل لمدة <strong>12 شهراً</strong> ضد عيوب التجميع والتصنيع بالورشة (مع استبعاد سوء الاستخدام أو زيادة الأحمال أو التقلبات الخارجة عن الحدود القياسية).</div>
      </div>
    </div>

    <!-- Commercial Terms -->
    <div class="section-head">
      <h2>الشروط التجارية</h2>
      <span class="sec-en">COMMERCIAL TERMS &amp; CONDITIONS</span>
    </div>
    <table class="terms-table">
      <tbody>
        <tr>
          <td class="t-key">مدة التوريد والتصنيع</td>
          <td><strong>3 إلى 5 أيام عمل</strong> من تاريخ التعميد الرسمي وسداد الدفعة المقدمة وتأكيد النقاط الفنية أدناه.</td>
        </tr>
        <tr>
          <td class="t-key">شروط الدفع</td>
          <td><strong>60%</strong> دفعة تعاقد مع أمر التوريد — <strong>40%</strong> عند الاستلام بعد إتمام الاختبار بالورشة (<span class="ltr">FAT</span>).</td>
        </tr>
        <tr>
          <td class="t-key">الضريبة والنقل والتركيب</td>
          <td>السعر غير شامل ضريبة القيمة المضافة (<strong>14%</strong>)، وغير شامل النقل أو التركيب والتوصيل بالموقع (متاح بتسعير منفصل عند الطلب).</td>
        </tr>
        <tr>
          <td class="t-key">صلاحية العرض</td>
          <td>العرض سارٍ لمدة <strong>7 أيام</strong> من تاريخ الإصدار (<span class="ltr">{QUOTE_DATE}</span>) نظراً لتغيرات أسعار المكونات المستوردة بالسوق.</td>
        </tr>
      </tbody>
    </table>

    <!-- Pre-Fabrication Confirmation -->
    <div class="confirm-box">
      <div class="cb-head">نقاط تأكيد فنية مطلوبة قبل بدء التصنيع بالورشة</div>
      <div class="confirm-item">
        <span class="chk"></span>
        <span>تأكيد نظام التغذية للخطين (الكهرباء العمومية والمولد <span class="ltr">25 kVA</span>): <strong>3 فاز</strong> <strong class="ltr">380/400V</strong>، وأن المولد مجهز لإشارة <span class="ltr">Auto Start</span>.</span>
      </div>
      <div class="confirm-item">
        <span class="chk"></span>
        <span>تأكيد دخل الـ <span class="ltr">UPS</span> بقدرة <span class="ltr">10 kVA</span>: &nbsp; <span class="chk"></span> <strong>3 فاز</strong> (قاطع <span class="ltr">ABB 32A 4P</span> كما بالعرض) &nbsp;|&nbsp; <span class="chk"></span> <strong>1 فاز</strong> (يُعدل إلى قاطع <span class="ltr">63A 2P</span> بعد المراجعة الفنية).</span>
      </div>
      <div class="confirm-item">
        <span class="chk"></span>
        <span>جهد بطارية المولد: &nbsp; <span class="chk"></span> <strong class="ltr">12V</strong> &nbsp;|&nbsp; <span class="chk"></span> <strong class="ltr">24V</strong> &nbsp;&nbsp;—&nbsp;&nbsp; شاحن البطارية بالعرض: &nbsp; <span class="chk"></span> مطلوب &nbsp;|&nbsp; <span class="chk"></span> غير مطلوب (خصم <strong>{discount_fmt} ج.م</strong>).</span>
      </div>
    </div>

    <!-- Sign-off -->
    <div class="section-head">
      <h2>التوقيع والاعتماد</h2>
      <span class="sec-en">AUTHORIZATION &amp; SIGN-OFF</span>
    </div>
    <div class="sig-grid">
      <div class="sig-card">
        <div>
          <div class="sg-role">مقدم العرض (المورّد)</div>
          <div class="sg-org">{SUPPLIER_AR}</div>
          <div class="sg-name">{FOUNDER_NAME} &nbsp;|&nbsp; <span class="ltr">{SUPPLIER_PHONE}</span></div>
        </div>
        <div class="sig-line">
          <span>التوقيع / الختم</span>
          <span>التاريخ: <span class="ltr">{QUOTE_DATE}</span></span>
        </div>
      </div>
      <div class="sig-card">
        <div>
          <div class="sg-role">اعتماد العميل (أمر التوريد)</div>
          <div class="sg-org">{CLIENT_COMPANY}</div>
          <div class="sg-name">{CLIENT_CONTACT}</div>
        </div>
        <div class="sig-line">
          <span>التوقيع / الختم</span>
          <span>التاريخ: <span class="ltr">__ / __ / 2026</span></span>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer Page 2 -->
  <div class="footer">
    <div class="footer-brands">
      <span>المكونات المستخدمة في التجميع:</span>
      <img src="{abb_logo}" alt="ABB" style="height:12px;">
      <img src="{elsewedy_logo}" alt="Elsewedy Electric" style="height:16px;">
    </div>
    <div class="footer-contact">
      <span class="ltr">{SUPPLIER_EMAIL}</span>
      <span style="color:#CBD5E1;">|</span>
      <span class="ltr">{SUPPLIER_PHONE_INTL}</span>
      <span style="color:#CBD5E1;">|</span>
      <span class="ltr">{SUPPLIER_WEB_DISPLAY}</span>
    </div>
    <div class="footer-page">2 / 2</div>
  </div>
</div>

</body>
</html>
"""


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    html_content = build_html()
    with tempfile.TemporaryDirectory(prefix="sh-qt-") as tmpdir:
        tmp_path = Path(tmpdir)
        html_file = tmp_path / "quotation.html"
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
