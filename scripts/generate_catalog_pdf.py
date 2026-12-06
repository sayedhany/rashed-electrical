#!/usr/bin/env python3
"""Generate bilingual product catalog PDF for Rashed Electrical."""

from __future__ import annotations

import io
import tempfile
import urllib.request
from pathlib import Path

from fpdf import FPDF
from fpdf.enums import Align
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path(__file__).resolve().parent / "fonts"
OUT = ROOT / "public" / "catalog" / "rashed-product-catalog.pdf"
PRODUCTS_DIR = ROOT / "public" / "products"
CACHE = Path(tempfile.gettempdir()) / "rashed-catalog-images"

NAVY = (15, 35, 60)
ORANGE = (242, 101, 34)
SLATE = (244, 246, 249)
MUTED = (90, 107, 125)
WHITE = (255, 255, 255)
LINE = (216, 222, 230)

PRODUCTS = [
    {
        "image": "dol.jpg",
        "en": "DOL motor panel",
        "ar": "لوحة تشغيل مباشر (DOL)",
        "spec_en": "Typical 5.5–15 kW · contactor + protection",
        "spec_ar": "عادة 5.5–15 كيلووات · كونتاكتور وحمايات",
        "price": "8,000 – 18,000 EGP",
    },
    {
        "image": "star-delta.jpg",
        "en": "Star/Delta starter panel",
        "ar": "لوحة ستار/دلتا",
        "spec_en": "Typical 15–37 kW · reduced-voltage start",
        "spec_ar": "عادة 15–37 كيلووات · تشغيل بجهد مخفّض",
        "price": "15,000 – 35,000 EGP",
    },
    {
        "image": "soft-starter.jpg",
        "en": "Soft starter panel",
        "ar": "لوحة سوفت ستارتر",
        "spec_en": "Electronic soft start · pumps & conveyors",
        "spec_ar": "تشغيل ناعم إلكتروني · مضخات وسيور",
        "price": "25,000 – 55,000 EGP",
    },
    {
        "image": "vfd.jpg",
        "en": "VFD / inverter panel",
        "ar": "لوحة محول تردد (VFD)",
        "spec_en": "Speed control · deep-well & process pumps",
        "spec_ar": "تحكم في السرعة · آبار ومضخات عمليات",
        "price": "30,000 – 85,000 EGP",
    },
    {
        "image": "ats.jpg",
        "en": "ATS transfer panel",
        "ar": "لوحة تحويل تلقائي (ATS)",
        "spec_en": "Typical 100–400 A · grid ↔ generator",
        "spec_ar": "عادة 100–400 أمبير · شبكة ↔ مولد",
        "price": "28,000 – 75,000 EGP",
    },
    {
        "image": "plc.jpg",
        "en": "PLC / HMI panel",
        "ar": "لوحة PLC / HMI",
        "spec_en": "Machine & irrigation automation — scope-based",
        "spec_ar": "أتمتة ماكينات وري — حسب نطاق العمل",
        "price": "45,000 – 140,000 EGP",
    },
]

SOLUTIONS = [
    (
        "Motor & pump control",
        "لوحات محركات ومضخات",
        "DOL, Star/Delta, soft starter, and VFD for factories, water stations, and deep wells.",
    ),
    (
        "ATS panels",
        "لوحات تحويل تلقائي (ATS)",
        "Grid ↔ generator transfer with mechanical & electrical interlocks and phase protection.",
    ),
    (
        "VFD panels",
        "لوحات محول التردد (VFD)",
        "Inverter panels for speed control, soft starting, and energy-minded pump duty.",
    ),
    (
        "PLC & HMI",
        "PLC و HMI",
        "Custom automation for production lines, packaging, and irrigation / fertigation.",
    ),
    (
        "Power factor correction",
        "تحسين معامل القدرة",
        "Capacitor bank panels to cut utility penalties and stabilize industrial loads.",
    ),
    (
        "Documentation & support",
        "توثيق ودعم فني",
        "As-built schematics, numbered wiring, pre-delivery testing, 1-year assembly warranty.",
    ),
]

FONT_URLS = {
    "NotoSans-Regular.ttf": "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Regular.ttf",
    "NotoSans-Bold.ttf": "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Bold.ttf",
    "NotoSansArabic-Regular.ttf": "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSansArabic/NotoSansArabic-Regular.ttf",
    "NotoSansArabic-Bold.ttf": "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSansArabic/NotoSansArabic-Bold.ttf",
}


def ensure_fonts() -> None:
    FONTS.mkdir(parents=True, exist_ok=True)
    for name, url in FONT_URLS.items():
        dest = FONTS / name
        if dest.exists() and dest.stat().st_size > 10_000:
            continue
        print(f"Downloading {name}…")
        urllib.request.urlretrieve(url, dest)


def fitted_image(name: str, max_side: int = 900) -> str:
    """Return a JPEG path resized for print weight."""
    CACHE.mkdir(parents=True, exist_ok=True)
    src = PRODUCTS_DIR / name
    dest = CACHE / f"{max_side}-{name}"
    if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
        return str(dest)
    with Image.open(src) as im:
        im = im.convert("RGB")
        im.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="JPEG", quality=82, optimize=True)
        dest.write_bytes(buf.getvalue())
    return str(dest)


class CatalogPDF(FPDF):
    def __init__(self) -> None:
        super().__init__(format="A4", unit="mm")
        self.set_auto_page_break(auto=False)
        self.add_font("Noto", "", str(FONTS / "NotoSans-Regular.ttf"))
        self.add_font("Noto", "B", str(FONTS / "NotoSans-Bold.ttf"))
        self.add_font("NotoAr", "", str(FONTS / "NotoSansArabic-Regular.ttf"))
        self.add_font("NotoAr", "B", str(FONTS / "NotoSansArabic-Bold.ttf"))
        self.set_fallback_fonts(["Noto", "NotoAr"])
        # HarfBuzz shaping for correct Arabic joining + mixed LTR/RTL
        self.set_text_shaping(True)

    def accent_bar(self) -> None:
        self.set_fill_color(*ORANGE)
        self.rect(0, 0, 5, 297, style="F")

    def page_header(self, meta: str) -> None:
        self.set_xy(14, 12)
        self.set_font("Noto", "B", 9)
        self.set_text_color(*NAVY)
        self.cell(100, 5, "Rashed Electrical & Control Systems")
        self.set_xy(110, 12)
        self.set_font("Noto", "", 8)
        self.set_text_color(*MUTED)
        self.cell(86, 5, meta, align=Align.R)
        self.set_draw_color(*NAVY)
        self.set_line_width(0.5)
        self.line(14, 19, 196, 19)

    def page_footer(self, left: str, right: str) -> None:
        self.set_draw_color(*LINE)
        self.set_line_width(0.2)
        self.line(14, 282, 196, 282)
        self.set_xy(14, 284)
        self.set_font("Noto", "", 7)
        self.set_text_color(*MUTED)
        self.cell(120, 4, left)
        self.cell(62, 4, right, align=Align.R)


def draw_cover(pdf: CatalogPDF) -> None:
    pdf.add_page()
    pdf.set_fill_color(*NAVY)
    pdf.rect(0, 0, 210, 297, style="F")
    pdf.accent_bar()

    # Mark
    pdf.set_draw_color(*ORANGE)
    pdf.set_line_width(0.7)
    pdf.rect(18, 22, 16, 16, style="D")
    pdf.set_xy(18, 25)
    pdf.set_font("Noto", "B", 22)
    pdf.set_text_color(*WHITE)
    pdf.cell(16, 10, "R", align=Align.C)

    pdf.set_xy(18, 48)
    pdf.set_font("Noto", "", 9)
    pdf.set_text_color(200, 210, 220)
    pdf.cell(80, 5, "PRODUCT CATALOG")
    pdf.set_font("NotoAr", "", 9)
    pdf.cell(90, 5, "كتالوج المنتجات", align=Align.R)

    pdf.set_xy(18, 58)
    pdf.set_font("Noto", "B", 26)
    pdf.set_text_color(*WHITE)
    pdf.multi_cell(170, 11, "Rashed Electrical &\nControl Systems")

    pdf.set_xy(18, 84)
    pdf.set_font("NotoAr", "B", 14)
    pdf.cell(170, 8, "راشد للأنظمة الكهربائية والتحكم", align=Align.R)

    pdf.set_xy(18, 98)
    pdf.set_font("Noto", "B", 11)
    pdf.set_text_color(*ORANGE)
    pdf.cell(170, 6, "Control Panels  ·  ATS  ·  VFD  ·  PLC")

    pdf.set_xy(18, 112)
    pdf.set_font("Noto", "", 10)
    pdf.set_text_color(210, 218, 226)
    pdf.multi_cell(
        160,
        5.5,
        "Industrial control panels for contractors and plant operators across "
        "Greater Cairo — neat wiring, genuine components, dual-tier quotes.",
    )

    pdf.set_xy(18, 132)
    pdf.set_font("NotoAr", "", 10)
    pdf.multi_cell(
        160,
        6,
        "لوحات تحكم صناعية للمقاولين ومشغّلي المصانع في القاهرة الكبرى — "
        "توصيل مرتب، مكونات أصلية، ومقايسة بفئتين.",
        align=Align.R,
    )

    # Hero image band
    if (PRODUCTS_DIR / "wiring.jpg").exists():
        pdf.image(fitted_image("wiring.jpg", 1200), x=0, y=160, w=210, h=95)

    pdf.set_fill_color(*NAVY)
    pdf.set_xy(0, 255)
    pdf.rect(0, 255, 210, 42, style="F")
    pdf.set_draw_color(*ORANGE)
    pdf.set_line_width(0.4)
    pdf.line(18, 258, 196, 258)

    contacts = [
        ("Contact", "0115 580 4733"),
        ("WhatsApp", "+20 115 580 4733"),
        ("Email", "sayedhany975@gmail.com"),
        ("Workshop", "Gesr El Suez, Cairo"),
    ]
    x = 18
    for label, value in contacts:
        pdf.set_xy(x, 263)
        pdf.set_font("Noto", "B", 7)
        pdf.set_text_color(*ORANGE)
        pdf.cell(42, 4, label)
        pdf.set_xy(x, 268)
        pdf.set_font("Noto", "", 8)
        pdf.set_text_color(*WHITE)
        pdf.cell(42, 4, value)
        x += 46


def draw_solutions(pdf: CatalogPDF) -> None:
    pdf.add_page()
    pdf.accent_bar()
    pdf.page_header("01 — What we build · ما نقدمه")

    pdf.set_xy(14, 24)
    pdf.set_font("Noto", "", 8)
    pdf.set_text_color(*ORANGE)
    pdf.cell(90, 4, "CORE SOLUTIONS")

    pdf.set_xy(14, 30)
    pdf.set_font("Noto", "B", 18)
    pdf.set_text_color(*NAVY)
    pdf.cell(90, 8, "What we build")

    pdf.set_xy(110, 30)
    pdf.set_font("NotoAr", "B", 16)
    pdf.cell(86, 8, "ما نقدمه", align=Align.R)

    pdf.set_xy(14, 40)
    pdf.set_font("Noto", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        90,
        4.5,
        "Motor, ATS, VFD, PLC, and power-factor panels — built, tested, and documented.",
    )
    pdf.set_xy(110, 40)
    pdf.set_font("NotoAr", "", 9)
    pdf.multi_cell(
        86,
        5,
        "لوحات محركات وتحويل تلقائي وVFD وPLC ومعامل القدرة — تجميع واختبار وتوثيق.",
        align=Align.R,
    )

    y = 58
    col_w = 88
    for i, (en, ar, body) in enumerate(SOLUTIONS):
        col = i % 2
        row = i // 2
        x = 14 + col * (col_w + 6)
        yy = y + row * 36
        pdf.set_fill_color(*SLATE)
        pdf.rect(x, yy, col_w, 33, style="F")
        pdf.set_xy(x + 3, yy + 3)
        pdf.set_font("Noto", "B", 10)
        pdf.set_text_color(*NAVY)
        pdf.cell(col_w - 6, 5, en)
        pdf.set_xy(x + 3, yy + 9)
        pdf.set_font("NotoAr", "B", 9)
        pdf.cell(col_w - 6, 5, ar, align=Align.R)
        pdf.set_xy(x + 3, yy + 16)
        pdf.set_font("Noto", "", 8)
        pdf.set_text_color(*MUTED)
        pdf.multi_cell(col_w - 6, 4, body)

    # Pillars
    pdf.set_xy(14, 172)
    pdf.set_font("Noto", "", 8)
    pdf.set_text_color(*ORANGE)
    pdf.cell(90, 4, "ENGINEERING STANDARDS")

    pillars = [
        ("Zero-clutter wiring", "Cable ducts, full wire numbering, insulated ferrules/lugs, strict color-coding."),
        ("Genuine components", "Tier 1 (Schneider, ABB, Siemens, Omron) or Tier 2 industrial brands by budget."),
        ("As-built drawings", "Printed schematic in the door pocket with every panel."),
        ("Tested & warranted", "Pre-delivery testing and 1-year assembly warranty."),
    ]
    py = 180
    for i, (title, body) in enumerate(pillars):
        col = i % 2
        row = i // 2
        x = 14 + col * 94
        yy = py + row * 28
        pdf.set_draw_color(*LINE)
        pdf.set_line_width(0.3)
        pdf.rect(x, yy, 90, 25, style="D")
        pdf.set_xy(x + 3, yy + 3)
        pdf.set_font("Noto", "B", 9)
        pdf.set_text_color(*NAVY)
        pdf.cell(84, 5, title)
        pdf.set_xy(x + 3, yy + 10)
        pdf.set_font("Noto", "", 8)
        pdf.set_text_color(*MUTED)
        pdf.multi_cell(84, 4, body)

    pdf.set_xy(14, 245)
    pdf.set_font("Noto", "B", 8)
    pdf.set_text_color(*NAVY)
    pdf.cell(182, 4, "Tier 1 — Premium:  Schneider Electric · ABB · Siemens · Omron")
    pdf.set_xy(14, 251)
    pdf.set_font("Noto", "", 8)
    pdf.set_text_color(*MUTED)
    pdf.cell(
        182,
        4,
        "Tier 2 — Economic:  LS Electric · CHINT · Delta · Lovato · Tense · Mean Well · Elsewedy",
    )

    pdf.page_footer("Rashed Electrical & Control Systems", "Greater Cairo & industrial zones")


def draw_product_card(
    pdf: CatalogPDF, product: dict, x: float, y: float, w: float, h: float
) -> None:
    pdf.set_draw_color(*LINE)
    pdf.set_line_width(0.3)
    pdf.rect(x, y, w, h, style="D")

    img_w = 58
    if (PRODUCTS_DIR / product["image"]).exists():
        pdf.image(
            fitted_image(product["image"]),
            x=x,
            y=y,
            w=img_w,
            h=h,
            keep_aspect_ratio=False,
        )

    tx = x + img_w + 4
    tw = w - img_w - 8
    pdf.set_xy(tx, y + 5)
    pdf.set_font("Noto", "B", 12)
    pdf.set_text_color(*NAVY)
    pdf.cell(tw, 6, product["en"])

    pdf.set_xy(tx, y + 13)
    pdf.set_font("NotoAr", "B", 11)
    pdf.cell(tw, 6, product["ar"], align=Align.R)

    pdf.set_xy(tx, y + 24)
    pdf.set_font("Noto", "", 8)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(tw, 4, product["spec_en"])

    pdf.set_xy(tx, y + 36)
    pdf.set_font("NotoAr", "", 8)
    pdf.multi_cell(tw, 4.5, product["spec_ar"], align=Align.R)

    # Price
    line_y = y + h - 18
    pdf.set_draw_color(*LINE)
    pdf.line(tx, line_y, x + w - 4, line_y)
    pdf.set_xy(tx, line_y + 2)
    pdf.set_font("Noto", "", 7)
    pdf.set_text_color(*MUTED)
    pdf.cell(tw, 4, "PRICE RANGE  ·  نطاق السعر")
    pdf.set_xy(tx, line_y + 7)
    pdf.set_font("Noto", "B", 11)
    pdf.set_text_color(*ORANGE)
    pdf.cell(18, 5, "Approx.")
    pdf.set_text_color(*NAVY)
    pdf.cell(tw - 18, 5, product["price"])


def draw_products_pages(pdf: CatalogPDF) -> None:
    pairs = [PRODUCTS[i : i + 2] for i in range(0, len(PRODUCTS), 2)]
    for page_i, pair in enumerate(pairs):
        pdf.add_page()
        pdf.accent_bar()
        pdf.page_header("02 — Common products · منتجات شائعة")

        if page_i == 0:
            pdf.set_xy(14, 24)
            pdf.set_font("Noto", "B", 16)
            pdf.set_text_color(*NAVY)
            pdf.cell(90, 7, "Common products")
            pdf.set_xy(110, 24)
            pdf.set_font("NotoAr", "B", 14)
            pdf.cell(86, 7, "منتجات شائعة", align=Align.R)
            pdf.set_xy(14, 33)
            pdf.set_font("Noto", "", 8)
            pdf.set_text_color(*MUTED)
            pdf.multi_cell(
                182,
                4,
                "Indicative EGP ranges for typical builds — final quote after motor size and brand tier.",
            )
            start_y = 46
        else:
            start_y = 26

        card_h = 95
        for j, product in enumerate(pair):
            draw_product_card(pdf, product, 14, start_y + j * (card_h + 8), 182, card_h)

        pdf.page_footer(
            "Indicative ranges — enclosure, amperage & tier change final price",
            f"{page_i + 2} / 5",
        )


def draw_cta(pdf: CatalogPDF) -> None:
    pdf.add_page()
    pdf.accent_bar()
    pdf.page_header("03 — Request a quote · اطلب مقايسة")

    pdf.set_fill_color(*NAVY)
    pdf.rect(14, 28, 182, 95, style="F")

    pdf.set_xy(22, 36)
    pdf.set_font("Noto", "B", 18)
    pdf.set_text_color(*WHITE)
    pdf.cell(166, 8, "Request a dual-tier quote")

    pdf.set_xy(22, 48)
    pdf.set_font("NotoAr", "B", 14)
    pdf.cell(166, 7, "اطلب مقايسة بالفئتين", align=Align.R)

    pdf.set_xy(22, 60)
    pdf.set_font("Noto", "", 9)
    pdf.set_text_color(210, 218, 226)
    pdf.multi_cell(
        166,
        5,
        "Share the panel type and motor size — we return Economic and Premium "
        "options with genuine components matched to your budget.",
    )

    pdf.set_xy(22, 76)
    pdf.set_font("NotoAr", "", 9)
    pdf.multi_cell(
        166,
        5.5,
        "أرسل نوع اللوحة وقدرة المحرك — نرد بمقايسة اقتصادي وممتاز بمكونات أصلية حسب الميزانية.",
        align=Align.R,
    )

    contacts = [
        ("PHONE", "0115 580 4733"),
        ("WHATSAPP", "+20 115 580 4733"),
        ("EMAIL", "sayedhany975@gmail.com"),
        ("WORKSHOP", "Gesr El Suez, Cairo"),
    ]
    for i, (label, value) in enumerate(contacts):
        col = i % 2
        row = i // 2
        x = 22 + col * 85
        y = 96 + row * 12
        pdf.set_xy(x, y)
        pdf.set_font("Noto", "B", 7)
        pdf.set_text_color(*ORANGE)
        pdf.cell(80, 4, label)
        pdf.set_xy(x, y + 4)
        pdf.set_font("Noto", "B", 10)
        pdf.set_text_color(*WHITE)
        pdf.cell(80, 5, value)

    # Disclaimer
    pdf.set_fill_color(*SLATE)
    pdf.rect(14, 138, 182, 48, style="F")
    pdf.set_xy(20, 143)
    pdf.set_font("Noto", "B", 9)
    pdf.set_text_color(*NAVY)
    pdf.cell(170, 5, "Price disclaimer · تنويه الأسعار")
    pdf.set_xy(20, 151)
    pdf.set_font("Noto", "", 8)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        170,
        4,
        "Ranges are indicative starting bands (often Tier 2 / common ratings). "
        "Enclosure size, amperage, brand tier, and site options change the final price. "
        "Dual-tier quotes on request.",
    )
    pdf.set_xy(20, 168)
    pdf.set_font("NotoAr", "", 8)
    pdf.multi_cell(
        170,
        4.5,
        "الأسعار استرشادية لبدايات شائعة (غالبًا الفئة الثانية / قدرات معتادة). "
        "حجم الحاوية والأمبير وفئة الماركات وخيارات الموقع تغيّر السعر النهائي.",
        align=Align.R,
    )

    pdf.set_xy(14, 200)
    pdf.set_font("Noto", "", 9)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        182,
        5,
        "Serving Greater Cairo & industrial zones — El Obour, 10th of Ramadan, "
        "Gesr El Suez, El Salam, Ismailia Desert Road.",
    )
    pdf.set_xy(14, 214)
    pdf.set_font("NotoAr", "", 9)
    pdf.multi_cell(
        182,
        5,
        "خدمة القاهرة الكبرى والمناطق الصناعية — العبور، العاشر من رمضان، جسر السويس، السلام، طريق الإسماعيلية الصحراوي.",
        align=Align.R,
    )

    pdf.page_footer(
        "© Rashed Electrical & Control Systems · All rights reserved",
        "5 / 5",
    )


def main() -> None:
    ensure_fonts()
    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = CatalogPDF()
    draw_cover(pdf)
    draw_solutions(pdf)
    draw_products_pages(pdf)
    draw_cta(pdf)
    pdf.output(str(OUT))
    print(f"Wrote {OUT} ({OUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
