#!/usr/bin/env python3
"""Render SH Electrical & Control Systems social media PNG kit via headless Chrome."""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
PUBLIC = ROOT / "public"
OUT = ROOT / "branding" / "social"
CHROME = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")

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
  width: 100%;
  height: 100%;
  overflow: hidden;
  font-family: 'SHArabic', 'SHSans', sans-serif;
  -webkit-font-smoothing: antialiased;
  background: #0F233C;
  color: #FFFFFF;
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
  border-radius: 8px;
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
"""


def img_uri(rel: str) -> str:
    return (PUBLIC / rel).as_uri()


def wrap_html(width: int, height: int, body: str, extra_css: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="ar">
<head>
<meta charset="utf-8"/>
<style>
{BASE_CSS}
body {{ width: {width}px; height: {height}px; position: relative; }}
{extra_css}
</style>
</head>
<body>
{body}
</body>
</html>
"""


def make_avatar() -> tuple[str, int, int, str]:
    w, h = 1080, 1080
    body = """
    <div style="width:100%;height:100%;background:#0F233C;display:flex;align-items:center;justify-content:center;position:relative;">
      <div style="width:740px;height:740px;border-radius:50%;border:4px dashed rgba(242,101,34,0.22);position:absolute;"></div>
      <div style="width:620px;height:620px;border-radius:28px;background:#132B4A;border:12px solid #F26522;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;box-shadow:0 24px 60px rgba(0,0,0,0.35);">
        <div style="position:absolute;inset:24px;border:3px solid rgba(242,101,34,0.45);border-radius:14px;"></div>
        <div class="ltr" style="font-size:250px;font-weight:700;color:#F26522;line-height:0.95;letter-spacing:-6px;margin-top:-24px;">SH</div>
        <div style="width:420px;height:14px;background:#F26522;margin-top:26px;position:relative;">
          <div style="width:28px;height:28px;border-radius:50%;background:#F26522;position:absolute;right:-6px;top:-7px;"></div>
        </div>
        <div class="ltr" style="font-size:32px;font-weight:700;letter-spacing:5px;color:#FFFFFF;margin-top:28px;">ELECTRICAL &amp; CONTROL</div>
      </div>
    </div>
    """
    return "avatar-1080x1080.png", w, h, wrap_html(w, h, body)


def make_cover(
    filename: str,
    w: int,
    h: int,
    *,
    left_pad: int = 72,
    right_pad: int = 72,
    top_pad: int = 44,
    bottom_pad: int = 44,
    compact: bool = False,
    safe_box: tuple[int, int] | None = None,
) -> tuple[str, int, int, str]:
    photo_steam = img_uri("products/steam-iron.jpg")
    photo_panel = img_uri("products/ats.jpg")
    badge_size = 76 if compact else 96
    badge_font = 32 if compact else 40
    title_ar = 32 if compact else 44
    title_en = 18 if compact else 24
    scope_size = 17 if compact else 22
    meta_size = 16 if compact else 20

    inner = f"""
      <div style="display:flex;align-items:center;justify-content:space-between;gap:36px;width:100%;height:100%;">
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:{10 if compact else 14}px;">
          <div style="display:flex;align-items:center;gap:18px;">
            <div class="badge" style="width:{badge_size}px;height:{badge_size}px;font-size:{badge_font}px;flex-shrink:0;">SH</div>
            <div class="rtl">
              <div style="font-size:{title_ar}px;font-weight:700;line-height:1.15;color:#FFFFFF;">SH للأنظمة الكهربائية والتحكم</div>
              <div class="ltr" style="font-size:{title_en}px;font-weight:700;letter-spacing:1.4px;color:#F26522;margin-top:4px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
            </div>
          </div>
          <div style="height:2px;background:rgba(255,255,255,0.16);width:100%;"></div>
          <div class="rtl" style="font-size:{scope_size}px;font-weight:700;color:#E2E8F0;line-height:1.45;">
            لوحات التوزيع والتحكم · ATS · VFD · PLC · BMS · الفاير
            <span style="color:#F26522;"> · تجميع مكاوي البخار الصناعية والغلايات (2–36+ ك.و)</span>
          </div>
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:2px;">
            <span class="ltr" style="background:#F26522;color:#FFFFFF;font-weight:700;font-size:{meta_size}px;padding:7px 18px;border-radius:4px;">+20 115 580 4733</span>
            <span class="ltr" style="color:#FFFFFF;font-weight:700;font-size:{meta_size}px;">shh-electrical.vercel.app</span>
            <span class="rtl" style="color:#CBD5E1;font-size:{meta_size - 1}px;">جسر السويس — القاهرة الكبرى</span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:{300 if compact else 420}px;height:{210 if compact else 310}px;flex-shrink:0;">
          <div style="background:url('{photo_panel}') center/cover;border:2px solid rgba(255,255,255,0.2);"></div>
          <div style="background:url('{photo_steam}') center/cover;border:2px solid #F26522;"></div>
        </div>
      </div>
    """

    if safe_box:
        sw, sh = safe_box
        body = f"""
        <div style="width:100%;height:100%;background:#0F233C;display:flex;align-items:center;justify-content:center;position:relative;">
          <div style="position:absolute;inset:0;background:radial-gradient(circle at 80% 20%, rgba(242,101,34,0.14), transparent 55%);"></div>
          <div style="position:absolute;top:0;left:0;right:0;height:14px;background:#F26522;"></div>
          <div style="position:absolute;bottom:0;left:0;right:0;height:14px;background:#F26522;"></div>
          <div style="width:{sw}px;height:{sh}px;padding:24px 40px;position:relative;z-index:2;border:1px solid rgba(255,255,255,0.12);background:rgba(15,35,60,0.85);">
            {inner}
          </div>
        </div>
        """
    else:
        body = f"""
        <div style="width:100%;height:100%;background:#0F233C;padding:{top_pad}px {right_pad}px {bottom_pad}px {left_pad}px;position:relative;">
          <div style="position:absolute;top:0;left:0;right:0;height:8px;background:#F26522;"></div>
          <div style="position:absolute;bottom:0;left:0;right:0;height:10px;background:#F26522;"></div>
          {inner}
        </div>
        """
    return filename, w, h, wrap_html(w, h, body)


def make_post_launch() -> tuple[str, int, int, str]:
    w, h = 1080, 1080
    p1 = img_uri("workshop/switchgear.jpg")
    p2 = img_uri("products/steam-iron.jpg")
    body = f"""
    <div style="width:100%;height:100%;background:#0F233C;padding:56px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
      <div style="position:absolute;top:0;left:0;right:0;height:12px;background:#F26522;"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:18px;">
          <div class="badge" style="width:84px;height:84px;font-size:36px;">SH</div>
          <div class="ltr">
            <div style="font-size:26px;font-weight:700;color:#FFFFFF;">SH ELECTRICAL &amp; CONTROL</div>
            <div style="font-size:15px;font-weight:700;letter-spacing:2px;color:#F26522;">CAIRO · INDUSTRIAL WORKSHOP</div>
          </div>
        </div>
        <div class="rtl" style="border:2px solid #F26522;padding:8px 18px;font-size:19px;font-weight:700;color:#F26522;">مقايسة بفئتين</div>
      </div>

      <div class="rtl" style="margin-top:8px;">
        <div style="font-size:50px;font-weight:700;line-height:1.22;color:#FFFFFF;">
          لوحات كهربائية صناعية
          <br/><span style="color:#F26522;">ومكاوي بخار وغلايات المصانع</span>
        </div>
        <div style="font-size:23px;color:#CBD5E1;margin-top:14px;line-height:1.5;">
          تجميع واختبار في الورشة بأسلاك مرقّمة، مكونات أصلية، ومخطط As-Built + ضمان سنة.
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;height:390px;">
        <div style="position:relative;overflow:hidden;border:2px solid rgba(255,255,255,0.2);">
          <img src="{p1}" style="width:100%;height:100%;object-fit:cover;"/>
          <div class="rtl" style="position:absolute;inset:auto 0 0 0;background:linear-gradient(transparent,rgba(15,35,60,0.94));padding:18px;font-size:21px;font-weight:700;">
            لوحات التوزيع والتحكم · ATS · VFD · PLC
          </div>
        </div>
        <div style="position:relative;overflow:hidden;border:2px solid #F26522;">
          <img src="{p2}" style="width:100%;height:100%;object-fit:cover;"/>
          <div class="rtl" style="position:absolute;inset:auto 0 0 0;background:linear-gradient(transparent,rgba(15,35,60,0.94));padding:18px;font-size:21px;font-weight:700;color:#F26522;">
            مكاوي البخار الصناعية والغلايات (2–36+ ك.و)
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;background:#132B4A;border:1px solid rgba(255,255,255,0.16);padding:20px 26px;">
        <div class="ltr" style="display:flex;align-items:center;gap:18px;">
          <span style="background:#F26522;color:#FFFFFF;font-weight:700;font-size:24px;padding:8px 18px;border-radius:4px;">WhatsApp +20 115 580 4733</span>
          <span style="font-size:20px;font-weight:700;color:#CBD5E1;">shh-electrical.vercel.app</span>
        </div>
        <div class="rtl" style="font-size:19px;font-weight:700;color:#FFFFFF;">جسر السويس · القاهرة الكبرى</div>
      </div>
    </div>
    """
    return "post-01-launch-1080x1080.png", w, h, wrap_html(w, h, body)


def make_post_steam() -> tuple[str, int, int, str]:
    w, h = 1080, 1080
    p_main = img_uri("products/steam-iron-pressing.jpg")
    p_panel = img_uri("products/steam-iron-panel.jpg")
    body = f"""
    <div style="width:100%;height:100%;background:#FFFFFF;color:#0F233C;padding:52px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
      <div style="position:absolute;top:0;left:0;right:0;height:14px;background:#0F233C;"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="badge" style="width:68px;height:68px;font-size:28px;">SH</div>
          <div class="rtl">
            <div style="font-size:16px;font-weight:700;color:#F26522;">تخصص أساسي · مصانع الملابس والمغاسل</div>
            <div class="ltr" style="font-size:20px;font-weight:700;color:#0F233C;">INDUSTRIAL STEAM IRONS &amp; BOILERS</div>
          </div>
        </div>
        <div class="ltr" style="background:#0F233C;color:#FFFFFF;padding:8px 16px;font-size:18px;font-weight:700;">2 – 36 kW+ · IP54</div>
      </div>

      <div class="rtl">
        <div style="font-size:44px;font-weight:700;line-height:1.25;color:#0F233C;">
          تجميع مكاوي البخار الصناعية
          <span style="color:#F26522;">وغلايات خطوط الكي</span>
        </div>
        <div style="font-size:21px;color:#5A6B7D;margin-top:10px;">
          وحدات كاملة (1 مكواة حتى 12+ مكواة) أو لوحات تحكم بديلة للغلايات القائمة
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:16px;height:380px;">
        <div style="border:2px solid #D8DEE6;overflow:hidden;"><img src="{p_main}" style="width:100%;height:100%;object-fit:cover;"/></div>
        <div style="border:2px solid #F26522;overflow:hidden;"><img src="{p_panel}" style="width:100%;height:100%;object-fit:cover;"/></div>
      </div>

      <div class="rtl" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div style="background:#F4F6F9;border-right:5px solid #F26522;padding:14px 18px;font-size:19px;font-weight:700;">✓ حماية نقص المياه (Dry-Fire Cutoff)</div>
        <div style="background:#F4F6F9;border-right:5px solid #F26522;padding:14px 18px;font-size:19px;font-weight:700;">✓ أسلاك سيليكون مقاومة للحرارة وفيرولات</div>
        <div style="background:#F4F6F9;border-right:5px solid #0F233C;padding:14px 18px;font-size:19px;font-weight:700;">✓ تحكم PID / ثيرموستات وسولينويد نحاس</div>
        <div style="background:#F4F6F9;border-right:5px solid #0F233C;padding:14px 18px;font-size:19px;font-weight:700;">✓ اختبار ميجر وضغط + ضمان سنة</div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;background:#0F233C;color:#FFFFFF;padding:18px 24px;">
        <div class="ltr" style="font-size:23px;font-weight:700;color:#F26522;">+20 115 580 4733</div>
        <div class="ltr" style="font-size:19px;font-weight:700;">shh-electrical.vercel.app/ar/steam-iron/</div>
      </div>
    </div>
    """
    return "post-02-steam-iron-1080x1080.png", w, h, wrap_html(w, h, body)


def make_post_panels() -> tuple[str, int, int, str]:
    w, h = 1080, 1080
    imgs = [
        (img_uri("workshop/switchgear.jpg"), "توزيع MDB / SDB"),
        (img_uri("products/ats.jpg"), "تحويل تلقائي ATS"),
        (img_uri("products/vfd.jpg"), "محول تردد VFD"),
        (img_uri("products/plc.jpg"), "أتمتة PLC / HMI"),
    ]
    cards = "".join(
        f"""
        <div style="position:relative;overflow:hidden;border:2px solid #D8DEE6;">
          <img src="{src}" style="width:100%;height:100%;object-fit:cover;"/>
          <div class="rtl" style="position:absolute;inset:auto 0 0 0;background:rgba(15,35,60,0.9);color:#FFFFFF;padding:12px 16px;font-size:20px;font-weight:700;border-top:3px solid #F26522;">{label}</div>
        </div>
        """
        for src, label in imgs
    )
    body = f"""
    <div style="width:100%;height:100%;background:#F4F6F9;color:#0F233C;padding:52px;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="badge" style="width:68px;height:68px;font-size:28px;">SH</div>
          <div class="rtl">
            <div style="font-size:16px;font-weight:700;color:#F26522;">تصميم · تجميع · اختبار · تسليم</div>
            <div class="ltr" style="font-size:22px;font-weight:700;color:#0F233C;">ELECTRICAL &amp; CONTROL PANELS</div>
          </div>
        </div>
        <div class="rtl" style="font-size:18px;font-weight:700;color:#0F233C;border-bottom:3px solid #F26522;padding-bottom:4px;">ضمان تجميع سنة</div>
      </div>

      <div class="rtl">
        <div style="font-size:44px;font-weight:700;line-height:1.25;">
          لوحات كهربائية <span style="color:#F26522;">بمعيار هندسي ثابت</span>
        </div>
        <div style="font-size:21px;color:#5A6B7D;margin-top:8px;">
          أسلاك داخل مجارٍ · ترقيم كامل · فيرولات معزولة · مخطط As-Built داخل الباب
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;height:520px;">
        {cards}
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;background:#0F233C;color:#FFFFFF;padding:18px 24px;">
        <div class="rtl" style="font-size:20px;font-weight:700;">اطلب مقايسة بالفئتين (اقتصادي / ممتاز)</div>
        <div class="ltr" style="font-size:22px;font-weight:700;color:#F26522;">+20 115 580 4733</div>
      </div>
    </div>
    """
    return "post-03-electrical-panels-1080x1080.png", w, h, wrap_html(w, h, body)


def make_post_dual_tier() -> tuple[str, int, int, str]:
    w, h = 1080, 1080
    body = """
    <div style="width:100%;height:100%;background:#FFFFFF;color:#0F233C;padding:54px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
      <div style="position:absolute;top:0;left:0;right:0;height:14px;background:#F26522;"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="badge" style="width:72px;height:72px;font-size:30px;">SH</div>
          <div class="ltr">
            <div style="font-size:22px;font-weight:700;color:#0F233C;">SH ELECTRICAL &amp; CONTROL</div>
            <div style="font-size:14px;font-weight:700;letter-spacing:1.8px;color:#F26522;">DUAL-TIER QUOTATIONS</div>
          </div>
        </div>
        <div class="ltr" style="font-size:18px;font-weight:700;color:#5A6B7D;">shh-electrical.vercel.app</div>
      </div>

      <div class="rtl">
        <div style="font-size:48px;font-weight:700;line-height:1.25;">
          نفس المعايير والضمان —
          <br/><span style="color:#F26522;">واختياران للميزانية في كل مقايسة</span>
        </div>
        <div style="font-size:22px;color:#5A6B7D;margin-top:12px;">
          نُسلّمك عرض سعر مزدوج لمقارنة المكونات الاقتصادية والممتازة قبل اعتماد التنفيذ.
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0;border:2px solid #0F233C;height:430px;">
        <div class="rtl" style="background:#F4F6F9;padding:36px;display:flex;flex-direction:column;justify-content:space-between;border-left:2px solid #0F233C;">
          <div>
            <div class="ltr" style="font-size:16px;font-weight:700;letter-spacing:2px;color:#F26522;">TIER 2 · ECONOMIC</div>
            <div style="font-size:36px;font-weight:700;margin-top:8px;color:#0F233C;">الفئة الاقتصادية</div>
            <div style="font-size:20px;color:#5A6B7D;margin-top:10px;line-height:1.5;">مكونات صناعية أصلية بتكلفة مناسبة لنفس الواجب التشغيلي:</div>
          </div>
          <div class="ltr" style="font-size:22px;font-weight:700;color:#0F233C;line-height:1.7;">
            LS Electric · CHINT · Delta<br/>Lovato · Tense · Mean Well<br/>Elsewedy Cables
          </div>
          <div style="font-size:19px;font-weight:700;color:#F26522;">✓ ترقيم + فيرولات + ضمان سنة</div>
        </div>

        <div class="rtl" style="background:#0F233C;color:#FFFFFF;padding:36px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="ltr" style="font-size:16px;font-weight:700;letter-spacing:2px;color:#F26522;">TIER 1 · PREMIUM</div>
            <div style="font-size:36px;font-weight:700;margin-top:8px;color:#FFFFFF;">الفئة الممتازة</div>
            <div style="font-size:20px;color:#CBD5E1;margin-top:10px;line-height:1.5;">مكونات أوروبية ويابانية للتشغيل الشاق المستمر 24/7:</div>
          </div>
          <div class="ltr" style="font-size:24px;font-weight:700;color:#FFFFFF;line-height:1.7;">
            Schneider Electric · ABB<br/>Siemens · Omron
          </div>
          <div style="font-size:19px;font-weight:700;color:#F26522;">✓ ترقيم + فيرولات + ضمان سنة</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;background:#0F233C;color:#FFFFFF;padding:20px 26px;">
        <div class="rtl" style="font-size:22px;font-weight:700;">أرسل نوع اللوحة أو عدد المكاوي على واتساب:</div>
        <div class="ltr" style="background:#F26522;padding:8px 20px;border-radius:4px;font-size:24px;font-weight:700;">+20 115 580 4733</div>
      </div>
    </div>
    """
    return "post-04-dual-tier-1080x1080.png", w, h, wrap_html(w, h, body)


def make_story_launch() -> tuple[str, int, int, str]:
    w, h = 1080, 1920
    p1 = img_uri("products/steam-iron.jpg")
    p2 = img_uri("products/ats.jpg")
    body = f"""
    <div style="width:100%;height:100%;background:#0F233C;padding:120px 64px 140px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
      <div style="position:absolute;top:0;left:0;right:0;height:16px;background:#F26522;"></div>
      <div style="position:absolute;bottom:0;left:0;right:0;height:16px;background:#F26522;"></div>

      <div style="display:flex;align-items:center;gap:22px;">
        <div class="badge" style="width:110px;height:110px;font-size:46px;">SH</div>
        <div class="rtl">
          <div style="font-size:34px;font-weight:700;">SH للأنظمة الكهربائية والتحكم</div>
          <div class="ltr" style="font-size:20px;font-weight:700;letter-spacing:1.6px;color:#F26522;margin-top:4px;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
        </div>
      </div>

      <div class="rtl">
        <div style="font-size:60px;font-weight:700;line-height:1.25;">
          لوحات كهربائية
          <br/><span style="color:#F26522;">ومكاوي بخار صناعية</span>
          <br/>بمقايسة بفئتين
        </div>
        <div style="font-size:27px;color:#CBD5E1;margin-top:22px;line-height:1.55;">
          • توزيع MDB / SDB · ATS · VFD · PLC · BMS · فاير<br/>
          • تجميع مكاوي البخار وغلايات المصانع (2–36+ كيلووات)<br/>
          • أسلاك مرقّمة + مخطط As-Built + ضمان سنة
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;height:460px;">
        <div style="border:3px solid rgba(255,255,255,0.22);overflow:hidden;"><img src="{p2}" style="width:100%;height:100%;object-fit:cover;"/></div>
        <div style="border:3px solid #F26522;overflow:hidden;"><img src="{p1}" style="width:100%;height:100%;object-fit:cover;"/></div>
      </div>

      <div style="background:#132B4A;border:2px solid #F26522;padding:30px;text-align:center;">
        <div class="rtl" style="font-size:28px;font-weight:700;color:#FFFFFF;">اطلب مقايسة الآن عبر واتساب</div>
        <div class="ltr" style="font-size:46px;font-weight:700;color:#F26522;margin-top:10px;">+20 115 580 4733</div>
        <div class="ltr" style="font-size:24px;font-weight:700;color:#CBD5E1;margin-top:8px;">shh-electrical.vercel.app</div>
        <div class="rtl" style="font-size:22px;color:#94A3B8;margin-top:8px;">جسر السويس · العبور · العاشر من رمضان · 6 أكتوبر</div>
      </div>
    </div>
    """
    return "story-01-launch-1080x1920.png", w, h, wrap_html(w, h, body)


def make_story_steam() -> tuple[str, int, int, str]:
    w, h = 1080, 1920
    p_press = img_uri("products/steam-iron-pressing.jpg")
    p_boiler = img_uri("products/steam-iron-boiler.jpg")
    body = f"""
    <div style="width:100%;height:100%;background:#FFFFFF;color:#0F233C;padding:110px 64px 130px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
      <div style="position:absolute;top:0;left:0;right:0;height:18px;background:#0F233C;"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div class="badge" style="width:88px;height:88px;font-size:36px;">SH</div>
          <div class="ltr" style="font-size:22px;font-weight:700;color:#0F233C;">STEAM BOILER DIVISION</div>
        </div>
        <div class="ltr" style="background:#F26522;color:#FFFFFF;padding:10px 20px;font-size:22px;font-weight:700;">2 – 36 kW+</div>
      </div>

      <div class="rtl">
        <div style="font-size:56px;font-weight:700;line-height:1.25;">
          تجميع مكاوي البخار
          <br/><span style="color:#F26522;">وغلايات مصانع الملابس</span>
        </div>
        <div style="font-size:25px;color:#5A6B7D;margin-top:16px;line-height:1.5;">
          تجهيز وحدات كاملة أو لوحات IP54 بديلة للغلايات القائمة للتشغيل المستمر 24 ساعة.
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr;gap:16px;height:660px;">
        <div style="border:3px solid #0F233C;overflow:hidden;"><img src="{p_press}" style="width:100%;height:100%;object-fit:cover;"/></div>
        <div style="border:3px solid #F26522;overflow:hidden;"><img src="{p_boiler}" style="width:100%;height:100%;object-fit:cover;"/></div>
      </div>

      <div class="rtl" style="background:#0F233C;color:#FFFFFF;padding:28px 32px;text-align:center;">
        <div style="font-size:26px;font-weight:700;">حماية نقص المياه · أسلاك سيليكون · ضمان سنة</div>
        <div class="ltr" style="font-size:40px;font-weight:700;color:#F26522;margin-top:10px;">+20 115 580 4733</div>
        <div class="ltr" style="font-size:22px;color:#CBD5E1;margin-top:6px;">shh-electrical.vercel.app/ar/steam-iron/</div>
      </div>
    </div>
    """
    return "story-02-steam-iron-1080x1920.png", w, h, wrap_html(w, h, body)


def make_ad_landscape() -> tuple[str, int, int, str]:
    w, h = 1200, 628
    p1 = img_uri("products/steam-iron.jpg")
    p2 = img_uri("products/vfd.jpg")
    body = f"""
    <div style="width:100%;height:100%;background:#0F233C;padding:44px 52px;display:grid;grid-template-columns:1.18fr 0.82fr;gap:36px;position:relative;">
      <div style="position:absolute;bottom:0;left:0;right:0;height:10px;background:#F26522;"></div>

      <div style="display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div class="badge" style="width:70px;height:70px;font-size:28px;">SH</div>
          <div class="ltr">
            <div style="font-size:22px;font-weight:700;">SH ELECTRICAL &amp; CONTROL SYSTEMS</div>
            <div style="font-size:14px;font-weight:700;letter-spacing:1.4px;color:#F26522;">GREATER CAIRO · ECONOMIC &amp; PREMIUM</div>
          </div>
        </div>

        <div class="rtl">
          <div style="font-size:40px;font-weight:700;line-height:1.25;">
            مقايسة بفئتين للوحات الكهرباء
            <br/><span style="color:#F26522;">ومكاوي البخار الصناعية والغلايات</span>
          </div>
          <div style="font-size:20px;color:#CBD5E1;margin-top:12px;line-height:1.5;">
            توزيع · ATS · VFD · PLC · BMS · فاير · غلايات 2–36+ ك.و<br/>
            أسلاك مرقّمة + مخطط As-Built + اختبار ورشة + ضمان سنة
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:18px;">
          <div class="rtl" style="background:#F26522;color:#FFFFFF;font-size:22px;font-weight:700;padding:12px 24px;border-radius:4px;">اطلب مقايسة الآن</div>
          <div class="ltr" style="font-size:22px;font-weight:700;color:#FFFFFF;">+20 115 580 4733</div>
        </div>
      </div>

      <div style="display:grid;grid-template-rows:1fr 1fr;gap:14px;height:100%;">
        <div style="border:2px solid #F26522;overflow:hidden;"><img src="{p1}" style="width:100%;height:100%;object-fit:cover;"/></div>
        <div style="border:2px solid rgba(255,255,255,0.22);overflow:hidden;"><img src="{p2}" style="width:100%;height:100%;object-fit:cover;"/></div>
      </div>
    </div>
    """
    return "ad-landscape-1200x628.png", w, h, wrap_html(w, h, body)


def render_all() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    specs = [
        make_avatar(),
        make_cover("facebook-cover-1640x624.png", 1640, 624, left_pad=120, right_pad=120, top_pad=72, bottom_pad=72),
        make_cover("linkedin-cover-1584x396.png", 1584, 396, left_pad=310, right_pad=64, top_pad=40, bottom_pad=40, compact=True),
        make_cover("x-twitter-header-1500x500.png", 1500, 500, left_pad=90, right_pad=90, top_pad=60, bottom_pad=60, compact=True),
        make_cover("youtube-banner-2560x1440.png", 2560, 1440, compact=True, safe_box=(1546, 423)),
        make_cover("whatsapp-business-cover-1200x675.png", 1200, 675, left_pad=64, right_pad=64, top_pad=70, bottom_pad=70, compact=True),
        make_post_launch(),
        make_post_steam(),
        make_post_panels(),
        make_post_dual_tier(),
        make_story_launch(),
        make_story_steam(),
        make_ad_landscape(),
    ]

    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        for name, w, h, html in specs:
            html_file = tmp_dir / f"{name}.html"
            html_file.write_text(html, encoding="utf-8")
            out_file = OUT / name
            cmd = [
                str(CHROME),
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--force-device-scale-factor=1",
                f"--window-size={w},{h}",
                f"--screenshot={out_file}",
                html_file.as_uri(),
            ]
            subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            print(f"Wrote {out_file} ({w}x{h})")


if __name__ == "__main__":
    render_all()
