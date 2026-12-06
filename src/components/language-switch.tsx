import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function LanguageSwitch({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  const next: Locale = locale === "ar" ? "en" : "ar";
  const label = next === "ar" ? "العربية" : "EN";

  return (
    <Link
      href={`/${next}`}
      className={`inline-flex min-h-9 items-center border border-current/30 px-3 text-xs font-semibold tracking-[0.14em] uppercase transition-colors hover:border-current ${className}`}
      hrefLang={next}
      lang={next}
    >
      {label}
    </Link>
  );
}
