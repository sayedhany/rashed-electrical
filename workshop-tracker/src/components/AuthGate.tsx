import { useState, type FormEvent, type ReactNode } from "react";
import { Lock, LogIn, UserPlus } from "lucide-react";
import { useAppData } from "@/context/AppDataContext";

export function AuthGate({ children }: { children: ReactNode }) {
  const { mode, loading, session, signIn, signUp } = useAppData();
  const [isSignup, setIsSignup] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(null);

  if (mode === "local") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0F233C] text-white">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F26522] text-2xl font-bold font-latin">
            SH
          </div>
          <p className="text-sm text-white/80">جاري تحميل نظام إدارة الورشة...</p>
        </div>
      </div>
    );
  }

  if (session) {
    return <>{children}</>;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);
    if (isSignup) {
      const err = await signUp(email.trim(), password, fullName.trim() || "السيد هاني");
      if (err) {
        setMsg({ type: "error", text: err });
      } else {
        setMsg({
          type: "ok",
          text: "تم إنشاء الحساب. لو تفعيل الإيميل شغال في Supabase، أكد حسابك من الإيميل ثم سجل الدخول.",
        });
        setIsSignup(false);
      }
    } else {
      const err = await signIn(email.trim(), password);
      if (err) setMsg({ type: "error", text: err });
    }
    setSubmitting(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F233C] p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F26522] text-xl font-bold text-white font-latin">
            SH
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F233C]">نظام إدارة الورشة</h1>
            <p className="text-xs text-[#5A6B7D]">
              SH للأنظمة الكهربائية والتحكم
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label
                htmlFor="sh-full-name"
                className="mb-1 block text-xs font-semibold text-[#0F233C]"
              >
                الاسم الكامل
              </label>
              <input
                id="sh-full-name"
                name="full_name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="م. السيد هاني"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="sh-email"
              className="mb-1 block text-xs font-semibold text-[#0F233C]"
            >
              البريد الإلكتروني
            </label>
            <input
              id="sh-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-left text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20"
            />
          </div>

          <div>
            <label
              htmlFor="sh-password"
              className="mb-1 block text-xs font-semibold text-[#0F233C]"
            >
              كلمة المرور
            </label>
            <input
              id="sh-password"
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
              minLength={6}
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-left text-sm outline-none focus:border-[#F26522] focus:ring-2 focus:ring-[#F26522]/20"
            />
          </div>

          {msg && (
            <div
              className={`rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                msg.type === "error"
                  ? "bg-rose-50 text-rose-800 border border-rose-200"
                  : "bg-emerald-50 text-emerald-800 border border-emerald-200"
              }`}
            >
              {msg.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F26522] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#D95516] disabled:opacity-60"
          >
            {isSignup ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            {submitting
              ? "جاري التنفيذ..."
              : isSignup
                ? "إنشاء حساب جديد"
                : "تسجيل الدخول"}
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs">
          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setMsg(null);
            }}
            className="font-semibold text-[#0F233C] hover:text-[#F26522]"
          >
            {isSignup ? "عندك حساب بالفعل؟ سجل دخول" : "أول مرة؟ إنشاء حساب المالك"}
          </button>
          <span className="inline-flex items-center gap-1 text-[#5A6B7D]">
            <Lock className="h-3.5 w-3.5" />
            Supabase
          </span>
        </div>
      </div>
    </div>
  );
}
