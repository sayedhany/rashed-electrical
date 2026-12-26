"use client";

import { IconWhatsapp } from "@/components/icons";
import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

export function StickyWhatsapp({ t }: { locale: Locale; t: Messages }) {
  return (
    <a
      data-analytics-section="sticky"
      data-track="sticky_whatsapp"
      href={whatsappUrl(t.stickyWhatsapp.prefill)}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed end-3 bottom-3 z-40 inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-3 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-lg transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:end-6 sm:bottom-6 sm:px-4 sm:py-3"
      aria-label={t.stickyWhatsapp.label}
    >
      <IconWhatsapp className="size-[18px] shrink-0" />
      {t.stickyWhatsapp.label}
    </a>
  );
}
