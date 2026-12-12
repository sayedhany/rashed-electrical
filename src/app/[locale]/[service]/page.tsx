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

  return (
    <>
      <PageHeader locale={locale} t={t} path={slug} />
      <main>
        <ServiceDetail locale={locale} t={t} service={service} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
