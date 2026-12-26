"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { contact, whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

export function MobileNav({
  locale,
  t,
}: {
  locale: Locale;
  t: Messages;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const base = `/${locale}`;

  const links = [
    { href: `${base}/`, label: t.nav.home },
    { href: `${base}/about/`, label: t.nav.about },
    { href: `${base}/solutions/`, label: t.nav.solutions },
    { href: `${base}/products/`, label: t.nav.products },
    { href: `${base}/guides/`, label: t.nav.guides },
    { href: `${base}/industries/`, label: t.nav.industries },
    { href: `${base}/process/`, label: t.nav.process },
    { href: `${base}/workshop/`, label: t.nav.workshop },
    { href: `${base}/coverage/`, label: t.nav.coverage },
    { href: `${base}/quote/`, label: t.nav.quote },
  ];

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevBody = document.body.style.overflow;
    const prevHtml = html.style.overflow;
    document.body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      html.style.overflow = prevHtml;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const drawer =
    open
      ? createPortal(
          <div data-analytics-section="mobile_menu" className="md:hidden">
            <button
              type="button"
              className="fixed inset-0 z-[90] bg-navy/60"
              data-track="mobile_menu_backdrop_close"
              aria-label={t.nav.close}
              onClick={() => setOpen(false)}
            />
            <div
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              className="animate-drawer-in fixed inset-y-0 end-0 z-[100] flex h-dvh max-h-dvh w-[min(20rem,88vw)] flex-col overflow-hidden bg-navy text-white shadow-xl"
              style={{
                paddingBottom: "env(safe-area-inset-bottom)",
                paddingTop: "env(safe-area-inset-top)",
              }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-white/15 px-4 py-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.nav.menu}
                </p>
                <button
                  ref={closeRef}
                  data-track="mobile_menu_close"
                  type="button"
                  className="inline-flex size-10 items-center justify-center border border-white/35 text-white hover:border-white hover:bg-white/10"
                  aria-label={t.nav.close}
                  onClick={() => setOpen(false)}
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-3 [-webkit-overflow-scrolling:touch]">
                <ul className="space-y-0.5">
                  {links.map((item) => {
                    const active =
                      item.href === `${base}/`
                        ? pathname === base || pathname === `${base}/`
                        : pathname === item.href ||
                          pathname === item.href.replace(/\/$/, "") ||
                          pathname.startsWith(item.href.replace(/\/$/, "") + "/");
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block min-h-11 px-3 py-3 text-sm font-medium transition-colors hover:bg-white/8 hover:text-white ${
                            active ? "bg-white/10 text-white" : "text-white/90"
                          }`}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="shrink-0 space-y-2 border-t border-white/15 bg-navy p-4">
                <a
                  href={whatsappUrl(
                    locale === "ar"
                      ? "مرحبًا، أحتاج مقايسة لوحة كهربائية."
                      : "Hello — I need an electrical panel quote.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full !min-h-11 !text-sm"
                  onClick={() => setOpen(false)}
                >
                  {t.nav.whatsapp}
                </a>
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="block py-1 text-center text-sm text-white/80"
                  dir="ltr"
                  onClick={() => setOpen(false)}
                >
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex size-9 items-center justify-center border border-white/35 text-white transition-colors hover:border-white hover:bg-white/10"
        data-track={open ? "mobile_menu_close" : "mobile_menu_open"}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? t.nav.close : t.nav.menu}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>
      {drawer}
    </div>
  );
}
