import type { Locale } from "@/lib/i18n";

type Variant = "on-dark" | "on-light";

export function BrandLogo({
  locale,
  variant = "on-dark",
  showWordmark = true,
  className = "",
}: {
  locale: Locale;
  variant?: Variant;
  showWordmark?: boolean;
  className?: string;
}) {
  const isDark = variant === "on-dark";
  const navy = isDark ? "#FFFFFF" : "#0F233C";
  const muted = isDark ? "rgba(255,255,255,0.7)" : "#5A6B7D";
  const markBg = isDark ? "rgba(15,35,60,0.55)" : "#0F233C";
  const markR = "#FFFFFF";
  const orange = "#F26522";

  const title =
    locale === "ar"
      ? "راشد للأنظمة الكهربائية والتحكم"
      : "Rashed Electrical & Control Systems";

  const wordPrimary = locale === "ar" ? "راشد" : "RASHED";
  const wordSecondary =
    locale === "ar" ? "كهرباء وتحكم" : "ELECTRICAL & CONTROL";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={title}
    >
      <svg
        width={40}
        height={40}
        viewBox="0 0 64 64"
        className="shrink-0"
        aria-hidden
      >
        <rect x="0" y="0" width="64" height="64" rx="4" fill={markBg} />
        <rect
          x="5.5"
          y="5.5"
          width="53"
          height="53"
          rx="2"
          fill="none"
          stroke={orange}
          strokeWidth="1.75"
        />
        <path
          d="M17 49 V15 h15.2 c7.6 0 12.6 3.8 12.6 9.7 0 4.6-2.7 7.8-7.4 9.1 L51 49 h-8.6 L31.2 35.5 H25.5 V49 H17 Z M25.5 28.8 h6.1 c3.4 0 5.3-1.5 5.3-3.8s-1.9-3.8-5.3-3.8 h-6.1 v7.6 Z"
          fill={markR}
        />
        <path
          d="M11 55 H53"
          stroke={orange}
          strokeWidth="2.75"
          strokeLinecap="square"
        />
        <circle cx="53" cy="55" r="3.5" fill={orange} />
      </svg>

      {showWordmark ? (
        <span className="min-w-0 leading-tight">
          <span
            className="block truncate text-[0.95rem] font-bold tracking-wide sm:text-base"
            style={{ color: navy }}
          >
            {wordPrimary}
          </span>
          <span
            className="hidden text-[0.65rem] font-semibold tracking-[0.14em] uppercase sm:block"
            style={{ color: muted }}
          >
            {wordSecondary}
          </span>
        </span>
      ) : null}
    </span>
  );
}
