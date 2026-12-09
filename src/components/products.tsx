import { IconDownload } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import { commonProducts, formatPriceRange } from "@/lib/products";

export function Products({
  locale,
  t,
  /** On the homepage, scroll to #quote. On /products, open the quote page. */
  linkMode = "scroll",
}: {
  locale: Locale;
  t: Messages;
  linkMode?: "scroll" | "page";
}) {
  return (
    <section id="products" className="bg-slate">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="sheet-index">04 — {t.products.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
              {t.products.title}
            </h2>
            <p className="mt-3 text-muted">{t.products.support}</p>
          </div>
          <a
            href={assetPath("/catalog/sh-product-catalog.pdf")}
            download="sh-product-catalog.pdf"
            className="btn btn-primary shrink-0 self-start sm:self-end"
          >
            <IconDownload className="size-4 shrink-0" />
            {t.products.downloadCatalog}
          </a>
        </div>

        <div className="mt-10 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
          {commonProducts.map((product, index) => {
            const copy = product[locale];
            const price = formatPriceRange(
              product.priceMin,
              product.priceMax,
              product.currency,
              locale,
            );

            const edge =
              "border-[color:var(--color-line)] border-b lg:border-e " +
              (index % 2 === 0 ? "sm:border-e " : "") +
              ((index + 1) % 3 === 0 ? "lg:border-e-0 " : "");

            const className = `product-card group flex h-full flex-col ${edge}`;

            const body = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <Image
                    src={assetPath(product.image)}
                    alt={copy.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/55 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {copy.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{copy.spec}</p>
                  <div className="mt-4 border-t border-[color:var(--color-line)] pt-3">
                    <p className="text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">
                      {t.products.priceLabel}
                    </p>
                    <p
                      className="mt-1 text-base font-bold tabular-nums text-navy"
                      dir="ltr"
                    >
                      <span className="text-orange">{t.products.from}</span>{" "}
                      {price}
                    </p>
                  </div>
                  <span className="mt-4 text-sm font-semibold text-orange transition group-hover:translate-x-0.5">
                    {t.products.cta}
                  </span>
                </div>
              </>
            );

            if (linkMode === "page") {
              return (
                <Reveal key={product.id} delay={index * 70} className="h-full">
                  <Link
                    href={`/${locale}/quote/?panel=${product.panelId}`}
                    data-panel={product.panelId}
                    className={className}
                  >
                    {body}
                  </Link>
                </Reveal>
              );
            }

            return (
              <Reveal key={product.id} delay={index * 70} className="h-full">
                <a
                  href="#quote"
                  data-panel={product.panelId}
                  className={className}
                >
                  {body}
                </a>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
          {t.products.disclaimer}
        </p>
      </div>
    </section>
  );
}
