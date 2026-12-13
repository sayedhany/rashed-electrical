import { BrandLogo } from "@/components/brand-logo";
import { contact } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import Link from "next/link";
import { LanguageSwitch } from "./language-switch";

export function SiteFooter({
  locale,
  t,
}: {
  locale: Locale;
  t: Messages;
}) {
  const base = `/${locale}`;
  const explore = [
    { href: `${base}/about/`, label: t.nav.about },
    { href: `${base}/solutions/`, label: t.nav.solutions },
    { href: `${base}/steam-iron/`, label: t.nav.steamIron },
    { href: `${base}/products/`, label: t.nav.products },
    { href: `${base}/industries/`, label: t.nav.industries },
    { href: `${base}/process/`, label: t.nav.process },
    { href: `${base}/workshop/`, label: t.nav.workshop },
    { href: `${base}/coverage/`, label: t.nav.coverage },
    { href: `${base}/quote/`, label: t.nav.quote },
  ];

  return (
    <footer className="border-t border-[color:var(--color-line)] bg-slate pb-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <BrandLogo locale={locale} variant="on-light" />
          <p className="mt-3 max-w-md text-sm text-muted">{t.footer.area}</p>
          <p className="mt-1 text-sm text-muted">{contact.serviceArea}</p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.footer.explore}
          </p>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {explore.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium text-navy hover:text-orange"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <a
            href={`tel:${contact.phoneTel}`}
            className="block font-medium text-navy"
            dir="ltr"
          >
            {contact.phoneDisplay}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="block text-muted"
            dir="ltr"
          >
            {contact.email}
          </a>
          <p className="text-muted">{contact.address}</p>
          <Link
            href={`${base}/coverage/`}
            className="block font-medium text-orange hover:underline"
          >
            {t.map.openMaps}
          </Link>
          <Link
            href={`${base}/privacy/`}
            className="block font-medium text-navy hover:text-orange"
          >
            {t.footer.privacy}
          </Link>
          <div className="pt-2">
            <LanguageSwitch locale={locale} className="border-navy/25 text-navy" />
          </div>
        </div>
      </div>
      <div className="border-t border-[color:var(--color-line)]">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted sm:px-6">
          © {t.brand}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}