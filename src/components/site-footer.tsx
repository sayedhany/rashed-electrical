import { AnalyticsSettings } from "@/components/analytics";
import { BrandLogo } from "@/components/brand-logo";
import { areaCopy, areaPath, areas } from "@/lib/areas";
import { contact } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { serviceCopy, servicePath, services } from "@/lib/services";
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
  const resources = [
    { href: `${base}/guides/`, label: t.nav.guides },
    { href: `${base}/products/`, label: t.nav.products },
    { href: `${base}/solutions/`, label: t.nav.solutions },
    { href: `${base}/workshop/`, label: t.nav.workshop },
    { href: `${base}/process/`, label: t.nav.process },
    { href: `${base}/industries/`, label: t.nav.industries },
    { href: `${base}/about/`, label: t.nav.about },
    { href: `${base}/coverage/`, label: t.nav.coverage },
    { href: `${base}/quote/`, label: t.nav.quote },
    { href: `${base}/privacy/`, label: t.footer.privacy },
  ];

  return (
    <footer className="border-t border-[color:var(--color-line)] bg-slate pb-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_0.9fr_0.95fr]">
        <div>
          <BrandLogo locale={locale} variant="on-light" />
          <p className="mt-3 max-w-sm text-sm text-muted">{t.footer.area}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {contact.serviceArea}
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a
              href={`tel:${contact.phoneTel}`}
              className="block font-semibold text-navy hover:text-orange"
              dir="ltr"
            >
              {contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="block text-muted hover:text-orange"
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
            <div className="pt-2">
              <LanguageSwitch locale={locale} className="border-navy/25 text-navy" />
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.footer.solutions}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((svc) => {
              const sCopy = serviceCopy(svc, locale);
              return (
                <li key={svc.slug}>
                  <Link
                    href={servicePath(locale, svc.slug)}
                    className="font-medium text-navy hover:text-orange"
                  >
                    {sCopy.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.footer.areas}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {areas.map((area) => {
              const aCopy = areaCopy(area, locale);
              return (
                <li key={area.slug}>
                  <Link
                    href={areaPath(locale, area.slug)}
                    className="font-medium text-navy hover:text-orange"
                  >
                    {aCopy.shortLabel}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.footer.resources}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {resources.map((item) => (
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
      </div>
      <div className="border-t border-[color:var(--color-line)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-muted sm:px-6">
          <p>
            © {t.brand}. {t.footer.rights}
          </p>
          <AnalyticsSettings locale={locale} />
        </div>
      </div>
    </footer>
  );
}
