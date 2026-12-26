#!/usr/bin/env python3
"""Render 4 branded 1080x1920 B2B product Reels (MP4 + AAC audio) for SH Electrical & Control Systems."""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
PUBLIC = ROOT / "public"
BRANDING = ROOT / "branding"
OUT = BRANDING / "reels"
CHROME = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
COMPOSITOR_SRC = ROOT / "scripts" / "reel_compositor.m"
COMPOSITOR_BIN = Path("/tmp/sh_reel_compositor")

WIDTH = 1080
HEIGHT = 1920
FPS = 30

BASE_CSS = f"""
@font-face {{
  font-family: 'SHSans';
  src: url('{(FONTS / "NotoSans-Regular.ttf").as_uri()}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHSans';
  src: url('{(FONTS / "NotoSans-Bold.ttf").as_uri()}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{(FONTS / "NotoSansArabic-Regular.ttf").as_uri()}') format('truetype');
  font-weight: 400;
  font-style: normal;
}}
@font-face {{
  font-family: 'SHArabic';
  src: url('{(FONTS / "NotoSansArabic-Bold.ttf").as_uri()}') format('truetype');
  font-weight: 700;
  font-style: normal;
}}
* {{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}}
html, body {{
  width: {WIDTH}px;
  height: {HEIGHT}px;
  overflow: hidden;
  background: transparent !important;
  font-family: 'SHArabic', 'SHSans', sans-serif;
  -webkit-font-smoothing: antialiased;
  color: #FFFFFF;
  position: relative;
}}
.ltr {{
  font-family: 'SHSans', sans-serif;
  direction: ltr;
  unicode-bidi: isolate;
}}
.rtl {{
  font-family: 'SHArabic', 'SHSans', sans-serif;
  direction: rtl;
}}
.badge {{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: #132B4A;
  border: 3px solid #F26522;
  border-radius: 10px;
  color: #F26522;
  font-family: 'SHSans', sans-serif;
  font-weight: 700;
}}
.badge::after {{
  content: '';
  position: absolute;
  left: 16%;
  right: 16%;
  bottom: 14%;
  height: 4px;
  background: #F26522;
}}
.tag-pill {{
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(15, 35, 60, 0.92);
  border: 2px solid #F26522;
  color: #F26522;
  font-family: 'SHSans', sans-serif;
  font-weight: 700;
  font-size: 22px;
  letter-spacing: 1.8px;
  padding: 10px 22px;
  border-radius: 6px;
}}
.spec-card {{
  background: rgba(15, 35, 60, 0.90);
  border: 2px solid rgba(255, 255, 255, 0.20);
  border-right: 7px solid #F26522;
  border-radius: 10px;
  padding: 22px 26px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
}}
.spec-title {{
  font-size: 32px;
  font-weight: 700;
  line-height: 1.35;
  color: #FFFFFF;
}}
.chip-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}}
.chip {{
  background: rgba(15, 35, 60, 0.90);
  border: 2px solid rgba(255, 255, 255, 0.22);
  border-bottom: 4px solid #F26522;
  border-radius: 8px;
  padding: 18px 18px;
  text-align: center;
  font-size: 27px;
  font-weight: 700;
  color: #FFFFFF;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.30);
}}
.brand-grid {{
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}}
.brand-card {{
  background: #FFFFFF;
  border-radius: 10px;
  height: 108px;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(15, 35, 60, 0.14);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
}}
.brand-card img {{
  max-width: 100%;
  max-height: 62px;
  width: auto;
  height: auto;
  object-fit: contain;
}}
"""


def asset_uri(rel: str) -> str:
    return (ROOT / rel).as_uri()


def wrap_overlay_html(body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="utf-8"/>
<style>
{BASE_CSS}
</style>
</head>
<body>
{body}
</body>
</html>
"""


def render_png(html: str, out_png: Path, tmp_dir: Path, idx: int) -> str:
    html_file = tmp_dir / f"layer_{idx:03d}.html"
    html_file.write_text(html, encoding="utf-8")
    ud = tmp_dir / f"ud_{idx:03d}"
    env = dict(
        os.environ,
        HOME=str(tmp_dir),
        XDG_CONFIG_HOME=str(tmp_dir),
        XDG_CACHE_HOME=str(tmp_dir),
    )
    cmd = [
        str(CHROME),
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-crash-reporter",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--default-background-color=00000000",
        f"--user-data-dir={ud}",
        f"--window-size={WIDTH},{HEIGHT}",
        f"--screenshot={out_png}",
        html_file.as_uri(),
    ]
    subprocess.run(cmd, env=env, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return str(out_png)


def make_header_overlay() -> str:
    body = """
    <div style="position:absolute;top:138px;left:64px;right:64px;display:flex;align-items:center;justify-content:space-between;background:rgba(15,35,60,0.88);border:1.5px solid rgba(255,255,255,0.18);border-radius:12px;padding:16px 24px;box-shadow:0 12px 30px rgba(0,0,0,0.32);">
      <div style="display:flex;align-items:center;gap:16px;">
        <div class="badge" style="width:66px;height:66px;font-size:26px;flex-shrink:0;">SH</div>
        <div class="ltr">
          <div style="font-size:22px;font-weight:700;color:#FFFFFF;line-height:1.15;">SH ELECTRICAL &amp; CONTROL</div>
          <div style="font-size:15px;font-weight:700;letter-spacing:1.3px;color:#F26522;margin-top:4px;">GREATER CAIRO · B2B PANEL BUILDER</div>
        </div>
      </div>
      <div class="rtl" style="text-align:left;">
        <div class="ltr" style="font-size:20px;font-weight:700;color:#FFFFFF;">+20 115 580 4733</div>
        <div style="font-size:16px;color:#CBD5E1;margin-top:2px;">جسر السويس · القاهرة الكبرى</div>
      </div>
    </div>
    """
    return wrap_overlay_html(body)


def make_headline_block(tag: str, line1: str, line2_orange: str | None = None, sub: str | None = None, top: int = 275) -> str:
    line2_html = (
        f'<div style="color:#F26522;margin-top:6px;">{line2_orange}</div>'
        if line2_orange
        else ""
    )
    sub_html = (
        f'<div style="font-size:30px;font-weight:400;color:#E2E8F0;line-height:1.5;margin-top:20px;background:rgba(15,35,60,0.82);padding:18px 24px;border-radius:10px;border-right:5px solid #F26522;">{sub}</div>'
        if sub
        else ""
    )
    body = f"""
    <div style="position:absolute;top:{top}px;left:64px;right:64px;" class="rtl">
      <div class="tag-pill ltr">{tag}</div>
      <div style="font-size:60px;font-weight:700;line-height:1.22;margin-top:22px;text-shadow:0 6px 24px rgba(0,0,0,0.65);">
        <div>{line1}</div>
        {line2_html}
      </div>
      {sub_html}
    </div>
    """
    return wrap_overlay_html(body)


def make_spec_cards_block(items: list[str], bottom: int = 285) -> str:
    cards = "\n".join(
        f'<div class="spec-card rtl"><div class="spec-title">{item}</div></div>'
        for item in items
    )
    body = f"""
    <div style="position:absolute;bottom:{bottom}px;left:64px;right:104px;display:flex;flex-direction:column;gap:16px;">
      {cards}
    </div>
    """
    return wrap_overlay_html(body)


def make_chip_grid_block(items: list[str], bottom: int = 285) -> str:
    chips = "\n".join(f'<div class="chip ltr">{item}</div>' if item.isascii() else f'<div class="chip rtl">{item}</div>' for item in items)
    body = f"""
    <div style="position:absolute;bottom:{bottom}px;left:64px;right:104px;" class="chip-grid">
      {chips}
    </div>
    """
    return wrap_overlay_html(body)


def make_brand_plate_block(brand_files: list[str], caption: str, bottom: int = 280) -> str:
    cards = []
    for i, rel in enumerate(brand_files):
        extra = ' style="grid-column:span 2;max-width:440px;margin:0 auto;width:100%;"' if (len(brand_files) % 2 == 1 and i == len(brand_files) - 1) else ""
        cards.append(f'<div class="brand-card"{extra}><img src="{asset_uri(rel)}"/></div>')
    cards_html = "\n".join(cards)
    body = f"""
    <div style="position:absolute;bottom:{bottom}px;left:64px;right:104px;display:flex;flex-direction:column;gap:18px;">
      <div class="brand-grid">
        {cards_html}
      </div>
      <div class="rtl" style="background:rgba(15,35,60,0.92);border:1.5px solid rgba(255,255,255,0.22);border-radius:10px;padding:18px 22px;font-size:27px;font-weight:700;color:#E2E8F0;text-align:center;">
        {caption}
      </div>
    </div>
    """
    return wrap_overlay_html(body)


def make_cta_primary(headline: str, sub: str) -> str:
    body = f"""
    <div style="position:absolute;top:240px;left:64px;right:64px;display:flex;flex-direction:column;align-items:center;text-align:center;">
      <div class="badge" style="width:168px;height:168px;font-size:70px;border-width:5px;border-radius:20px;">SH</div>
      <div class="rtl" style="font-size:38px;font-weight:700;color:#FFFFFF;margin-top:26px;">SH للأنظمة الكهربائية والتحكم</div>
      <div class="ltr" style="font-size:21px;font-weight:700;letter-spacing:2px;color:#F26522;margin-top:8px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
      <div style="width:220px;height:4px;background:#F26522;margin:28px 0;"></div>
      <div class="rtl" style="font-size:58px;font-weight:700;line-height:1.25;color:#FFFFFF;">{headline}</div>
      <div class="rtl" style="font-size:30px;color:#CBD5E1;line-height:1.5;margin-top:16px;max-width:860px;">{sub}</div>
    </div>
    """
    return wrap_overlay_html(body)


def make_cta_secondary(cta_label: str, url_display: str, footer_strip: str) -> str:
    body = f"""
    <div style="position:absolute;bottom:285px;left:64px;right:64px;display:flex;flex-direction:column;align-items:center;gap:22px;">
      <div class="rtl" style="background:#F26522;color:#FFFFFF;font-size:40px;font-weight:700;padding:24px 64px;border-radius:10px;box-shadow:0 16px 40px rgba(242,101,34,0.45);width:100%;text-align:center;">
        {cta_label}
      </div>
      <div style="background:rgba(19,43,74,0.95);border:2px solid rgba(255,255,255,0.22);border-radius:10px;padding:24px 32px;width:100%;text-align:center;">
        <div class="rtl" style="font-size:24px;color:#CBD5E1;">واتساب وهاتف المبيعات الهندسية</div>
        <div class="ltr" style="font-size:48px;font-weight:700;color:#F26522;margin-top:6px;">+20 115 580 4733</div>
        <div class="ltr" style="font-size:26px;font-weight:700;color:#FFFFFF;margin-top:10px;">{url_display}</div>
      </div>
      <div class="rtl" style="font-size:23px;color:#CBD5E1;text-align:center;line-height:1.45;">
        {footer_strip}
      </div>
    </div>
    """
    return wrap_overlay_html(body)


def build_reels_spec() -> list[dict]:
    return [
        {
            "filename": "reel-01-sh-overview-1080x1920.mp4",
            "musicSeed": 0,
            "scenes": [
                {
                    "duration": 3.5,
                    "photo": "branding/mockups/mockup-storefront-sign.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.45,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "SH ELECTRICAL &amp; CONTROL",
                        "لوحات كهرباء وتحكم صناعي",
                        "بتنفيذ هندسي وتوثيق كامل",
                        "تصميم وتجميع واختبار وتشغيل للمصانع والمقاولين في القاهرة الكبرى",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "لوحات توزيع · تحكم محركات · ATS · VFD · PLC · BMS · فاير · PFC",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/workshop/wiring-detail.jpg",
                    "motion": "pan_left",
                    "photoDim": 0.42,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "ZERO-CLUTTER WIRING",
                        "تجميع مرتب بدون عشوائية",
                        "بمعايير ورشة دقيقة",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        'ترقيم كامل للأسلاك <span class="ltr">(Cable Markers)</span>',
                        "فيرولات وأطراف معزولة لكل توصيلة",
                        "مجاري كابلات مرتبة وتكويد ألوان قياسي",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/workshop/assembly.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "FULL INDUSTRIAL SCOPE",
                        "من التوزيع الرئيسي",
                        "حتى الأتمتة والفاير و PFC",
                    ),
                    "secondaryHtml": make_chip_grid_block([
                        "MDB / SDB",
                        "ATS",
                        "DOL / Star-Delta",
                        "VFD / Soft Starter",
                        "PLC / HMI",
                        "BMS Panels",
                        "Fire Alarm &amp; Pump",
                        "PFC Capacitors",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "branding/mockups/mockup-panel-nameplate.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "TESTED &amp; DOCUMENTED",
                        "اختبار كامل قبل التسليم",
                        "وتوثيق يسهل الصيانة",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        'مخطط <span class="ltr">As-Built</span> مطبوع داخل باب اللوحة',
                        "اختبار عزل واستمرارية قبل الشحن",
                        "ضمان تجميع لمدة سنة كاملة",
                    ]),
                },
                {
                    "duration": 4.0,
                    "photo": "public/workshop/switchgear.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.88,
                    "isCta": True,
                    "primaryHtml": make_cta_primary(
                        "نفّذ لوحات مشروعك بثقة",
                        "اطلب مقايسة بفئتين (اقتصادي / ممتاز) لموقعك أو مصنعك الآن",
                    ),
                    "secondaryHtml": make_cta_secondary(
                        "اطلب مقايسة الآن",
                        "shh-electrical.vercel.app/ar/quote/",
                        "العبور · العاشر من رمضان · 6 أكتوبر · جسر السويس · السلام · طريق الإسماعيلية",
                    ),
                },
            ],
        },
        {
            "filename": "reel-02-fire-panels-1080x1920.mp4",
            "musicSeed": 1,
            "scenes": [
                {
                    "duration": 3.5,
                    "photo": "public/products/firefighting.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "FIRE ALARM &amp; FIREFIGHTING",
                        "لوحات الإنذار ومكافحة الحريق",
                        "لمقاولي التكييف والفاير",
                        "تجميع لوحات واجهة الإنذار ولوحات طلمبات ومناطق مكافحة الحريق بالورشة",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "ربط آمن مع لوحة الإنذار الرئيسية (FACP) ونظام الـ BMS",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/products/fire-alarm.jpg",
                    "motion": "pan_right",
                    "photoDim": 0.44,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "FACP &amp; BMS INTERFACE",
                        "لوحات واجهة الإنذار",
                        '<span class="ltr">Isolation Relays &amp; Dry Contacts</span>',
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        'ريلايات عزل ونقاط تلامس جافة للربط مع <span class="ltr">FACP</span> و <span class="ltr">BMS</span>',
                        "إشارات فصل التكييف والتهوية وتأكيد حالة التشغيل",
                        "تنظيم واضح لمناطق الإنذار وسهولة تتبع الأعطال",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/products/fire-alarm-2.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.44,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "FIREFIGHTING PUMP CONTROL",
                        "تحكم طلمبات ومناطق المكافحة",
                        "جاهزة للتركيب والاختبار",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "لوحات تحكم طلمبات الحريق والجوكر والمناطق",
                        "مؤشرات حالة وأعطال واضحة على باب اللوحة",
                        "حماية كهربائية كاملة ومكونات أصلية بفئتين",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/workshop/wiring-detail.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.45,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "WORKSHOP QA &amp; DOCS",
                        "تجميع بدون عشوائية",
                        "وتوثيق كامل قبل التسليم",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "أسلاك مرقّمة وفيرولات معزولة ومجاري كابلات مرتبة",
                        'مخطط <span class="ltr">As-Built</span> مطبوع داخل باب اللوحة',
                        "اختبار عزل واستمرارية بالورشة + ضمان تجميع سنة",
                    ]),
                },
                {
                    "duration": 4.0,
                    "photo": "public/workshop/switchgear.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.88,
                    "isCta": True,
                    "primaryHtml": make_cta_primary(
                        "نفّذ لوحات الحريق بمواصفات هندسية",
                        "تجميع لوحات واجهة إنذار وطلمبات مكافحة حريق بفئتين (اقتصادي / ممتاز)",
                    ),
                    "secondaryHtml": make_cta_secondary(
                        "اطلب مقايسة الآن",
                        "shh-electrical.vercel.app/ar/fire/",
                        "ريلايات عزل · مخطط As-Built · اختبار ورشة · ضمان تجميع سنة",
                    ),
                },
            ],
        },
        {
            "filename": "reel-03-electrical-control-panels-1080x1920.mp4",
            "musicSeed": 2,
            "scenes": [
                {
                    "duration": 3.5,
                    "photo": "public/workshop/switchgear.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "ELECTRICAL &amp; CONTROL PANELS",
                        "لوحات الكهرباء والتحكم للمصانع",
                        "جاهزة للتركيب والتشغيل الفوري",
                        "لمقاولي الآبار والطلمبات، تجار المولدات، المصانع، ومقاولي الـ HVAC والفاير",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "توريد وتجميع واختبار بأسلاك مرقّمة ومخطط تنفيذي",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/products/ats.jpg",
                    "motion": "pan_left",
                    "photoDim": 0.44,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "AUTOMATIC TRANSFER SWITCH",
                        'لوحات التحويل التلقائي <span class="ltr">ATS</span>',
                        "انتقال آمن بين الشبكة والمولد",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "إنترلوك ميكانيكي وكهربي لمنع التداخل",
                        "حماية تتابع وسقوط الفازات وانخفاض الجهد",
                        "وحدات تحكم ذكية وزمن تحويل مضبوط",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/products/abb-vfd.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.44,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "MOTOR &amp; PUMP CONTROL",
                        'لوحات المحركات والطلمبات و <span class="ltr">VFD</span>',
                        "تحكم في الإقلاع والسرعة",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        '<span class="ltr">DOL · Star/Delta · Soft Starter · VFD</span>',
                        "لطلمبات الآبار العميقة ومحطات المعالجة والري",
                        "حماية زيادة الحمل وضبط دقيق لتقليل تيار البدء",
                    ]),
                },
                {
                    "duration": 3.5,
                    "photo": "public/products/plc.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "DISTRIBUTION • AUTOMATION • FIRE",
                        "تغطية كاملة لأنظمة الموقع",
                        "تحت سقف هندسي واحد",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        'لوحات توزيع <span class="ltr">MDB / SDB / DB</span> للإنارة والقوى',
                        'أتمتة خطوط الإنتاج <span class="ltr">PLC / HMI</span> ولوحات <span class="ltr">BMS</span>',
                        'إنذار ومكافحة حريق + بنوك مكثفات <span class="ltr">PFC</span>',
                    ]),
                },
                {
                    "duration": 4.0,
                    "photo": "public/workshop/vfd-panel.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.88,
                    "isCta": True,
                    "primaryHtml": make_cta_primary(
                        "ابعت تفاصيل اللوحة والقدرة",
                        "حدد نوع اللوحة وقدرة المحرك (HP / kW) واستلم مقايسة واضحة بفئتين",
                    ),
                    "secondaryHtml": make_cta_secondary(
                        "اطلب مقايسة الآن",
                        "shh-electrical.vercel.app/ar/products/",
                        "اختبار عزل واستمرارية · مخطط As-Built · ضمان تجميع سنة",
                    ),
                },
            ],
        },
        {
            "filename": "reel-04-dual-tier-quote-1080x1920.mp4",
            "musicSeed": 3,
            "scenes": [
                {
                    "duration": 3.5,
                    "photo": "public/workshop/star-delta.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.46,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "DUAL-TIER QUOTATIONS",
                        "مقايسة واضحة بفئتين لكل مشروع",
                        "مكونات أصلية 100% حسب ميزانيتك",
                        "نقدّم لك عرض سعر اقتصادي صناعي وعرض ممتاز — والقرار الهندسي لك",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "شفافية كاملة في المواصفات والمكونات بدون بدائل مجهولة",
                    ]),
                },
                {
                    "duration": 3.75,
                    "photo": "public/products/vfd.jpg",
                    "motion": "pan_right",
                    "photoDim": 0.48,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "TIER 1 · PREMIUM HEAVY DUTY",
                        "الفئة الأولى — ممتاز",
                        '<span class="ltr">Heavy Duty Industrial</span>',
                    ),
                    "secondaryHtml": make_brand_plate_block(
                        [
                            "public/brands/schneider-electric.svg",
                            "public/brands/abb.svg",
                            "public/brands/siemens.svg",
                            "public/brands/omron.svg",
                        ],
                        "للمشاريع الصناعية الشاقة والتشغيل المستمر 24/7",
                    ),
                },
                {
                    "duration": 3.75,
                    "photo": "public/products/dol.jpg",
                    "motion": "pan_left",
                    "photoDim": 0.48,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "TIER 2 · COST-EFFECTIVE INDUSTRIAL",
                        "الفئة الثانية — اقتصادي صناعي",
                        '<span class="ltr">Cost-Effective Industrial</span>',
                    ),
                    "secondaryHtml": make_brand_plate_block(
                        [
                            "public/brands/ls-electric.svg",
                            "public/brands/chint.png",
                            "public/brands/delta.svg",
                            "public/brands/lovato.png",
                            "public/brands/tense.svg",
                            "public/brands/mean-well.svg",
                            "public/brands/elsewedy.svg",
                        ],
                        "اعتمادية صناعية عالية بمكونات أصلية وتكلفة مدروسة",
                        bottom=260,
                    ),
                },
                {
                    "duration": 3.25,
                    "photo": "public/products/wiring.jpg",
                    "motion": "zoom_in",
                    "photoDim": 0.45,
                    "isCta": False,
                    "primaryHtml": make_headline_block(
                        "SAME WORKSHOP STANDARD",
                        "نفس الجودة والضمان في الفئتين",
                        "بدون أي تنازل في التجميع",
                    ),
                    "secondaryHtml": make_spec_cards_block([
                        "ترقيم أسلاك وفيرولات معزولة ومجاري مرتبة",
                        'مخطط <span class="ltr">As-Built</span> واختبار عزل واستمرارية قبل التسليم',
                        "ضمان تجميع لمدة سنة كاملة على كل لوحة",
                    ]),
                },
                {
                    "duration": 3.75,
                    "photo": "public/workshop/ats-panel.jpg",
                    "motion": "zoom_out",
                    "photoDim": 0.88,
                    "isCta": True,
                    "primaryHtml": make_cta_primary(
                        "احصل على مقايسة بالفئتين",
                        "قارن عرض الفئة الاقتصادية والفئة الممتازة لمشروعك بوضوح قبل التنفيذ",
                    ),
                    "secondaryHtml": make_cta_secondary(
                        "اطلب مقايسة الآن",
                        "shh-electrical.vercel.app/ar/quote/",
                        "مقايسات سريعة للمصانع والمقاولين في القاهرة الكبرى",
                    ),
                },
            ],
        },
    ]


def ensure_compositor() -> None:
    if (
        not COMPOSITOR_BIN.exists()
        or COMPOSITOR_BIN.stat().st_mtime < COMPOSITOR_SRC.stat().st_mtime
    ):
        subprocess.run(
            [
                "clang",
                "-O2",
                "-fobjc-arc",
                str(COMPOSITOR_SRC),
                "-framework",
                "Foundation",
                "-framework",
                "AVFoundation",
                "-framework",
                "CoreMedia",
                "-framework",
                "CoreVideo",
                "-framework",
                "CoreGraphics",
                "-framework",
                "ImageIO",
                "-framework",
                "UniformTypeIdentifiers",
                "-o",
                str(COMPOSITOR_BIN),
            ],
            check=True,
        )


def prepare_work_dir(
    work_dir: Path,
    only_filters: list[str] | None = None,
) -> list[tuple[Path, Path]]:
    work_dir.mkdir(parents=True, exist_ok=True)
    reels = build_reels_spec()
    if only_filters:
        reels = [r for r in reels if any(f in r["filename"] for f in only_filters)]
    layer_idx = 0
    header_png = render_png(make_header_overlay(), work_dir / "header.png", work_dir, layer_idx)
    layer_idx += 1

    jobs: list[tuple[Path, Path]] = []
    for r_idx, reel in enumerate(reels, start=1):
        manifest_scenes = []
        for s_idx, sc in enumerate(reel["scenes"], start=1):
            p_png = render_png(
                sc["primaryHtml"],
                work_dir / f"r{r_idx}_s{s_idx}_p.png",
                work_dir,
                layer_idx,
            )
            layer_idx += 1
            s_png = None
            if sc.get("secondaryHtml"):
                s_png = render_png(
                    sc["secondaryHtml"],
                    work_dir / f"r{r_idx}_s{s_idx}_s.png",
                    work_dir,
                    layer_idx,
                )
                layer_idx += 1

            scene_entry = {
                "duration": sc["duration"],
                "photo": str(ROOT / sc["photo"]),
                "motion": sc["motion"],
                "photoDim": sc["photoDim"],
                "isCta": sc["isCta"],
                "primaryOverlay": p_png,
            }
            if s_png:
                scene_entry["secondaryOverlay"] = s_png
            manifest_scenes.append(scene_entry)

        manifest = {
            "width": WIDTH,
            "height": HEIGHT,
            "fps": FPS,
            "musicSeed": reel["musicSeed"],
            "headerOverlay": header_png,
            "scenes": manifest_scenes,
        }
        manifest_path = work_dir / f"manifest_{r_idx}.json"
        manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
        out_mp4 = OUT / reel["filename"]
        jobs.append((manifest_path, out_mp4))

    jobs_file = work_dir / "jobs.json"
    jobs_file.write_text(
        json.dumps([{"manifest": str(m), "output": str(o)} for m, o in jobs]),
        encoding="utf-8",
    )
    print(f"Prepared {len(jobs)} reel manifests in {work_dir}")
    return jobs


def encode_work_dir(work_dir: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ensure_compositor()
    jobs_file = work_dir / "jobs.json"
    jobs = json.loads(jobs_file.read_text(encoding="utf-8"))
    for job in jobs:
        subprocess.run(
            [str(COMPOSITOR_BIN), "render", job["manifest"], job["output"]],
            check=True,
        )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--prepare-only", type=Path, help="Render Chrome PNG layers & manifests into dir")
    parser.add_argument("--encode-only", type=Path, help="Encode MP4 reels from prepared dir")
    parser.add_argument(
        "--only",
        type=str,
        default=None,
        help="Comma-separated substring filter on reel filenames (default: all reels)",
    )
    args = parser.parse_args()

    only_filters = [s.strip() for s in args.only.split(",") if s.strip()] if args.only else None

    OUT.mkdir(parents=True, exist_ok=True)

    if args.prepare_only:
        prepare_work_dir(args.prepare_only, only_filters=only_filters)
        return

    if args.encode_only:
        encode_work_dir(args.encode_only)
        return

    ensure_compositor()
    with tempfile.TemporaryDirectory(dir="/tmp") as tmp:
        tmp_dir = Path(tmp)
        prepare_work_dir(tmp_dir, only_filters=only_filters)
        encode_work_dir(tmp_dir)


if __name__ == "__main__":
    main()
