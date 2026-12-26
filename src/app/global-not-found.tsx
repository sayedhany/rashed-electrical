import { Analytics } from "@/components/analytics";
import { cairo, outfit } from "@/lib/fonts";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Page Not Found | SH Electrical & Control Systems",
  description:
    "الصفحة غير موجودة — تصفح حلول اللوحات الكهربائية ومنتجات SH أو اطلب مقايسة الآن.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${outfit.variable} ${cairo.variable} h-full`}
    >
      <body className="grid min-h-full place-items-center bg-navy px-4 py-16 text-white antialiased">
        <main className="w-full max-w-xl border border-white/15 bg-white/[0.04] p-8 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            404 · SH Electrical &amp; Control Systems
          </p>
          <h1 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
            الصفحة غير موجودة — Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            الرابط المطلوب غير متاح أو تم نقله. يمكنك الانتقال إلى الصفحة
            الرئيسية أو تصفح الحلول والأدلة الهندسية وطلب مقايسة.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/70" dir="ltr">
            The requested URL could not be found. Browse our panels, engineering
            guides, or request a dual-tier quote below.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/ar/" className="btn btn-primary">
              الرئيسية (عربي)
            </Link>
            <Link href="/en/" className="btn btn-ghost">
              Home (English)
            </Link>
            <Link href="/ar/solutions/" className="btn btn-ghost">
              الحلول
            </Link>
            <Link href="/ar/products/" className="btn btn-ghost">
              المنتجات والأسعار
            </Link>
            <Link href="/ar/guides/" className="btn btn-ghost">
              الأدلة الهندسية
            </Link>
            <Link href="/ar/quote/" className="btn btn-ghost">
              اطلب مقايسة
            </Link>
          </div>
        </main>
        <Analytics locale="ar" notFound />
      </body>
    </html>
  );
}
