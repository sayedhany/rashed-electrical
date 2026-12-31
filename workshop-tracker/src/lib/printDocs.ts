import { amountToArabicTafqeet } from "@/lib/tafqeet";
import { formatDateAr, formatEgp } from "@/lib/format";
import {
  PANEL_TYPES,
  PROCUREMENT_STATUS_META,
  QC_CHECKLIST_ITEMS,
  WORK_ORDER_STAGES,
  type Inquiry,
  type Quotation,
  type WorkOrder,
} from "@/types/domain";

function escapeHtml(input: string | number | null | undefined): string {
  return String(input ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function openPrintWindow(html: string): void {
  const win = window.open("", "_blank", "width=900,height=1100");
  if (!win) {
    alert("برجاء السماح بالنوافذ المنبثقة (Pop-ups) للطباعة وحفظ PDF.");
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  window.setTimeout(() => {
    win.print();
  }, 350);
}

const SHARED_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Outfit:wght@500;700&display=swap');
  * { box-sizing: border-box; }
  body {
    font-family: 'Cairo', system-ui, sans-serif;
    color: #0F233C;
    background: #FFFFFF;
    margin: 0;
    padding: 24px;
    direction: rtl;
    font-size: 12px;
    line-height: 1.5;
  }
  .ltr { direction: ltr; unicode-bidi: isolate; font-family: 'Outfit', 'Cairo', sans-serif; font-variant-numeric: tabular-nums; }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0F233C;
    color: #FFFFFF;
    padding: 18px 22px;
    border-radius: 10px;
    border-bottom: 4px solid #F26522;
  }
  .brand { display: flex; align-items: center; gap: 12px; }
  .logo {
    width: 48px; height: 48px; border-radius: 8px;
    background: #F26522; color: #FFFFFF;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 22px;
  }
  .doc-meta { text-align: left; font-size: 11px; color: #CBD5E1; }
  .doc-title { font-size: 17px; font-weight: 800; color: #FFFFFF; margin-bottom: 2px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
  .box { border: 1px solid #CBD5E1; border-radius: 8px; padding: 10px 14px; background: #F4F6F9; }
  .box h3 { margin: 0 0 6px; font-size: 12px; color: #0F233C; border-bottom: 1px solid #CBD5E1; padding-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 11.5px; }
  th { background: #0F233C; color: #FFFFFF; padding: 8px; text-align: right; font-weight: 700; }
  td { border-bottom: 1px solid #E2E8F0; padding: 7px 8px; vertical-align: top; }
  tr:nth-child(even) td { background: #F8FAFC; }
  .totals {
    margin-top: 14px;
    margin-right: auto;
    width: 320px;
    border: 1px solid #0F233C;
    border-radius: 8px;
    overflow: hidden;
  }
  .totals-row { display: flex; justify-content: space-between; padding: 7px 12px; border-bottom: 1px solid #E2E8F0; }
  .totals-row.grand { background: #0F233C; color: #FFFFFF; font-weight: 800; font-size: 14px; border-bottom: none; }
  .tafqeet {
    margin-top: 10px;
    padding: 8px 12px;
    background: #FFF7ED;
    border: 1px solid #F26522;
    border-radius: 8px;
    font-weight: 700;
    font-size: 11.5px;
    color: #0F233C;
  }
  .terms { margin-top: 16px; border: 1px solid #E2E8F0; border-radius: 8px; padding: 10px 14px; font-size: 11px; }
  .terms ul { margin: 4px 0 0; padding-right: 18px; }
  .footer {
    margin-top: 20px;
    padding-top: 10px;
    border-top: 2px solid #F26522;
    display: flex;
    justify-content: space-between;
    font-size: 10.5px;
    color: #475569;
  }
  .qc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
  .qc-item { border: 1px solid #CBD5E1; border-radius: 6px; padding: 6px 10px; font-size: 11px; }
  @media print {
    body { padding: 0; }
    @page { size: A4; margin: 12mm; }
  }
`;

export function printQuotationPdf(inquiry: Inquiry, q: Quotation): void {
  const baseExVat = q.vat_included
    ? Math.round(Number(q.selected_price_egp || 0) / 1.14)
    : Math.round(Number(q.selected_price_egp || 0));
  const vatAmount = Math.round(baseExVat * 0.14);
  const grandInclVat = q.vat_included
    ? Math.round(Number(q.selected_price_egp || 0))
    : baseExVat + vatAmount;

  const bom = q.bom_items ?? [];
  const hasBom = bom.length > 0;

  const rowsHtml = hasBom
    ? bom
        .map(
          (item, i) => `
          <tr>
            <td class="ltr">${i + 1}</td>
            <td><strong>${escapeHtml(item.name)}</strong>${
              item.spec ? `<div style="color:#64748B;font-size:10px">${escapeHtml(item.spec)}</div>` : ""
            }</td>
            <td>${escapeHtml(item.brand_series || "—")}</td>
            <td>${escapeHtml(item.unit || "قطعة")}</td>
            <td class="ltr">${item.qty}</td>
          </tr>`,
        )
        .join("")
    : `
      <tr>
        <td class="ltr">1</td>
        <td><strong>${escapeHtml(q.title)}</strong><div style="color:#64748B;font-size:10px">${escapeHtml(
          PANEL_TYPES[inquiry.panel_type],
        )} ${inquiry.power_rating ? `— ${escapeHtml(inquiry.power_rating)}` : ""}</div></td>
        <td>${inquiry.tier_preference === "tier1" ? "Tier 1 (Schneider/ABB/Siemens)" : inquiry.tier_preference === "tier2" ? "Tier 2 (LS/CHINT/Delta)" : "فئة معتمدة حسب الاختيار"}</td>
        <td>لوحة</td>
        <td class="ltr">1</td>
      </tr>`;

  const html = `<!doctype html>
  <html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(q.quote_number)}-${escapeHtml(q.revision)} | SH Electrical</title>
    <style>${SHARED_CSS}</style>
  </head>
  <body>
    <div class="header">
      <div class="brand">
        <div class="logo">SH</div>
        <div>
          <div style="font-size:16px;font-weight:800">SH للأنظمة الكهربائية والتحكم</div>
          <div style="font-size:11px;color:#CBD5E1">تجميع لوحات التوزيع والتحكم • ATS • VFD • PLC • BMS • Fire • PFC</div>
        </div>
      </div>
      <div class="doc-meta">
        <div class="doc-title">عرض سعر فني ومالي</div>
        <div>رقم العرض: <strong class="ltr">${escapeHtml(q.quote_number)} (${escapeHtml(q.revision)})</strong></div>
        <div>التاريخ: ${escapeHtml(formatDateAr(q.sent_at || new Date().toISOString()))}</div>
        <div>الصلاحية: ${q.valid_days || 7} أيام من تاريخ الإصدار</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="box">
        <h3>بيانات العميل</h3>
        <div><strong>العميل / المهندس:</strong> ${escapeHtml(inquiry.customer_name)}</div>
        ${inquiry.company_name ? `<div><strong>الشركة:</strong> ${escapeHtml(inquiry.company_name)}</div>` : ""}
        <div><strong>الهاتف / واتساب:</strong> <span class="ltr">${escapeHtml(inquiry.phone_whatsapp || "—")}</span></div>
        ${inquiry.area ? `<div><strong>المنطقة:</strong> ${escapeHtml(inquiry.area)}</div>` : ""}
      </div>
      <div class="box">
        <h3>ملخص العرض والمقارنة</h3>
        <div><strong>المشروع:</strong> ${escapeHtml(q.title)}</div>
        <div><strong>نوع اللوحة:</strong> ${escapeHtml(PANEL_TYPES[inquiry.panel_type])}</div>
        ${q.tier2_price_egp ? `<div><strong>الفئة الاقتصادية (Tier 2):</strong> <span class="ltr">${escapeHtml(formatEgp(q.tier2_price_egp))}</span></div>` : ""}
        ${q.tier1_price_egp ? `<div><strong>الفئة الممتازة (Tier 1):</strong> <span class="ltr">${escapeHtml(formatEgp(q.tier1_price_egp))}</span></div>` : ""}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:40px">#</th>
          <th>البند / التوصيف الفني</th>
          <th>الماركة / الفئة</th>
          <th>الوحدة</th>
          <th style="width:65px">الكمية</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
        ${
          q.copper_spec
            ? `<tr>
                <td class="ltr">${bom.length + 1}</td>
                <td><strong>بارات نحاس أحمر C110 مصنّعة ومعزولة</strong> (${q.copper_spec.width_mm}×${q.copper_spec.thickness_mm} مم، طول ${q.copper_spec.length_m} م × ${q.copper_spec.qty})</td>
                <td>نحاس C110</td>
                <td>كجم</td>
                <td class="ltr">${q.copper_spec.weight_kg.toFixed(2)}</td>
              </tr>`
            : ""
        }
        <tr>
          <td class="ltr">${bom.length + (q.copper_spec ? 2 : 1)}</td>
          <td><strong>التجميع الهندسي، ترقيم الأسلاك، الترامل، مخطط As-Built، وفحص الجودة (Continuity / Megger)</strong></td>
          <td>معيار SH</td>
          <td>مقطوعية</td>
          <td class="ltr">1</td>
        </tr>
      </tbody>
    </table>

    <div class="totals">
      <div class="totals-row">
        <span>القيمة قبل الضريبة (Excl. VAT)</span>
        <strong class="ltr">${escapeHtml(formatEgp(baseExVat))}</strong>
      </div>
      <div class="totals-row">
        <span>ضريبة القيمة المضافة 14% (اختياري بفاتورة)</span>
        <span class="ltr">${escapeHtml(formatEgp(vatAmount))}</span>
      </div>
      <div class="totals-row grand">
        <span>الإجمالي شامل الضريبة</span>
        <span class="ltr">${escapeHtml(formatEgp(grandInclVat))}</span>
      </div>
    </div>

    <div class="tafqeet">
      المبلغ المعتمد (${q.vat_included ? "شامل الضريبة" : "غير شامل الضريبة 14%"}): ${escapeHtml(
        amountToArabicTafqeet(q.vat_included ? grandInclVat : baseExVat),
      )}
    </div>

    <div class="terms">
      <strong>الشروط والملاحظات العامة:</strong>
      <ul>
        <li>مدة صلاحية العرض ${q.valid_days || 7} أيام نظراً لتغيرات أسعار القواطع والنحاس في السوق المصري.</li>
        <li>شروط الدفع: 50% دفعة تعميد عند التعاقد، و50% عند الاستلام بعد الفحص في الورشة.</li>
        <li>اللوحة شاملة ضمان تجميع لمدة سنة واحدة ضد عيوب الصناعة ومخطط As-Built داخل جيب الباب.</li>
        ${q.notes ? `<li>${escapeHtml(q.notes)}</li>` : ""}
      </ul>
    </div>

    <div class="footer">
      <div><strong>SH Electrical &amp; Control Systems</strong> — جسر السويس، القاهرة الكبرى</div>
      <div class="ltr">0115 580 4733 • sayedhany975@gmail.com • shh-electrical.vercel.app/ar/</div>
    </div>
  </body>
  </html>`;

  openPrintWindow(html);
}

export function printWorkOrderJobCard(wo: WorkOrder): void {
  const stageMeta = WORK_ORDER_STAGES.find((s) => s.id === wo.stage);
  const bom = wo.bom_items ?? [];
  const proc = wo.procurement_items ?? [];

  const html = `<!doctype html>
  <html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <title>بطاقة تشغيل ${escapeHtml(wo.wo_number)} | SH Workshop</title>
    <style>${SHARED_CSS}</style>
  </head>
  <body>
    <div class="header">
      <div class="brand">
        <div class="logo">SH</div>
        <div>
          <div style="font-size:16px;font-weight:800">بطاقة أمر تشغيل للورشة (Workshop Job Card)</div>
          <div style="font-size:11px;color:#CBD5E1">نسخة فنية داخلية — بدون أسعار بيع</div>
        </div>
      </div>
      <div class="doc-meta">
        <div class="doc-title ltr">${escapeHtml(wo.wo_number)}</div>
        <div>المرحلة: <strong>${escapeHtml(stageMeta ? `${stageMeta.step}. ${stageMeta.label}` : wo.stage)}</strong></div>
        <div>معاد التسليم: <strong>${escapeHtml(formatDateAr(wo.due_date))}</strong></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="box">
        <h3>بيانات اللوحة والعميل</h3>
        <div><strong>اسم اللوحة:</strong> ${escapeHtml(wo.panel_title)}</div>
        <div><strong>النوع:</strong> ${escapeHtml(PANEL_TYPES[wo.panel_type])} • الكمية: <strong class="ltr">${wo.quantity}</strong></div>
        <div><strong>العميل:</strong> ${escapeHtml(wo.customer_name)} ${wo.company_name ? `(${escapeHtml(wo.company_name)})` : ""}</div>
      </div>
      <div class="box">
        <h3>مسؤولية التنفيذ</h3>
        <div><strong>المسؤول / الفني:</strong> ${escapeHtml(wo.assigned_to || "—")}</div>
        <div><strong>تاريخ الفتح:</strong> ${escapeHtml(formatDateAr(wo.created_at))}</div>
        <div><strong>ملاحظات الورشة:</strong> ${escapeHtml(wo.notes || "—")}</div>
      </div>
    </div>

    ${
      bom.length > 0
        ? `
      <h3 style="margin:14px 0 0;font-size:13px">قائمة الخامات والمكونات (BOM Checklist)</h3>
      <table>
        <thead>
          <tr>
            <th style="width:36px">تم</th>
            <th>الصنف / التوصيف</th>
            <th>الماركة</th>
            <th style="width:65px">المطلوب</th>
            <th style="width:65px">المصروف</th>
          </tr>
        </thead>
        <tbody>
          ${bom
            .map(
              (item) => `
              <tr>
                <td style="text-align:center;font-size:14px">${(item.issued_qty ?? 0) >= item.qty ? "☑" : "☐"}</td>
                <td><strong>${escapeHtml(item.name)}</strong>${item.spec ? ` — ${escapeHtml(item.spec)}` : ""}</td>
                <td>${escapeHtml(item.brand_series || "—")}</td>
                <td class="ltr">${item.qty} ${escapeHtml(item.unit)}</td>
                <td class="ltr">${item.issued_qty ?? 0}</td>
              </tr>`,
            )
            .join("")}
        </tbody>
      </table>`
        : ""
    }

    ${
      proc.length > 0
        ? `
      <h3 style="margin:14px 0 0;font-size:13px">حالة المشتريات والنواقص</h3>
      <table>
        <thead>
          <tr>
            <th>الصنف</th>
            <th>المورد</th>
            <th style="width:100px">الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${proc
            .map(
              (p) => `
              <tr>
                <td><strong>${escapeHtml(p.name)}</strong></td>
                <td>${escapeHtml(p.supplier_name || "—")}</td>
                <td>${escapeHtml(PROCUREMENT_STATUS_META[p.status].label)}</td>
              </tr>`,
            )
            .join("")}
        </tbody>
      </table>`
        : ""
    }

    <h3 style="margin:14px 0 4px;font-size:13px">قائمة فحص الجودة قبل التسليم (SH QC Checklist)</h3>
    <div class="qc-grid">
      ${QC_CHECKLIST_ITEMS.map(
        (c) => `<div class="qc-item">${wo.qc_checklist[c.key] ? "☑" : "☐"} &nbsp;${escapeHtml(c.label)}</div>`,
      ).join("")}
    </div>

    <div class="grid-2" style="margin-top:26px">
      <div class="box"><strong>توقيع فني التجميع:</strong> ____________________</div>
      <div class="box"><strong>اعتماد الفحص والتسليم (SH):</strong> ____________________</div>
    </div>

    <div class="footer">
      <div>ورشة SH للأنظمة الكهربائية والتحكم — جسر السويس</div>
      <div class="ltr">${escapeHtml(wo.wo_number)} • Printed ${new Date().toLocaleDateString("en-GB")}</div>
    </div>
  </body>
  </html>`;

  openPrintWindow(html);
}
