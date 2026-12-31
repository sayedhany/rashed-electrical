import { useState, type ReactNode } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  CalendarCheck2,
  ClipboardList,
  Database,
  LogOut,
  Package,
  Plus,
  Settings,
  Users,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import { useAppData } from "@/context/AppDataContext";
import { ROLE_LABELS } from "@/types/domain";
import { QuickInquiryModal } from "@/components/QuickInquiryModal";

const NAV_ITEMS = [
  { to: "/", label: "لوحة الإدارة", mobileLabel: "الإدارة", icon: CalendarCheck2, end: true },
  { to: "/pipeline", label: "المبيعات والتسعير", mobileLabel: "المبيعات", icon: ClipboardList },
  { to: "/workshop", label: "تشغيل الورشة", mobileLabel: "الورشة", icon: Wrench },
  { to: "/inventory", label: "المخزن والمشتريات", mobileLabel: "المخزن", icon: Package },
  { to: "/finance", label: "المالية والخزينة", mobileLabel: "المالية", icon: Wallet },
  { to: "/contacts", label: "العملاء والفريق", mobileLabel: "العملاء", icon: Users },
];

export function Layout({ children }: { children: ReactNode }) {
  const { mode, userName, userRole, signOut, error } = useAppData();
  const [quickOpen, setQuickOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6F9] lg:flex">
      {/* Desktop Right Sidebar (RTL) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:bg-[#0F233C] lg:text-white lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F26522] text-xl font-bold text-white font-latin shadow-sm">
            SH
          </div>
          <div className="min-w-0">
            <div className="truncate text-base font-bold leading-tight">
              إدارة الورشة
            </div>
            <div className="truncate text-[11px] text-white/65">
              SH للأنظمة الكهربائية والتحكم
            </div>
          </div>
        </div>

        <div className="px-4 pt-4">
          <button
            type="button"
            onClick={() => setQuickOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F26522] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#D95516] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            طلب جديد (واتس / مكالمة)
          </button>
        </div>

        <nav className="mt-5 flex-1 space-y-1 px-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white/15 text-white border-r-4 border-[#F26522]"
                    : "text-white/75 hover:bg-white/8 hover:text-white"
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-2">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? "bg-white/15 text-white"
                  : "text-white/70 hover:bg-white/8 hover:text-white"
              }`
            }
          >
            <Settings className="h-4 w-4" />
            <span>الإعدادات و Supabase</span>
          </NavLink>

          <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs">
            <div className="min-w-0">
              <div className="truncate font-semibold text-white">{userName}</div>
              <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                <Database className="h-3 w-3" />
                {mode === "supabase" ? `Supabase • ${ROLE_LABELS[userRole]}` : "وضع محلي (تجريبي)"}
              </div>
            </div>
            {mode === "supabase" && (
              <button
                type="button"
                onClick={() => void signOut()}
                title="تسجيل الخروج"
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-6">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between bg-[#0F233C] px-4 py-3 text-white shadow-sm lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F26522] text-base font-bold font-latin">
              SH
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">إدارة الورشة</div>
              <div className="text-[10px] text-white/70">
                {mode === "supabase" ? "متصل بـ Supabase" : "وضع محلي"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-[#F26522] px-3 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              طلب
            </button>
            <Link
              to="/settings"
              className="rounded-lg bg-white/10 p-2 text-white/85"
              aria-label="الإعدادات"
            >
              <Settings className="h-4 w-4" />
            </Link>
          </div>
        </header>

        {/* Local Mode Banner */}
        {mode === "local" && !bannerDismissed && (
          <div className="flex items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900">
            <span>
              أنت تعمل الآن في <strong>الوضع المحلي</strong> (بياناتك محفوظة على هذا المتصفح فقط + بيانات SH الحقيقية). لربط الموبايل واللابتوب وتخزين الملفات:{" "}
              <Link to="/settings" className="font-bold underline hover:text-[#F26522]">
                اربط Supabase من الإعدادات
              </Link>
            </span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              className="shrink-0 rounded p-1 hover:bg-amber-200/60 cursor-pointer"
              aria-label="إخفاء"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {error && (
          <div className="border-b border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
            {error}
          </div>
        )}

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white px-1 py-1.5 shadow-[0_-4px_16px_rgba(15,35,60,0.06)] lg:hidden">
        {NAV_ITEMS.map(({ to, mobileLabel, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-lg px-1.5 py-1 text-[10px] font-semibold transition ${
                isActive ? "text-[#F26522]" : "text-[#5A6B7D]"
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span className="truncate">{mobileLabel}</span>
          </NavLink>
        ))}
      </nav>

      <QuickInquiryModal open={quickOpen} onClose={() => setQuickOpen(false)} />
    </div>
  );
}
