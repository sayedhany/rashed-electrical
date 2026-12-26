import { AdPixels } from "@/components/ad-pixels";
import { Analytics } from "@/components/analytics";
import { DocumentLang } from "@/components/document-lang";
import { cairo, outfit } from "@/lib/fonts";
import { dirFor, isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import {
  buildPageMetadata,
  buildSiteGraphJsonLd,
  getSharedRootMetadata,
  sharedViewport,
} from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";

export const viewport: Viewport = sharedViewport;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return getSharedRootMetadata();
  const locale = raw as Locale;
  const t = getMessages(locale);

  return {
    ...getSharedRootMetadata(),
    ...buildPageMetadata({
      locale,
      path: "",
      title: t.meta.title,
      description: t.meta.description,
    }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const jsonLd = buildSiteGraphJsonLd({
    locale,
    site,
    description: t.meta.description,
  });

  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      className={`${outfit.variable} ${cairo.variable} h-full`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-white text-navy antialiased"
        suppressHydrationWarning
      >
        <DocumentLang locale={locale} />
        <AdPixels />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics locale={locale} />
      </body>
    </html>
  );
}
