import { PageHeader } from "@/components/page-header";
import { ServiceDetail } from "@/components/service-detail";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import {
  getService,
  isServiceSlug,
  serviceCopy,
  serviceSlugs,
} from "@/lib/services";
import { getOgImage, getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    serviceSlugs.map((service) => ({ locale, service })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; service: string }>;
}): Promise<Metadata> {
  const { locale: raw, service: slug } = await params;
  if (!isLocale(raw) || !isServiceSlug(slug)) return {};
  const locale = raw as Locale;
  const service = getService(slug);
  if (!service) return {};
  const copy = serviceCopy(service, locale);
  const site = getSiteUrl();
  const og = service.image
    ? { url: `${site}${service.image}`, alt: copy.title }
    : getOgImage();

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `${site}/${locale}/${slug}/`,
      languages: {
        ar: `${site}/ar/${slug}/`,
        en: `${site}/en/${slug}/`,
        "x-default": `${site}/ar/${slug}/`,
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/${slug}/`,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [og.url],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; service: string }>;
}) {
  const { locale: raw, service: slug } = await params;
  if (!isLocale(raw) || !isServiceSlug(slug)) notFound();
  const locale = raw as Locale;
  const service = getService(slug);
  if (!service) notFound();
  const t = getMessages(locale);
  const copy = serviceCopy(service, locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/${slug}/`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: copy.title,
      serviceType: copy.title,
      description: copy.body,
      url: pageUrl,
      image: service.image ? `${site}${service.image}` : `${site}/hero-web.jpg`,
      provider: { "@id": `${site}/#business` },
      areaServed: [
        "Greater Cairo",
        "El Obour",
        "10th of Ramadan",
        "6th of October",
        "Gesr El Suez",
        "Egypt",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t.nav.home,
          item: `${site}/${locale}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t.nav.solutions,
          item: `${site}/${locale}/solutions/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: copy.title,
          item: pageUrl,
        },
      ],
    },
  ];

  if (copy.faqs && copy.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: copy.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader locale={locale} t={t} path={slug} />
      <main>
        <ServiceDetail locale={locale} t={t} service={service} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
