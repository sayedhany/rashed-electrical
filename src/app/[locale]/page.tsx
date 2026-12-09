import { About } from "@/components/about";
import { Coverage } from "@/components/coverage";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Industries } from "@/components/industries";
import { MapSection } from "@/components/map-section";
import { PoweredBy } from "@/components/powered-by";
import { Process } from "@/components/process";
import { Products } from "@/components/products";
import { Quality } from "@/components/quality";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { ScrollProgress } from "@/components/scroll-progress";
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
      <ScrollProgress />
      <SiteHeader locale={locale} t={t} />
      <main>
        <Hero locale={locale} t={t} />
        <Reveal>
          <About locale={locale} t={t} />
        </Reveal>
        <Reveal className="reveal-scale" delay={40}>
          <Why t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Solutions locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Products locale={locale} t={t} />
        </Reveal>
        <Reveal className="reveal-scale" delay={60}>
          <CtaBand locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Industries t={t} />
        </Reveal>
        <Reveal className="reveal-left" delay={40}>
          <Process t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Coverage t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Quality locale={locale} t={t} />
        </Reveal>
        <Reveal className="reveal-scale" delay={40}>
          <Gallery locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <PoweredBy t={t} />
        </Reveal>
        <Reveal className="reveal-right" delay={40}>
          <MapSection t={t} />
        </Reveal>
        <Reveal delay={40}>
          <Faq t={t} />
        </Reveal>
        <Reveal className="reveal-scale" delay={60}>
          <QuoteForm locale={locale} t={t} />
        </Reveal>
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
