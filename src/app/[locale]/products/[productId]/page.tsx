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
import { getOgImage, getSiteUrl } from "@/lib/site";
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
  const og = product.image
    ? { url: `${site}${product.image}`, alt: copy.title }
    : getOgImage();

  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: `${site}/${locale}/products/${productId}/`,
      languages: {
        ar: `${site}/ar/products/${productId}/`,
        en: `${site}/en/products/${productId}/`,
        "x-default": `${site}/ar/products/${productId}/`,
      },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
      url: `${site}/${locale}/products/${productId}/`,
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

  return (
    <>
      <PageHeader locale={locale} t={t} path={`products/${productId}`} />
      <main className="overflow-x-clip">
        <ProductDetail locale={locale} t={t} product={product} />
      </main>
      <SiteFooter locale={locale} t={t} />
      <StickyWhatsapp locale={locale} t={t} />
    </>
  );
}
