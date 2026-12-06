import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/paths";

type Size = "sm" | "md" | "lg";

const sizes: Record<Size, { width: number; height: number; className: string }> = {
  sm: { width: 140, height: 56, className: "h-10 w-auto sm:h-11" },
  md: { width: 200, height: 80, className: "h-14 w-auto sm:h-16" },
  lg: { width: 280, height: 112, className: "h-20 w-auto sm:h-24" },
};

export function BrandLogo({
  locale,
  size = "sm",
  className = "",
}: {
  locale: Locale;
  /** kept for call-site compat; logo image is the same on light/dark */
  variant?: "on-dark" | "on-light";
  showWordmark?: boolean;
  size?: Size;
  className?: string;
}) {
  const title =
    locale === "ar"
      ? "راشد للأنظمة الكهربائية والتحكم"
      : "Rashed Electrical & Control Systems";

  const dim = sizes[size];

  return (
    <span className={`inline-flex items-center ${className}`} aria-label={title}>
      <Image
        src={assetPath("/logo.jpeg")}
        alt={title}
        width={dim.width}
        height={dim.height}
        priority
        className={`${dim.className} rounded-sm bg-white object-contain shadow-sm`}
      />
    </span>
  );
}
