import { About } from "@/components/about";
import { Brands } from "@/components/brands";
import { Coverage } from "@/components/coverage";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Industries } from "@/components/industries";
import { Process } from "@/components/process";
import { Products } from "@/components/products";
import { Quality } from "@/components/quality";
import { QuoteForm } from "@/components/quote-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { Why } from "@/components/why";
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
        <About t={t} />
        <Why t={t} />
        <Solutions locale={locale} t={t} />
        <Products locale={locale} t={t} />
        <CtaBand locale={locale} t={t} />
        <Industries t={t} />
        <Process t={t} />
        <Coverage t={t} />
        <Quality t={t} />
        <Brands t={t} />
        <Faq t={t} />
        <QuoteForm locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
