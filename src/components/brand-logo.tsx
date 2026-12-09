import type { Locale } from "@/lib/i18n";

type Size = "sm" | "md" | "lg";

const sizes: Record<
  Size,
  { mark: string; word: string; stack: string }
> = {
  sm: {
    mark: "text-base sm:text-lg",
    word: "text-[0.65rem] sm:text-xs",
    stack: "gap-1.5",
  },
  md: {
    mark: "text-xl sm:text-2xl",
    word: "text-xs sm:text-sm",
    stack: "gap-2",
  },
  lg: {
    mark: "text-3xl sm:text-4xl",
    word: "text-sm sm:text-base",
    stack: "gap-2.5",
  },
};

export function BrandLogo({
  locale,
  size = "sm",
  className = "",
  variant = "on-dark",
}: {
  locale: Locale;
  variant?: "on-dark" | "on-light";
  showWordmark?: boolean;
  size?: Size;
  className?: string;
}) {
  const title =
    locale === "ar"
      ? "SH للأنظمة الكهربائية والتحكم"
      : "SH Electrical & Control Systems";
  const line2 =
    locale === "ar" ? "للأنظمة الكهربائية والتحكم" : "Electrical & Control Systems";
  const dim = sizes[size];
  const onDark = variant === "on-dark";

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center ${dim.stack} ${className}`}
      aria-label={title}
    >
      <span
        className={`font-display font-bold tracking-tight text-orange ${dim.mark}`}
      >
        SH
      </span>
      <span
        className={`font-display max-w-[9.5rem] leading-tight font-semibold truncate sm:max-w-none sm:overflow-visible sm:whitespace-normal ${dim.word} ${
          onDark ? "text-white" : "text-navy"
        }`}
      >
        {line2}
      </span>
    </span>
  );
}
