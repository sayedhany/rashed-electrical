import { PageHeader } from "@/components/page-header";
import { ProductDetail } from "@/components/product-detail";
import { SiteFooter } from "@/components/site-footer";
import { StickyWhatsapp } from "@/components/sticky-whatsapp";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getMessages } from "@/lib/messages";
import {
  getProduct,
  isProductId,
  productCopy,
  productIds,
} from "@/lib/products";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    productIds.map((productId) => ({ locale, productId })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; productId: string }>;
}): Promise<Metadata> {
  const { locale: raw, productId } = await params;
  if (!isLocale(raw) || !isProductId(productId)) return {};
  const locale = raw as Locale;
  const product = getProduct(productId);
  if (!product) return {};
  const copy = productCopy(product, locale);
  const site = getSiteUrl();

  return buildPageMetadata({
    locale,
    path: `products/${productId}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    ...(product.image
      ? { ogImage: { url: `${site}${product.image}`, alt: copy.title } }
      : {}),
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; productId: string }>;
}) {
  const { locale: raw, productId } = await params;
  if (!isLocale(raw) || !isProductId(productId)) notFound();
  const locale = raw as Locale;
  const product = getProduct(productId);
  if (!product) notFound();
  const t = getMessages(locale);
  const copy = productCopy(product, locale);
  const site = getSiteUrl();
  const pageUrl = `${site}/${locale}/products/${productId}/`;
  const imageUrl = product.image
    ? `${site}${product.image}`
    : `${site}/hero-web.jpg`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Product",
      "@id": `${pageUrl}#product`,
      name: copy.title,
      sku: `SH-${product.id.toUpperCase()}`,
      category:
        locale === "ar"
          ? "لوحات كهربائية ولوحات تحكم صناعية"
          : "Industrial Electrical & Control Panels",
      description: copy.body,
      url: pageUrl,
      image:
        product.gallery.length > 0
          ? product.gallery.map((src) => `${site}${src}`)
          : [imageUrl],
      brand: {
        "@type": "Brand",
        name: "SH Electrical & Control Systems",
      },
      ...(copy.technicalSpecs && copy.technicalSpecs.length > 0
        ? {
            additionalProperty: copy.technicalSpecs.map((spec) => ({
              "@type": "PropertyValue",
              name: spec.label,
              value: spec.value,
            })),
          }
        : {}),
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: product.currency,
        lowPrice: product.priceMin,
        highPrice: product.priceMax,
        offerCount: 2,
        availability: "https://schema.org/InStock",
        url: pageUrl,
        seller: { "@id": `${site}/#business` },
      },
    },
    buildBreadcrumbJsonLd([
      { name: t.nav.home, url: `${site}/${locale}/` },
      { name: t.nav.products, url: `${site}/${locale}/products/` },
      { name: copy.title, url: pageUrl },
    ]),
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
      <PageHeader locale={locale} t={t} path={`products/${productId}`} />
      <main className="overflow-x-clip">
        <ProductDetail locale={locale} t={t} product={product} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
