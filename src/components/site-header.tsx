import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { MobileNav } from "@/components/mobile-nav";
import { contact, whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { LanguageSwitch } from "./language-switch";

export function SiteHeader({
  locale,
  t,
}: {
  locale: Locale;
  t: Messages;
}) {
  return (
    <header className="animate-float-in absolute inset-x-0 top-0 z-20 border-b border-white/15 bg-navy/25 text-white backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link href={`/${locale}/`} className="min-w-0 shrink overflow-hidden">
          <BrandLogo locale={locale} variant="on-dark" className="max-w-full" />
        </Link>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <Link
            href={`/${locale}/about/`}
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.about}
          </Link>
          <a
            href="#solutions"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.solutions}
          </a>
          <Link
            href={`/${locale}/steam-iron/`}
            className="nav-link-anim hidden text-sm font-semibold text-orange hover:text-white md:inline"
          >
            {t.nav.steamIron}
          </Link>
          <Link
            href={`/${locale}/products/`}
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.products}
          </Link>
          <Link
            href={`/${locale}/guides/`}
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.guides}
          </Link>
          <Link
            href={`/${locale}/workshop/`}
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.workshop}
          </Link>
          <a
            href="#quote"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.quote}
          </a>
          <LanguageSwitch locale={locale} className="border-white/35 text-white" />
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
