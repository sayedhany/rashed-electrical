import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { contact } from "@/lib/contact";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import { getOgImage, getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const t = getMessages(locale);
  const site = getSiteUrl();
  const og = getOgImage();

  return {
    title: t.privacy.metaTitle,
    description: t.privacy.metaDescription,
    alternates: {
      canonical: `${site}/${locale}/privacy/`,
      languages: {
        ar: `${site}/ar/privacy/`,
        en: `${site}/en/privacy/`,
        "x-default": `${site}/ar/privacy/`,
      },
    },
    openGraph: {
      title: t.privacy.metaTitle,
      description: t.privacy.metaDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/privacy/`,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: t.privacy.metaTitle,
      description: t.privacy.metaDescription,
      images: [og.url],
    },
  };
}

export default async function PrivacyPage({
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
      <PageHeader locale={locale} t={t} path="privacy" />
      <main className="bg-white">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="sheet-index">{t.privacy.eyebrow}</p>
          <h1 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.privacy.title}
          </h1>
          <p className="mt-3 text-sm text-muted">{t.privacy.updated}</p>
          <p className="mt-6 text-base leading-relaxed text-muted">
            {t.privacy.intro}
          </p>

          <section className="mt-10 space-y-8">
            {t.privacy.sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-xl font-semibold text-navy">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {section.body}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-10 border border-[color:var(--color-line)] bg-slate p-5">
            <h2 className="font-display text-lg font-semibold text-navy">
              {t.privacy.contactTitle}
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-muted">
              <li dir="ltr">
                <a
                  href={`mailto:${contact.email}`}
                  className="text-navy hover:text-orange"
                >
                  {contact.email}
                </a>
              </li>
              <li dir="ltr">
                <a
                  href={`tel:${contact.phoneTel}`}
                  className="text-navy hover:text-orange"
                >
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>{contact.address}</li>
            </ul>
          </section>
        </article>
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
