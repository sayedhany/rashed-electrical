import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { MobileNav } from "@/components/mobile-nav";
import { contact, whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { LanguageSwitch } from "./language-switch";

export function PageHeader({
  locale,
  t,
  path = "",
}: {
  locale: Locale;
  t: Messages;
  /** Path after locale, e.g. "ats" or "quote" — used by language switch */
  path?: string;
}) {
  const base = `/${locale}`;

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link href={`${base}/`} className="min-w-0 shrink overflow-hidden">
          <BrandLogo locale={locale} variant="on-dark" className="max-w-full" />
        </Link>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href={`${base}/about/`}
            className="hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.about}
          </Link>
          <Link
            href={`${base}/solutions/`}
            className="hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.solutions}
          </Link>
          <Link
            href={`${base}/steam-iron/`}
            className="hidden text-sm font-semibold text-orange hover:text-white md:inline"
          >
            {t.nav.steamIron}
          </Link>
          <Link
            href={`${base}/products/`}
            className="hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.products}
          </Link>
          <Link
            href={`${base}/guides/`}
            className="hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.guides}
          </Link>
          <Link
            href={`${base}/workshop/`}
            className="hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.workshop}
          </Link>
          <Link
            href={`${base}/quote/`}
            className="hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.quote}
          </Link>
          <LanguageSwitch
            locale={locale}
            path={path}
            className="border-white/35 text-white"
          />
          <a
            href={whatsappUrl(
              locale === "ar"
                ? "مرحبًا، أحتاج مقايسة لوحة كهربائية أو مكاوي بخار صناعية / غلاية."
                : "Hello — I need a quote for electrical panels or industrial steam irons / boilers.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary !min-h-9 !px-3 !text-xs"
          >
            {t.nav.whatsapp}
          </a>
          <a
            href={`tel:${contact.phoneTel}`}
            className="hidden text-xs tracking-wide text-white/80 lg:inline"
            dir="ltr"
          >
            {contact.phoneDisplay}
          </a>
          <MobileNav locale={locale} t={t} />
        </nav>
      </div>
    </header>
  );
}
