# SH Workshop Tracker — نظام تتبع الورشة وعروض الأسعار

تطبيق **React + Vite + TypeScript + Tailwind CSS** مستقل (Mobile-first & RTL) لإدارة وتتبع شغل **SH للأنظمة الكهربائية والتحكم** من أول رسالة واتساب وعرض السعر لحد التصنيع والفحص والتسليم والضمان والتحصيل.

مفصول تماماً عن موقع التسويق الرئيسي (`Next.js`) وتقدر تنقله كريبو مستقل أو تنشره على Vercel في أي وقت.

## التشغيل المحلي

```bash
cd workshop-tracker
pnpm install
pnpm dev
```

يعمل التطبيق فوراً في **الوضع المحلي (`localStorage`)** مع بيانات SH المستوردة جاهزة (113 عميل B2B + 46 مورد + أمثلة تجريبية مستوحاة من `quotations/`).

## ربط Supabase (مزامنة الموبايل واللابتوب + صلاحيات الفريق + تخزين الملفات)

1. أنشئ مشروعاً مجانياً على [Supabase](https://supabase.com).
2. افتح **SQL Editor** وشغّل ملف [`supabase/schema.sql`](./supabase/schema.sql).
3. بعده شغّل ملف [`supabase/seed.sql`](./supabase/seed.sql) لاستيراد الـ 113 عميل B2B والـ 46 مورد (بدون تكرار).
4. انسخ `.env.example` إلى `.env.local` وضع القيم:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

5. أعد تشغيل `pnpm dev` — أول حساب تنشئه يأخذ صلاحية `owner` أوتوماتيك، وأي حساب جديد بعده يأخذ `technician` (قابل للتعديل من جدول `profiles`).

## تحديث بيانات البذور (Seed)

إذا عدّلت ملفات CSV في الريبو الرئيسي (`branding/sales/sh_b2b_leads_tracker.csv` أو `docs/sh_suppliers_directory.csv`):

```bash
python3 scripts/generate_seed_data.py
```

## النشر المستقل على Vercel

- اختر Root Directory: `workshop-tracker`
- Framework Preset: `Vite`
- Build Command: `pnpm build`
- Output Directory: `dist`
- أضف متغيرات البيئة `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY` في إعدادات المشروع على Vercel.
