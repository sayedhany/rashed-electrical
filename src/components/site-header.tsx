import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={`/${locale}`} className="min-w-0">
          <BrandLogo locale={locale} variant="on-dark" />
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <a
            href="#about"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white lg:inline"
          >
            {t.nav.about}
          </a>
          <a
            href="#solutions"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white md:inline"
          >
            {t.nav.solutions}
          </a>
          <a
            href="#products"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white xl:inline"
          >
            {t.nav.products}
          </a>
          <a
            href="#process"
            className="nav-link-anim hidden text-sm text-white/85 hover:text-white xl:inline"
          >
            {t.nav.process}
          </a>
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
                ? "مرحبًا، أحتاج مقايسة لوحة تحكم."
                : "Hello — I need a control panel quote.",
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
        </nav>
      </div>
    </header>
  );
}
