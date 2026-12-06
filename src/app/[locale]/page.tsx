import { Brands } from "@/components/brands";
import { Hero } from "@/components/hero";
import { Products } from "@/components/products";
import { Quality } from "@/components/quality";
import { QuoteForm } from "@/components/quote-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = getMessages(locale);

  return (
    <>
      <SiteHeader locale={locale} t={t} />
      <main>
        <Hero locale={locale} t={t} />
        <Solutions t={t} />
        <Products locale={locale} t={t} />
        <Quality t={t} />
        <Brands t={t} />
        <QuoteForm locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
    </>
  );
}
