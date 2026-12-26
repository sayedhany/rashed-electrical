#!/usr/bin/env python3
"""Render 5 short high-energy animated motion-graphics Reels (11.0s, 1080x1920 @ 30fps) for SH Electrical."""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
BRANDING = ROOT / "branding"
OUT = BRANDING / "reels"
CHROME = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
COMPOSITOR_SRC = ROOT / "scripts" / "animated_reel_compositor.m"
COMPOSITOR_BIN = Path("/tmp/sh_animated_compositor")

WIDTH = 1080
HEIGHT = 1920
FPS = 30
BPM = 124.0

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
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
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
.ltr {{ font-family: 'SHSans', sans-serif; direction: ltr; unicode-bidi: isolate; }}
.rtl {{ font-family: 'SHArabic', 'SHSans', sans-serif; direction: rtl; }}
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
  background: rgba(15, 35, 60, 0.94);
  border: 2px solid #F26522;
  color: #F26522;
  font-family: 'SHSans', sans-serif;
  font-weight: 700;
  font-size: 21px;
  letter-spacing: 1.8px;
  padding: 9px 20px;
  border-radius: 6px;
}}
.spec-pill {{
  background: rgba(15, 35, 60, 0.94);
  border: 2px solid rgba(255, 255, 255, 0.22);
  border-right: 8px solid #F26522;
  border-radius: 10px;
  padding: 20px 26px;
  font-size: 31px;
  font-weight: 700;
  color: #FFFFFF;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.42);
}}
.brand-card {{
  background: #FFFFFF;
  border-radius: 12px;
  height: 128px;
  padding: 18px 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid rgba(242, 101, 34, 0.45);
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.35);
}}
.brand-card img {{
  max-width: 100%;
  max-height: 76px;
  width: auto;
  height: auto;
  object-fit: contain;
}}
"""


def asset_uri(rel: str) -> str:
    return (ROOT / rel).as_uri()


def wrap_html(body: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="ar">
<head><meta charset="utf-8"/><style>{BASE_CSS}</style></head>
<body>{body}</body>
</html>
"""


def render_png(html: str, out_png: Path, work_dir: Path, idx: int) -> str:
    html_file = work_dir / f"anim_{idx:03d}.html"
    html_file.write_text(html, encoding="utf-8")
    ud = work_dir / f"ud_{idx:03d}"
    env = dict(
        os.environ,
        HOME=str(work_dir),
        XDG_CONFIG_HOME=str(work_dir),
        XDG_CACHE_HOME=str(work_dir),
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


def make_header() -> str:
    return wrap_html(
        """
        <div style="position:absolute;top:132px;left:60px;right:60px;display:flex;align-items:center;justify-content:space-between;background:rgba(15,35,60,0.90);border:1.5px solid rgba(255,255,255,0.20);border-radius:12px;padding:14px 22px;box-shadow:0 12px 28px rgba(0,0,0,0.34);">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="badge" style="width:60px;height:60px;font-size:24px;flex-shrink:0;">SH</div>
            <div class="ltr">
              <div style="font-size:21px;font-weight:700;color:#FFFFFF;line-height:1.15;">SH ELECTRICAL &amp; CONTROL</div>
              <div style="font-size:14px;font-weight:700;letter-spacing:1.2px;color:#F26522;margin-top:3px;">GREATER CAIRO · B2B</div>
            </div>
          </div>
          <div class="rtl" style="text-align:left;">
            <div class="ltr" style="font-size:20px;font-weight:700;color:#FFFFFF;">+20 115 580 4733</div>
            <div style="font-size:15px;color:#CBD5E1;margin-top:2px;">جسر السويس · القاهرة الكبرى</div>
          </div>
        </div>
        """
    )


def head_layer(tag: str, line1: str, line2: str) -> str:
    return wrap_html(
        f"""
        <div style="position:absolute;top:262px;left:64px;right:64px;" class="rtl">
          <div class="tag-pill ltr">{tag}</div>
          <div style="font-size:58px;font-weight:700;line-height:1.2;margin-top:20px;text-shadow:0 6px 24px rgba(0,0,0,0.75);">
            <div>{line1}</div>
            <div style="color:#F26522;margin-top:6px;">{line2}</div>
          </div>
        </div>
        """
    )


def pill_layer(text: str, bottom: int) -> str:
    return wrap_html(
        f"""
        <div style="position:absolute;bottom:{bottom}px;left:64px;right:96px;" class="rtl">
          <div class="spec-pill">{text}</div>
        </div>
        """
    )


def brand_row_layer(brands: list[str], top: int, cols: int = 2) -> str:
    cards = "\n".join(f'<div class="brand-card"><img src="{asset_uri(b)}"/></div>' for b in brands)
    return wrap_html(
        f"""
        <div style="position:absolute;top:{top}px;left:64px;right:96px;display:grid;grid-template-columns:repeat({cols},1fr);gap:18px;">
          {cards}
        </div>
        """
    )


def cta_layers(headline: str, sub: str, cta_text: str, url_text: str) -> list[dict]:
    badge_html = wrap_html(
        """
        <div style="position:absolute;top:200px;left:64px;right:64px;display:flex;justify-content:center;">
          <div class="badge" style="width:176px;height:176px;font-size:74px;border-width:5px;border-radius:22px;">SH</div>
        </div>
        """
    )
    title_html = wrap_html(
        f"""
        <div style="position:absolute;top:415px;left:64px;right:64px;text-align:center;" class="rtl">
          <div style="font-size:38px;font-weight:700;color:#FFFFFF;">SH للأنظمة الكهربائية والتحكم</div>
          <div class="ltr" style="font-size:20px;font-weight:700;letter-spacing:2px;color:#F26522;margin-top:8px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
          <div style="width:200px;height:4px;background:#F26522;margin:24px auto;"></div>
          <div style="font-size:58px;font-weight:700;line-height:1.24;color:#FFFFFF;">{headline}</div>
          <div style="font-size:29px;color:#CBD5E1;line-height:1.45;margin-top:14px;">{sub}</div>
        </div>
        """
    )
    btn_html = wrap_html(
        f"""
        <div style="position:absolute;bottom:435px;left:64px;right:64px;" class="rtl">
          <div style="background:#F26522;color:#FFFFFF;font-size:40px;font-weight:700;padding:24px 52px;border-radius:12px;box-shadow:0 16px 40px rgba(242,101,34,0.50);text-align:center;">
            {cta_text}
          </div>
        </div>
        """
    )
    contact_html = wrap_html(
        f"""
        <div style="position:absolute;bottom:235px;left:64px;right:64px;background:rgba(19,43,74,0.95);border:2px solid rgba(255,255,255,0.22);border-radius:12px;padding:20px 28px;text-align:center;">
          <div class="ltr" style="font-size:46px;font-weight:700;color:#F26522;">+20 115 580 4733</div>
          <div class="ltr" style="font-size:25px;font-weight:700;color:#FFFFFF;margin-top:6px;">{url_text}</div>
        </div>
        """
    )
    return [
        {"html": badge_html, "delay": 0.0, "enterDur": 0.34, "anim": "pop_scale"},
        {"html": title_html, "delay": 0.16, "enterDur": 0.34, "anim": "slide_up"},
        {"html": btn_html, "delay": 0.32, "enterDur": 0.34, "anim": "pulse_cta"},
        {"html": contact_html, "delay": 0.48, "enterDur": 0.34, "anim": "slide_up"},
    ]


def build_specs() -> list[dict]:
    return [
        {
            "filename": "short-01-ats-animated-1080x1920.mp4",
            "musicSeed": 0,
            "scenes": [
                {
                    "duration": 2.6,
                    "isCta": False,
                    "photo": None,
                    "photoMode": "none",
                    "scanLaser": False,
                    "widget": "ats_switch",
                    "layers": [
                        {"html": head_layer("AUTOMATIC TRANSFER SWITCH", "الكهرباء فصلت؟", 'التحويل التلقائي <span class="ltr">ATS</span> في ثوانٍ'), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("انتقال آمن تلقائياً من الشبكة إلى المولد", 380), "delay": 0.25, "enterDur": 0.32, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/ats.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("MECHANICAL &amp; ELECTRICAL", "إنترلوك ميكانيكي وكهربي", "حماية تتابع وسقوط الفازات"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("منع تداخل المصادر 100%", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer("وحدات تحكم ذكية وزمن تحويل مضبوط", 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/workshop/ats-panel.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("WORKSHOP STANDARD", "تجميع مرتب ومختبر", "جاهز للتشغيل بالموقع"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("أسلاك مرقّمة وفيرولات معزولة", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer('مخطط <span class="ltr">As-Built</span> + ضمان تجميع سنة', 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": True,
                    "photo": "public/workshop/switchgear.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": cta_layers("اطلب مقايسة لوحة ATS", "حدد القدرة والأمبير واستلم عرض سعر بفئتين", "اطلب مقايسة الآن", "shh-electrical.vercel.app/ar/quote/"),
                },
            ],
        },
        {
            "filename": "short-02-pfc-animated-1080x1920.mp4",
            "musicSeed": 1,
            "scenes": [
                {
                    "duration": 2.6,
                    "isCta": False,
                    "photo": None,
                    "photoMode": "none",
                    "scanLaser": False,
                    "widget": "pfc_gauge",
                    "layers": [
                        {"html": head_layer("POWER FACTOR CORRECTION", "تحسين معامل القدرة", '<span class="ltr">PFC</span> لتقليل غرامات الكهرباء'), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("للمصانع ذات المحركات والإنفرترات والأحمال الحثية", 380), "delay": 0.25, "enterDur": 0.32, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/pfc-cabinet.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("CAPACITOR BANKS", "بنوك مكثفات صناعية", "تنظيم تلقائي لمعامل القدرة"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("مراحل فصل وتوصيل ذكية حسب حمل المصنع", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer('خيار ملفات خانقة للتوافقيات <span class="ltr">(Detuned Reactors)</span>', 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/pfc-regulator.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("DIGITAL PFC CONTROLLER", "منظّم معامل قدرة رقمي", "تجميع مرتب وتوثيق كامل"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("أسلاك مرقّمة وفيرولات معزولة وتهوية محسوبة", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer('مخطط <span class="ltr">As-Built</span> + ضمان تجميع سنة', 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": True,
                    "photo": "public/products/pfc.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": cta_layers("تخلّص من غرامات معامل القدرة", "ابعت حمل المصنع وقراءة cos φ لمقايسة بفئتين", "اطلب مقايسة الآن", "shh-electrical.vercel.app/ar/pfc/"),
                },
            ],
        },
        {
            "filename": "short-03-vfd-motor-animated-1080x1920.mp4",
            "musicSeed": 2,
            "scenes": [
                {
                    "duration": 2.6,
                    "isCta": False,
                    "photo": None,
                    "photoMode": "none",
                    "scanLaser": False,
                    "widget": "vfd_wave",
                    "layers": [
                        {"html": head_layer("MOTOR &amp; PUMP CONTROL", "تحكم دقيق في المحركات", "تقليل تيار البدء وحماية كاملة"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("طلمبات الآبار · محطات المياه · خطوط الإنتاج", 380), "delay": 0.25, "enterDur": 0.32, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/abb-vfd.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("VFD &amp; SOFT STARTER", 'لوحات <span class="ltr">VFD &amp; Soft Starter</span>', "تحكم مرن في السرعة والعزم"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("ضبط سرعة الطلمبات والمحركات وتوفير الطاقة", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer("حماية زيادة الحمل وسقوط وانعكاس الفازات", 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/workshop/star-delta.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("ALL STARTER TYPES", "كل طرق الإقلاع بقدرتك", '<span class="ltr">DOL · Star/Delta · VFD</span>'), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("مكونات أصلية بفئتين (اقتصادي / ممتاز)", 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer('مخطط <span class="ltr">As-Built</span> واختبار قبل التسليم', 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": True,
                    "photo": "public/workshop/vfd-panel.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": cta_layers("ابعت قدرة المحرك (HP / kW)", "ونجهز لك مقايسة بفئتين لأي لوحة محركات أو طلمبات", "اطلب مقايسة الآن", "shh-electrical.vercel.app/ar/products/"),
                },
            ],
        },
        {
            "filename": "short-04-wiring-quality-animated-1080x1920.mp4",
            "musicSeed": 3,
            "scenes": [
                {
                    "duration": 2.6,
                    "isCta": False,
                    "photo": None,
                    "photoMode": "none",
                    "scanLaser": False,
                    "widget": "quality_scan",
                    "layers": [
                        {"html": head_layer("ZERO-CLUTTER STANDARD", "الفرق يظهر", "لما تفتح باب اللوحة"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("معايير تجميع هندسية بدون أي عشوائية", 380), "delay": 0.25, "enterDur": 0.32, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/workshop/wiring-detail.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("CLEAN TERMINATIONS", "تفاصيل تسهل الصيانة", "أسلاك مرقّمة وفيرولات معزولة"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer('ترقيم كامل للأسلاك <span class="ltr">(Cable Markers)</span>', 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer("مجاري كابلات مرتبة وتكويد ألوان قياسي", 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "branding/mockups/mockup-panel-nameplate.jpg",
                    "photoMode": "card_center",
                    "scanLaser": True,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("TESTED &amp; DOCUMENTED", "اختبار وتوثيق كامل", "قبل خروج اللوحة من الورشة"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer('مخطط <span class="ltr">As-Built</span> مطبوع داخل الباب', 405), "delay": 0.22, "enterDur": 0.30, "anim": "slide_up"},
                        {"html": pill_layer("اختبار عزل واستمرارية + ضمان تجميع سنة", 290), "delay": 0.44, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": True,
                    "photo": "public/workshop/assembly.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": cta_layers("لوحات جاهزة للتشغيل الفوري", "للمقاولين والمصانع في جسر السويس والعبور والعاشر و6 أكتوبر", "اطلب مقايسة الآن", "shh-electrical.vercel.app/ar/quote/"),
                },
            ],
        },
        {
            "filename": "short-05-dual-tier-animated-1080x1920.mp4",
            "musicSeed": 4,
            "scenes": [
                {
                    "duration": 2.6,
                    "isCta": False,
                    "photo": None,
                    "photoMode": "none",
                    "scanLaser": False,
                    "widget": "tier_split",
                    "layers": [
                        {"html": head_layer("DUAL-TIER QUOTATIONS", "مقايسة بفئتين لكل مشروع", "مكونات أصلية 100% حسب ميزانيتك"), "delay": 0.0, "enterDur": 0.32, "anim": "slide_right"},
                        {"html": pill_layer("اختر بين الاقتصادي الصناعي أو الممتاز Heavy Duty", 380), "delay": 0.25, "enterDur": 0.32, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/vfd.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("TIER 1 · PREMIUM HEAVY DUTY", "الفئة الأولى — ممتاز", '<span class="ltr">Heavy Duty Industrial</span>'), "delay": 0.0, "enterDur": 0.30, "anim": "slide_right"},
                        {"html": brand_row_layer(["public/brands/schneider-electric.svg", "public/brands/abb.svg"], 660, 2), "delay": 0.20, "enterDur": 0.34, "anim": "pop_scale"},
                        {"html": brand_row_layer(["public/brands/siemens.svg", "public/brands/omron.svg"], 820, 2), "delay": 0.42, "enterDur": 0.34, "anim": "pop_scale"},
                        {"html": pill_layer("للمشاريع الشاقة والتشغيل المستمر 24/7", 360), "delay": 0.62, "enterDur": 0.30, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": False,
                    "photo": "public/products/dol.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": [
                        {"html": head_layer("TIER 2 · COST-EFFECTIVE", "الفئة الثانية — اقتصادي صناعي", '<span class="ltr">Cost-Effective Industrial</span>'), "delay": 0.0, "enterDur": 0.30, "anim": "slide_right"},
                        {"html": brand_row_layer(["public/brands/ls-electric.svg", "public/brands/chint.png", "public/brands/delta.svg"], 620, 3), "delay": 0.20, "enterDur": 0.32, "anim": "pop_scale"},
                        {"html": brand_row_layer(["public/brands/lovato.png", "public/brands/tense.svg", "public/brands/mean-well.svg"], 780, 3), "delay": 0.40, "enterDur": 0.32, "anim": "pop_scale"},
                        {"html": brand_row_layer(["public/brands/elsewedy.svg"], 940, 1), "delay": 0.58, "enterDur": 0.32, "anim": "pop_scale"},
                        {"html": pill_layer("اعتمادية صناعية عالية بتكلفة مدروسة", 330), "delay": 0.74, "enterDur": 0.28, "anim": "slide_up"},
                    ],
                },
                {
                    "duration": 2.8,
                    "isCta": True,
                    "photo": "public/products/wiring.jpg",
                    "photoMode": "full_bleed",
                    "scanLaser": False,
                    "widget": "none",
                    "layers": cta_layers("نفس الجودة والضمان في الفئتين", "قارن العرض الاقتصادي والممتاز بوضوح قبل التنفيذ", "احصل على مقايسة بالفئتين", "shh-electrical.vercel.app/ar/quote/"),
                },
            ],
        },
    ]


def prepare_stage(work_dir: Path, only: str | None = None) -> None:
    work_dir.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    specs = build_specs()
    if only:
        tokens = [t.strip() for t in only.split(",") if t.strip()]
        specs = [s for s in specs if any(tok in s["filename"] for tok in tokens)]
        if not specs:
            raise ValueError(f"No reel specs matched --only={only!r}")
    sprite_dir = work_dir / "sprites"
    sprite_dir.mkdir(parents=True, exist_ok=True)

    idx = 0
    header_png = render_png(make_header(), sprite_dir / "header.png", work_dir, idx)
    idx += 1

    jobs = []
    for r_i, reel in enumerate(specs, start=1):
        m_scenes = []
        for s_i, sc in enumerate(reel["scenes"], start=1):
            m_layers = []
            for l_i, lay in enumerate(sc["layers"], start=1):
                png = render_png(
                    lay["html"],
                    sprite_dir / f"r{r_i}_s{s_i}_l{l_i}.png",
                    work_dir,
                    idx,
                )
                idx += 1
                m_layers.append(
                    {
                        "image": png,
                        "delay": lay["delay"],
                        "enterDur": lay["enterDur"],
                        "anim": lay["anim"],
                    }
                )
            m_scenes.append(
                {
                    "duration": sc["duration"],
                    "isCta": sc["isCta"],
                    "photo": str(ROOT / sc["photo"]) if sc["photo"] else "",
                    "photoMode": sc["photoMode"],
                    "scanLaser": sc["scanLaser"],
                    "widget": sc["widget"],
                    "layers": m_layers,
                }
            )
        manifest = {
            "width": WIDTH,
            "height": HEIGHT,
            "fps": FPS,
            "bpm": BPM,
            "musicSeed": reel["musicSeed"],
            "headerOverlay": header_png,
            "scenes": m_scenes,
        }
        m_path = work_dir / f"manifest_{r_i}.json"
        m_path.write_text(json.dumps(manifest), encoding="utf-8")
        jobs.append({"manifest": str(m_path), "output": str(OUT / reel["filename"])})

    (work_dir / "jobs.json").write_text(json.dumps(jobs, indent=2), encoding="utf-8")
    print(f"Prepared {len(jobs)} animated reel manifests ({idx} sprites) in {work_dir}")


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
                "CoreText",
                "-framework",
                "ImageIO",
                "-framework",
                "UniformTypeIdentifiers",
                "-o",
                str(COMPOSITOR_BIN),
            ],
            check=True,
        )


def encode_stage(work_dir: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    ensure_compositor()
    jobs = json.loads((work_dir / "jobs.json").read_text(encoding="utf-8"))
    for job in jobs:
        subprocess.run(
            [str(COMPOSITOR_BIN), "render", job["manifest"], job["output"]],
            check=True,
        )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--prepare-only", type=Path)
    parser.add_argument("--encode-only", type=Path)
    parser.add_argument("--only", type=str, default=None, help="Comma-separated filename substring filter")
    args = parser.parse_args()

    if args.prepare_only:
        prepare_stage(args.prepare_only, only=args.only)
        return
    if args.encode_only:
        encode_stage(args.encode_only)
        return

    with tempfile.TemporaryDirectory(dir="/tmp") as tmp:
        wdir = Path(tmp)
        prepare_stage(wdir, only=args.only)
        encode_stage(wdir)


if __name__ == "__main__":
    main()
