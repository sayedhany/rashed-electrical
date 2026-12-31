#!/usr/bin/env python3
"""Generate deterministic seedData.ts, supabase/seed.sql, and supabase/seed_components.sql from SH CSV files."""

from __future__ import annotations

import csv
import datetime as dt
import json
import uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO_ROOT = ROOT.parent

LEADS_CSV = REPO_ROOT / "branding" / "sales" / "sh_b2b_leads_tracker.csv"
SUPPLIERS_CSV = REPO_ROOT / "docs" / "sh_suppliers_directory.csv"
COMPONENTS_CSV = REPO_ROOT / "docs" / "sh_components_pricing.csv"
OUT_TS = ROOT / "src" / "data" / "seedData.ts"
OUT_SQL = ROOT / "supabase" / "seed.sql"
OUT_COMPONENTS_SQL = ROOT / "supabase" / "seed_components.sql"

NAMESPACE = uuid.UUID("7f3b9c12-4a8e-4d5e-b2c1-8a9e6f0d1234")


def det_uuid(prefix: str, key: str) -> str:
    return str(uuid.uuid5(NAMESPACE, f"{prefix}:{key}"))


def clean(val: str | None) -> str:
    return (val or "").strip()


def to_num(val: str | None) -> float:
    s = clean(val).replace(",", "")
    if not s:
        return 0.0
    try:
        return float(s)
    except ValueError:
        return 0.0


def sql_str(val: str | None) -> str:
    s = clean(val).replace("'", "''")
    return f"'{s}'"


def load_customers() -> list[dict]:
    rows: list[dict] = []
    with LEADS_CSV.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for idx, r in enumerate(reader, start=1):
            company = clean(r.get("Company_Name"))
            if not company:
                continue
            rows.append(
                {
                    "id": det_uuid("customer", f"{idx}:{company}"),
                    "name": clean(r.get("Decision_Maker")) or company,
                    "company_name": company,
                    "phone_whatsapp": clean(r.get("Phone_WhatsApp")),
                    "email": clean(r.get("Email")),
                    "area": clean(r.get("Area")),
                    "sector": clean(r.get("Sector")),
                    "priority": clean(r.get("Priority")) or "Tier 1 - High B2B",
                    "decision_maker": clean(r.get("Decision_Maker")),
                    "address_note": clean(r.get("Address_or_Note")),
                    "target_products": clean(r.get("SH_Products_to_Pitch")),
                    "outreach_status": clean(r.get("Outreach_Status")) or "لم يبدأ",
                    "next_followup_at": clean(r.get("Next_Followup")) or None,
                    "notes": clean(r.get("Website")),
                }
            )
    return rows


def load_suppliers() -> list[dict]:
    rows: list[dict] = []
    with SUPPLIERS_CSV.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for idx, r in enumerate(reader, start=1):
            name = clean(r.get("Supplier_Name"))
            if not name:
                continue
            rows.append(
                {
                    "id": det_uuid("supplier", f"{idx}:{name}"),
                    "name": name,
                    "category": clean(r.get("Category")),
                    "subcategory": clean(r.get("Subcategory")),
                    "brands_or_items": clean(r.get("Brands_or_Items")),
                    "area": clean(r.get("Area")),
                    "phone_whatsapp": clean(r.get("Phone_WhatsApp")),
                    "email": clean(r.get("Email")),
                    "website": clean(r.get("Website")),
                    "address": clean(r.get("Address")),
                    "used_for_products": clean(r.get("Used_For_Products")),
                    "notes": clean(r.get("Notes")),
                }
            )
    return rows


def default_min_stock(name_en: str, name_ar: str) -> int:
    key = f"{name_en} {name_ar}".lower()
    if any(
        token in key
        for token in [
            "mcb 1p",
            "din terminal",
            "slotted pvc duct",
            "din rail",
            "pushbutton",
            "consumables kit",
        ]
    ):
        return 5
    return 0


def load_components() -> list[dict]:
    rows: list[dict] = []
    with COMPONENTS_CSV.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for idx, r in enumerate(reader, start=1):
            name_ar = clean(r.get("Component_AR"))
            name_en = clean(r.get("Component_EN"))
            if not name_ar and not name_en:
                continue
            brand = clean(r.get("Brand_Series"))
            spec = clean(r.get("Rating_Spec"))
            p_min = to_num(r.get("Price_Min_EGP"))
            p_max = to_num(r.get("Price_Max_EGP"))
            p_mid = to_num(r.get("Typical_Mid_EGP")) or (
                round((p_min + p_max) / 2, 2) if (p_min or p_max) else 0
            )
            rows.append(
                {
                    "id": det_uuid("component", f"{idx}:{name_en}:{brand}:{spec}"),
                    "category": clean(r.get("Category")),
                    "name_ar": name_ar,
                    "name_en": name_en,
                    "rating_spec": spec,
                    "tier": clean(r.get("Tier")) or "مشترك (Shared)",
                    "brand_series": brand,
                    "unit": clean(r.get("Unit")) or "قطعة",
                    "price_min_egp": p_min,
                    "price_max_egp": p_max,
                    "typical_price_egp": p_mid,
                    "stock_qty": 0,
                    "min_stock_qty": default_min_stock(name_en, name_ar),
                    "location_bin": "",
                    "used_for_panels": clean(r.get("Used_For_Panels")),
                    "notes": clean(r.get("Notes")),
                }
            )
    return rows


def build_sample_records(today: dt.date) -> dict:
    def d(offset: int) -> str:
        return (today + dt.timedelta(days=offset)).isoformat()

    def ts(offset: int, hour: int = 11) -> str:
        base = dt.datetime.combine(today + dt.timedelta(days=offset), dt.time(hour, 0))
        return base.isoformat() + "+02:00"

    inq1 = det_uuid("inquiry", "SH-INQ-2026-001")
    inq2 = det_uuid("inquiry", "SH-INQ-2026-002")
    inq3 = det_uuid("inquiry", "SH-INQ-2026-003")
    inq4 = det_uuid("inquiry", "SH-INQ-2026-004")
    inq5 = det_uuid("inquiry", "SH-INQ-2026-005")

    qt1_r0 = det_uuid("quotation", "SH-QT-2026-HP-HTR-01-R0")
    qt1_r2 = det_uuid("quotation", "SH-QT-2026-HP-HTR-01-R2")
    qt2 = det_uuid("quotation", "SH-QT-2026-ATS25-InfraTech")
    qt3 = det_uuid("quotation", "SH-QT-2026-MDB250-ABB")
    qt4 = det_uuid("quotation", "SH-QT-2026-HRC400-Eco")
    qt5 = det_uuid("quotation", "SH-QT-2026-MDB2000-ABB-49Panels")

    wo1 = det_uuid("work_order", "SH-WO-2026-001")
    wo2 = det_uuid("work_order", "SH-WO-2026-002")

    inquiries = [
        {
            "id": inq1,
            "code": "SH-INQ-2026-001",
            "customer_id": None,
            "customer_name": "م. محمود — مكبس هيدروليك",
            "company_name": "ورشة تصنيع مكابس",
            "phone_whatsapp": "01000000001",
            "area": "جسر السويس",
            "source": "whatsapp",
            "panel_type": "plc",
            "power_rating": "30 kW / سخانات",
            "tier_preference": "both",
            "stage": "approved",
            "next_followup_at": None,
            "estimated_value_egp": 78500,
            "notes": "لوحة تحكم مكبس هيدروليك مع دوائر سخانات — تم التعميد على نسخة R2 (نموذج تجريبي من عروض quotations/).",
            "attachments": [],
            "assigned_to": "السيد هاني",
            "created_at": ts(-9),
            "updated_at": ts(-2),
        },
        {
            "id": inq2,
            "code": "SH-INQ-2026-002",
            "customer_id": None,
            "customer_name": "InfraTech — لوحة ATS 25A",
            "company_name": "InfraTech",
            "phone_whatsapp": "01000000002",
            "area": "العبور",
            "source": "whatsapp",
            "panel_type": "ats",
            "power_rating": "25 A",
            "tier_preference": "tier2",
            "stage": "approved",
            "next_followup_at": None,
            "estimated_value_egp": 24500,
            "notes": "لوحة ATS 25A مع إنترلوك كهربائي وميكانيكي وAs-Built (نموذج تجريبي مستوحى من SH-QT-2026-ATS25-InfraTech.pdf).",
            "attachments": [],
            "assigned_to": "السيد هاني",
            "created_at": ts(-14),
            "updated_at": ts(-5),
        },
        {
            "id": inq3,
            "code": "SH-INQ-2026-003",
            "customer_id": None,
            "customer_name": "مقاولات كهرباء — لوحة MDB 250A",
            "company_name": "مشروع تجاري العاشر",
            "phone_whatsapp": "01000000003",
            "area": "العاشر من رمضان",
            "source": "whatsapp",
            "panel_type": "distribution",
            "power_rating": "250 A",
            "tier_preference": "tier1",
            "stage": "quote_sent",
            "next_followup_at": d(-1),
            "estimated_value_egp": 94000,
            "notes": "بانتظار رد العميل على عرض MDB 250A قاطع رئيسي ABB Tmax (نموذج متابعة متأخرة يوم واحد).",
            "attachments": [],
            "assigned_to": "السيد هاني",
            "created_at": ts(-5),
            "updated_at": ts(-3),
        },
        {
            "id": inq4,
            "code": "SH-INQ-2026-004",
            "customer_id": None,
            "customer_name": "صيانة مصنع — كوفريه HRC 400A",
            "company_name": "مصنع صناعات غذائية",
            "phone_whatsapp": "01000000004",
            "area": "6 أكتوبر",
            "source": "phone",
            "panel_type": "distribution",
            "power_rating": "400 A",
            "tier_preference": "tier2",
            "stage": "follow_up",
            "next_followup_at": d(0),
            "estimated_value_egp": 36000,
            "notes": "طلب تسعير اقتصادي لكوفريه 400A HRC — العميل طلب مقارنة مع قاطع MCCB قبل التأكيد.",
            "attachments": [],
            "assigned_to": "السيد هاني",
            "created_at": ts(-4),
            "updated_at": ts(-1),
        },
        {
            "id": inq5,
            "code": "SH-INQ-2026-005",
            "customer_id": None,
            "customer_name": "مقاول رئيسي — 49 لوحة وموزع MDB 2000A",
            "company_name": "حزمة مشروع ABB",
            "phone_whatsapp": "01000000005",
            "area": "القاهرة الكبرى",
            "source": "referral",
            "panel_type": "distribution",
            "power_rating": "2000 A",
            "tier_preference": "tier1",
            "stage": "quoting",
            "next_followup_at": d(1),
            "estimated_value_egp": 1450000,
            "notes": "مراجعة تسعير الموزعين وخصومات Panel Builder للكمية قبل إرسال النسخة النهائية.",
            "attachments": [],
            "assigned_to": "السيد هاني",
            "created_at": ts(-2),
            "updated_at": ts(-1),
        },
    ]

    quotations = [
        {
            "id": qt1_r0,
            "inquiry_id": inq1,
            "quote_number": "SH-QT-2026-HP-HTR-01",
            "revision": "R0",
            "title": "لوحة تحكم مكبس هيدروليك + سخانات (مسودة أولى)",
            "tier1_price_egp": 98000,
            "tier2_price_egp": 74000,
            "selected_price_egp": 74000,
            "estimated_cost_egp": 61000,
            "vat_included": False,
            "sent_at": d(-8),
            "valid_days": 7,
            "status": "superseded",
            "pdf_url": "SH-QT-2026-HP-HTR-01.pdf",
            "notes": "العميل طلب تعديل دوائر السخانات وإضافة تحكم حرارة.",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 0,
            "consumables_pct": 6,
            "labor_cost_egp": 0,
            "created_at": ts(-8),
        },
        {
            "id": qt1_r2,
            "inquiry_id": inq1,
            "quote_number": "SH-QT-2026-HP-HTR-01",
            "revision": "R2",
            "title": "لوحة تحكم مكبس هيدروليك + سخانات (معتمد)",
            "tier1_price_egp": 102000,
            "tier2_price_egp": 78500,
            "selected_price_egp": 78500,
            "estimated_cost_egp": 63500,
            "vat_included": False,
            "sent_at": d(-5),
            "valid_days": 7,
            "status": "accepted",
            "pdf_url": "SH-QT-2026-HP-HTR-01-R2.pdf",
            "notes": "موافقة نهائية على الفئة الثانية (اقتصادية صناعية).",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 11500,
            "consumables_pct": 6,
            "labor_cost_egp": 5000,
            "created_at": ts(-5),
        },
        {
            "id": qt2,
            "inquiry_id": inq2,
            "quote_number": "SH-QT-2026-ATS25-InfraTech",
            "revision": "R0",
            "title": "لوحة تحويل أوتوماتيك ATS 25A",
            "tier1_price_egp": 31000,
            "tier2_price_egp": 24500,
            "selected_price_egp": 24500,
            "estimated_cost_egp": 19200,
            "vat_included": False,
            "sent_at": d(-12),
            "valid_days": 7,
            "status": "accepted",
            "pdf_url": "SH-QT-2026-ATS25-InfraTech.pdf",
            "notes": "شاملة مخطط As-Built ودليل الورشة.",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 2100,
            "consumables_pct": 6,
            "labor_cost_egp": 2500,
            "created_at": ts(-12),
        },
        {
            "id": qt3,
            "inquiry_id": inq3,
            "quote_number": "SH-QT-2026-MDB250-ABB",
            "revision": "R0",
            "title": "لوحة توزيع رئيسية MDB 250A — ABB",
            "tier1_price_egp": 94000,
            "tier2_price_egp": 69000,
            "selected_price_egp": 94000,
            "estimated_cost_egp": 78500,
            "vat_included": False,
            "sent_at": d(-3),
            "valid_days": 5,
            "status": "sent",
            "pdf_url": "SH-QT-2026-MDB250-ABB.pdf",
            "notes": "ساري لمدة 5 أيام لتقلب أسعار النحاس والقواطع.",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 18500,
            "consumables_pct": 6,
            "labor_cost_egp": 6000,
            "created_at": ts(-3),
        },
        {
            "id": qt4,
            "inquiry_id": inq4,
            "quote_number": "SH-QT-2026-HRC400-Eco",
            "revision": "R0",
            "title": "كوفريه توزيع اقتصادي HRC 400A",
            "tier1_price_egp": 48000,
            "tier2_price_egp": 36000,
            "selected_price_egp": 36000,
            "estimated_cost_egp": 29800,
            "vat_included": False,
            "sent_at": d(-2),
            "valid_days": 5,
            "status": "sent",
            "pdf_url": "SH-QT-2026-HRC400-Eco.pdf",
            "notes": "يشمل بارات نحاس معزولة وطبات كابلات.",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 4500,
            "consumables_pct": 6,
            "labor_cost_egp": 3500,
            "created_at": ts(-2),
        },
        {
            "id": qt5,
            "inquiry_id": inq5,
            "quote_number": "SH-QT-2026-MDB2000-ABB-49Panels",
            "revision": "R0",
            "title": "حزمة 49 لوحة توزيع + MDB 2000A ABB",
            "tier1_price_egp": 1450000,
            "tier2_price_egp": None,
            "selected_price_egp": 1450000,
            "estimated_cost_egp": 1240000,
            "vat_included": False,
            "sent_at": None,
            "valid_days": 7,
            "status": "draft",
            "pdf_url": "SH-QT-2026-MDB2000-ABB-49Panels.pdf",
            "notes": "بانتظار تأكيد عرض السعر الرسمي من موزع ABB.",
            "bom_items": [],
            "copper_spec": None,
            "enclosure_cost_egp": 0,
            "consumables_pct": 6,
            "labor_cost_egp": 0,
            "created_at": ts(-1),
        },
    ]

    work_orders = [
        {
            "id": wo1,
            "wo_number": "SH-WO-2026-001",
            "inquiry_id": inq1,
            "quotation_id": qt1_r2,
            "customer_id": None,
            "customer_name": "م. محمود — مكبس هيدروليك",
            "company_name": "ورشة تصنيع مكابس",
            "phone_whatsapp": "01000000001",
            "panel_title": "لوحة تحكم مكبس هيدروليك + سخانات (R2)",
            "panel_type": "plc",
            "quantity": 1,
            "stage": "wiring",
            "due_date": d(4),
            "delivered_at": None,
            "warranty_end_date": None,
            "contract_value_egp": 78500,
            "estimated_cost_egp": 63500,
            "assigned_to": "السيد هاني",
            "bom_items": [],
            "qc_checklist": {
                "continuity": False,
                "megger": False,
                "interlock": False,
                "phase_sequence": False,
                "wire_numbering": True,
                "as_built_printed": False,
                "photos_taken": False,
            },
            "procurement_items": [
                {
                    "id": det_uuid("proc", "wo1-1"),
                    "name": "صاج اللوحة + دهان إلكتروستاتيك",
                    "supplier_name": "ورش تشكيل الصاج والدهان (جسر السويس والحرفيين)",
                    "supplier_phone": "",
                    "status": "received",
                    "notes": "RAL 7035 مع مراوح تبريد",
                },
                {
                    "id": det_uuid("proc", "wo1-2"),
                    "name": "مكونات تحكم وكونتاكتورات + عدادات حرارة PID",
                    "supplier_name": "إنجاز أوتوميشن (Injaz Automation)",
                    "supplier_phone": "01124870777",
                    "status": "received",
                    "notes": "",
                },
                {
                    "id": det_uuid("proc", "wo1-3"),
                    "name": "أسلاك حراري + ترامل + أرقام سلك",
                    "supplier_name": "العربية للتجارة والتصنيع (جاكون - JACON)",
                    "supplier_phone": "01223262236",
                    "status": "ordered",
                    "notes": "ناقص لفة 2.5مم أحمر",
                },
            ],
            "photos": [],
            "notes": "بيانات تجريبية يمكنك تعديلها أو حذفها — راجع مطابقة ألوان الأسلاك لدوائر السخانات.",
            "created_at": ts(-4),
            "updated_at": ts(0, 9),
        },
        {
            "id": wo2,
            "wo_number": "SH-WO-2026-002",
            "inquiry_id": inq2,
            "quotation_id": qt2,
            "customer_id": None,
            "customer_name": "InfraTech — لوحة ATS 25A",
            "company_name": "InfraTech",
            "phone_whatsapp": "01000000002",
            "panel_title": "لوحة تحويل أوتوماتيك ATS 25A",
            "panel_type": "ats",
            "quantity": 1,
            "stage": "qc_testing",
            "due_date": d(1),
            "delivered_at": None,
            "warranty_end_date": None,
            "contract_value_egp": 24500,
            "estimated_cost_egp": 19200,
            "assigned_to": "السيد هاني",
            "bom_items": [],
            "qc_checklist": {
                "continuity": True,
                "megger": True,
                "interlock": True,
                "phase_sequence": True,
                "wire_numbering": True,
                "as_built_printed": False,
                "photos_taken": False,
            },
            "procurement_items": [
                {
                    "id": det_uuid("proc", "wo2-1"),
                    "name": "كونتاكتورات + إنترلوك ميكانيكي",
                    "supplier_name": "جرين باور للتوريدات الكهربائية",
                    "supplier_phone": "",
                    "status": "received",
                    "notes": "",
                },
                {
                    "id": det_uuid("proc", "wo2-2"),
                    "name": "وحدة تغذية 24VDC Mean Well",
                    "supplier_name": "شركة AGEC (المتطورة لتكنولوجيا الطاقة)",
                    "supplier_phone": "01002779233",
                    "status": "received",
                    "notes": "",
                },
            ],
            "photos": [],
            "notes": "متبقي طباعة الـ As-Built وتصوير اللوحة قبل الشحن للعبور.",
            "created_at": ts(-9),
            "updated_at": ts(0, 10),
        },
    ]

    payments = [
        {
            "id": det_uuid("payment", "wo1-dep"),
            "work_order_id": wo1,
            "label": "دفعة مقدمة 50%",
            "amount_egp": 39250,
            "paid_at": d(-4),
            "method": "instapay",
            "notes": "عربون بدء التصنيع",
            "created_at": ts(-4),
        },
        {
            "id": det_uuid("payment", "wo2-dep"),
            "work_order_id": wo2,
            "label": "دفعة مقدمة",
            "amount_egp": 15000,
            "paid_at": d(-9),
            "method": "bank_transfer",
            "notes": "",
            "created_at": ts(-9),
        },
    ]

    expenses = [
        {
            "id": det_uuid("expense", "wo1-1"),
            "work_order_id": wo1,
            "category": "enclosure",
            "supplier_name": "ورشة صاج جسر السويس",
            "description": "تفصيل صاج + دهان RAL 7035",
            "amount_egp": 11500,
            "spent_at": d(-3),
            "created_at": ts(-3),
        },
        {
            "id": det_uuid("expense", "wo1-2"),
            "work_order_id": wo1,
            "category": "components",
            "supplier_name": "إنجاز أوتوميشن",
            "description": "مكونات تحكم وكونتاكتورات PID",
            "amount_egp": 34800,
            "spent_at": d(-2),
            "created_at": ts(-2),
        },
        {
            "id": det_uuid("expense", "wo2-1"),
            "work_order_id": wo2,
            "category": "components",
            "supplier_name": "جرين باور + AGEC",
            "description": "كونتاكتورات وإنترلوك وMean Well",
            "amount_egp": 14600,
            "spent_at": d(-7),
            "created_at": ts(-7),
        },
        {
            "id": det_uuid("expense", "wo2-2"),
            "work_order_id": wo2,
            "category": "consumables",
            "supplier_name": "جاكون",
            "description": "سلك ودكت وترامل وأرقام",
            "amount_egp": 2400,
            "spent_at": d(-6),
            "created_at": ts(-6),
        },
    ]

    activities = [
        {
            "id": det_uuid("act", "1"),
            "entity_type": "inquiry",
            "entity_id": inq3,
            "kind": "quote",
            "summary": "تم إرسال عرض السعر SH-QT-2026-MDB250-ABB بقيمة 94,000 ج.م على الواتساب.",
            "created_at": ts(-3, 14),
        },
        {
            "id": det_uuid("act", "2"),
            "entity_type": "inquiry",
            "entity_id": inq4,
            "kind": "whatsapp",
            "summary": "العميل طلب مقارنة بين كوفريه HRC 400A وخيار MCCB 400A.",
            "created_at": ts(-1, 16),
        },
        {
            "id": det_uuid("act", "3"),
            "entity_type": "work_order",
            "entity_id": wo1,
            "kind": "stage_change",
            "summary": "تم نقل اللوحة إلى مرحلة: توصيل قوى وكنترول وترقيم.",
            "created_at": ts(0, 9),
        },
        {
            "id": det_uuid("act", "4"),
            "entity_type": "work_order",
            "entity_id": wo2,
            "kind": "qc",
            "summary": "تم اجتياز فحص Continuity وMegger والإنترلوك وتتابع الفازات.",
            "created_at": ts(0, 10),
        },
    ]

    team_members = [
        {
            "id": "e41b9d20-5c7e-4b3a-9f1a-123456789001",
            "name": "السيد هاني",
            "role": "owner",
            "phone": "0115 580 4733",
            "specialty": "تصميم وإشراف وتجميع لوحات",
            "daily_rate_egp": 0,
            "active": True,
            "created_at": ts(-30),
        }
    ]

    return {
        "inquiries": inquiries,
        "quotations": quotations,
        "workOrders": work_orders,
        "payments": payments,
        "expenses": expenses,
        "activities": activities,
        "teamMembers": team_members,
        "purchaseOrders": [],
        "overheadExpenses": [],
        "stockMovements": [],
    }


def write_ts(
    customers: list[dict],
    suppliers: list[dict],
    components: list[dict],
    samples: dict,
) -> None:
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    content = f"""// Auto-generated by scripts/generate_seed_data.py — do not edit manually.
import type {{
  Activity,
  ComponentItem,
  Customer,
  Inquiry,
  JobExpense,
  OverheadExpense,
  Payment,
  PurchaseOrder,
  Quotation,
  StockMovement,
  Supplier,
  TeamMember,
  WorkOrder,
}} from "@/types/domain";

export const SEED_CUSTOMERS: Customer[] = {json.dumps(customers, ensure_ascii=False, indent=2)};

export const SEED_SUPPLIERS: Supplier[] = {json.dumps(suppliers, ensure_ascii=False, indent=2)};

export const SEED_COMPONENTS: ComponentItem[] = {json.dumps(components, ensure_ascii=False, indent=2)};

export const SEED_INQUIRIES: Inquiry[] = {json.dumps(samples["inquiries"], ensure_ascii=False, indent=2)};

export const SEED_QUOTATIONS: Quotation[] = {json.dumps(samples["quotations"], ensure_ascii=False, indent=2)};

export const SEED_WORK_ORDERS: WorkOrder[] = {json.dumps(samples["workOrders"], ensure_ascii=False, indent=2)};

export const SEED_PAYMENTS: Payment[] = {json.dumps(samples["payments"], ensure_ascii=False, indent=2)};

export const SEED_EXPENSES: JobExpense[] = {json.dumps(samples["expenses"], ensure_ascii=False, indent=2)};

export const SEED_ACTIVITIES: Activity[] = {json.dumps(samples["activities"], ensure_ascii=False, indent=2)};

export const SEED_TEAM_MEMBERS: TeamMember[] = {json.dumps(samples["teamMembers"], ensure_ascii=False, indent=2)};

export const SEED_PURCHASE_ORDERS: PurchaseOrder[] = {json.dumps(samples["purchaseOrders"], ensure_ascii=False, indent=2)};

export const SEED_OVERHEAD_EXPENSES: OverheadExpense[] = {json.dumps(samples["overheadExpenses"], ensure_ascii=False, indent=2)};

export const SEED_STOCK_MOVEMENTS: StockMovement[] = {json.dumps(samples["stockMovements"], ensure_ascii=False, indent=2)};
"""
    OUT_TS.write_text(content, encoding="utf-8")


def write_sql(customers: list[dict], suppliers: list[dict]) -> None:
    OUT_SQL.parent.mkdir(parents=True, exist_ok=True)
    lines: list[str] = [
        "-- ============================================================================",
        "-- SH Workshop Management System — Idempotent Seed Data (Customers + Suppliers)",
        f"-- Generated from SH CSV files: {len(customers)} customers, {len(suppliers)} suppliers",
        "-- Run AFTER schema.sql in Supabase SQL Editor",
        "-- ============================================================================",
        "",
        "begin;",
        "",
    ]

    for c in customers:
        followup = sql_str(c["next_followup_at"]) if c["next_followup_at"] else "null"
        lines.append(
            "insert into public.customers "
            "(id, name, company_name, phone_whatsapp, email, area, sector, priority, decision_maker, address_note, target_products, outreach_status, next_followup_at, notes) "
            f"values ({sql_str(c['id'])}, {sql_str(c['name'])}, {sql_str(c['company_name'])}, {sql_str(c['phone_whatsapp'])}, "
            f"{sql_str(c['email'])}, {sql_str(c['area'])}, {sql_str(c['sector'])}, {sql_str(c['priority'])}, "
            f"{sql_str(c['decision_maker'])}, {sql_str(c['address_note'])}, {sql_str(c['target_products'])}, "
            f"{sql_str(c['outreach_status'])}, {followup}, {sql_str(c['notes'])}) "
            "on conflict (id) do nothing;"
        )

    lines.append("")

    for s in suppliers:
        lines.append(
            "insert into public.suppliers "
            "(id, name, category, subcategory, brands_or_items, area, phone_whatsapp, email, website, address, used_for_products, notes) "
            f"values ({sql_str(s['id'])}, {sql_str(s['name'])}, {sql_str(s['category'])}, {sql_str(s['subcategory'])}, "
            f"{sql_str(s['brands_or_items'])}, {sql_str(s['area'])}, {sql_str(s['phone_whatsapp'])}, {sql_str(s['email'])}, "
            f"{sql_str(s['website'])}, {sql_str(s['address'])}, {sql_str(s['used_for_products'])}, {sql_str(s['notes'])}) "
            "on conflict (id) do nothing;"
        )

    lines.extend(["", "commit;", ""])
    OUT_SQL.write_text("\n".join(lines), encoding="utf-8")


def write_components_sql(components: list[dict]) -> None:
    OUT_COMPONENTS_SQL.parent.mkdir(parents=True, exist_ok=True)
    lines: list[str] = [
        "-- ============================================================================",
        "-- SH Workshop Management System — Idempotent Components Catalog Seed",
        f"-- Generated from docs/sh_components_pricing.csv: {len(components)} components",
        "-- Run AFTER migration_v2_management.sql in Supabase SQL Editor",
        "-- ============================================================================",
        "",
        "begin;",
        "",
    ]

    for c in components:
        lines.append(
            "insert into public.components "
            "(id, category, name_ar, name_en, rating_spec, tier, brand_series, unit, price_min_egp, price_max_egp, typical_price_egp, stock_qty, min_stock_qty, location_bin, used_for_panels, notes) "
            f"values ({sql_str(c['id'])}, {sql_str(c['category'])}, {sql_str(c['name_ar'])}, {sql_str(c['name_en'])}, "
            f"{sql_str(c['rating_spec'])}, {sql_str(c['tier'])}, {sql_str(c['brand_series'])}, {sql_str(c['unit'])}, "
            f"{c['price_min_egp']}, {c['price_max_egp']}, {c['typical_price_egp']}, {c['stock_qty']}, {c['min_stock_qty']}, "
            f"{sql_str(c['location_bin'])}, {sql_str(c['used_for_panels'])}, {sql_str(c['notes'])}) "
            "on conflict (id) do nothing;"
        )

    lines.extend(["", "commit;", ""])
    OUT_COMPONENTS_SQL.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    customers = load_customers()
    suppliers = load_suppliers()
    components = load_components()
    today = dt.date.today()
    samples = build_sample_records(today)
    write_ts(customers, suppliers, components, samples)
    write_sql(customers, suppliers)
    write_components_sql(components)
    print(
        f"Generated seed data: {len(customers)} customers, {len(suppliers)} suppliers, "
        f"{len(components)} components, {len(samples['inquiries'])} sample inquiries, "
        f"{len(samples['workOrders'])} sample work orders."
    )


if __name__ == "__main__":
    main()
