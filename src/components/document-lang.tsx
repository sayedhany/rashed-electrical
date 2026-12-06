"use client";

import { dirFor, type Locale } from "@/lib/i18n";
import { useEffect } from "react";

/** Sets <html lang/dir> after load — needed because static export shares one root layout. */
export function DocumentLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dirFor(locale);
  }, [locale]);

  return null;
}
