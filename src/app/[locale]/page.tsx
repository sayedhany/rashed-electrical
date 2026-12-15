import { About } from "@/components/about";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { IntroVideo } from "@/components/intro-video";
import { PoweredBy } from "@/components/powered-by";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Solutions } from "@/components/solutions";
import { SteamIronSpotlight } from "@/components/steam-iron-spotlight";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { Why } from "@/components/why";
import { isLocale, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { buildVideoJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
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
  const site = getSiteUrl();
  const pageJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site}/${locale}/#faq`,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      buildVideoJsonLd({ locale, site }),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />
      <ScrollProgress />
      <SiteHeader locale={locale} t={t} />
      <main className="overflow-x-clip">
        <Hero locale={locale} t={t} />
        <Reveal>
          <About locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <IntroVideo locale={locale} t={t} quoteHref="#quote" />
        </Reveal>
        <Reveal className="reveal-scale" delay={40}>
          <Why t={t} locale={locale} />
        </Reveal>
        <Reveal delay={40}>
          <Solutions locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <SteamIronSpotlight locale={locale} t={t} />
        </Reveal>
        <Reveal delay={40}>
          <PoweredBy t={t} />
        </Reveal>
        <Reveal className="reveal-scale" delay={60}>
          <CtaBand locale={locale} t={t} quoteHref="#quote" />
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
