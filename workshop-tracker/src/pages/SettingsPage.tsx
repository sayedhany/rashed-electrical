import { useState, type ChangeEvent } from "react";
import {
  CheckCircle2,
  Database,
  Download,
  RefreshCw,
  RotateCcw,
  Upload,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";

export function SettingsPage() {
  const {
    mode,
    customers,
    suppliers,
    inquiries,
    workOrders,
    exportJsonBackup,
    importJsonBackup,
    resetLocalDemoData,
    refresh,
  } = useAppData();

  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await importJsonBackup(file);
    setFeedback(res.message);
    e.target.value = "";
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F233C]">الإعدادات وربط Supabase</h1>
        <p className="text-sm text-[#5A6B7D]">
          إدارة الاتصال بقاعدة البيانات، النسخ الاحتياطي، وتجهيز التوسع للفريق.
        </p>
      </div>

      {/* Status Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                mode === "supabase"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              <Database className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F233C]">
                {mode === "supabase"
                  ? "متصل بقاعدة بيانات Supabase"
                  : "يعمل الآن في الوضع المحلي (Local Storage)"}
              </div>
              <div className="text-xs text-[#5A6B7D]">
                {customers.length} عميل • {suppliers.length} مورد • {inquiries.length} طلب • {workOrders.length} أمر شغل
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void refresh()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            تحديث
          </button>
        </div>
      </section>

      {/* Supabase Setup Steps */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <h2 className="text-base font-bold text-[#0F233C]">
          خطوات تفعيل Supabase (مزامنة الموبايل + اللابتوب مجاناً)
        </h2>
        <ol className="space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
          <li>
            اعمل مشروع جديد مجاني على{" "}
            <a
              href="https://supabase.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#F26522] underline"
            >
              supabase.com
            </a>
            .
          </li>
          <li>
            افتح <strong>SQL Editor</strong> وشغّل محتوى ملف{" "}
            <code className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              workshop-tracker/supabase/schema.sql
            </code>{" "}
            لإنشاء الجداول والصلاحيات و Bucket المرفقات.
          </li>
          <li>
            بعدها شغّل محتوى ملف{" "}
            <code className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              workshop-tracker/supabase/seed.sql
            </code>{" "}
            لاستيراد الـ 113 عميل B2B والـ 46 مورد أوتوماتيك.
          </li>
          <li>
            انسخ <code className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-xs">Project URL</code> و{" "}
            <code className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-xs">anon public key</code>{" "}
            في ملف{" "}
            <code className="ltr-num rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              workshop-tracker/.env.local
            </code>{" "}
            (موجود مثال في <code className="ltr-num text-xs">.env.example</code>) أو في Environment Variables على Vercel.
          </li>
          <li>
            أول حساب تعمله في شاشة الدخول بياخد صلاحية <strong>مالك (owner)</strong> أوتوماتيك، وأي حساب فني تضيفه بعدين ياخد صلاحية <strong>فني ورشة (technician)</strong> لحد ما تعدّل دوره.
          </li>
        </ol>
      </section>

      {/* Backup & Reset */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <h2 className="text-base font-bold text-[#0F233C]">النسخ الاحتياطي والبيانات</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={exportJsonBackup}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F233C] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#193456] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            تحميل نسخة احتياطية JSON
          </button>

          <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0F233C] hover:bg-slate-50 cursor-pointer">
            <Upload className="h-4 w-4" />
            استعادة نسخة JSON
            <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
          </label>

          {mode === "local" && (
            <button
              type="button"
              onClick={() => {
                if (confirm("إعادة ضبط البيانات المحلية إلى الداتا الأساسية لـ SH؟")) {
                  resetLocalDemoData();
                  setFeedback("تمت إعادة ضبط البيانات المحلية بنجاح.");
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              إعادة البيانات التجريبية
            </button>
          )}
        </div>

        {feedback && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4" />
            {feedback}
          </div>
        )}
      </section>
    </div>
  );
}
