"use client";

import { IconWhatsapp } from "@/components/icons";
import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";

export function StickyWhatsapp({ t }: { locale: Locale; t: Messages }) {
  return (
    <a
      href={whatsappUrl(t.stickyWhatsapp.prefill)}
      target="_blank"
      rel="noopener noreferrer"
      className="animate-slide-in-end fixed end-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:end-6 sm:bottom-6"
      aria-label={t.stickyWhatsapp.label}
    >
      <IconWhatsapp className="size-[18px]" />
      {t.stickyWhatsapp.label}
    </a>
  );
}
