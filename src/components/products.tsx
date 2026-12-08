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
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-4 shrink-0 fill-current"
            >
              <path d="M10 2.5a.75.75 0 0 1 .75.75v8.19l2.72-2.72a.75.75 0 1 1 1.06 1.06l-4 4a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 1 1 1.06-1.06l2.72 2.72V3.25A.75.75 0 0 1 10 2.5Z" />
              <path d="M3.5 13.25a.75.75 0 0 1 .75.75v1.5c0 .69.56 1.25 1.25 1.25h9c.69 0 1.25-.56 1.25-1.25v-1.5a.75.75 0 0 1 1.5 0v1.5A2.75 2.75 0 0 1 14.5 18h-9A2.75 2.75 0 0 1 2.75 15.5v-1.5a.75.75 0 0 1 .75-.75Z" />
            </svg>
            {t.products.downloadCatalog}
          </a>
        </div>

        <div className="mt-10 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
          {commonProducts.map((product) => {
            const copy = product[locale];
            const price = formatPriceRange(
              product.priceMin,
              product.priceMax,
              product.currency,
              locale,
            );

            const className =
              "group flex flex-col border-[color:var(--color-line)] border-b sm:odd:border-e lg:[&:nth-child(3n)]:border-e-0 lg:border-e";

            const body = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <Image
                    src={assetPath(product.image)}
                    alt={copy.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
                  <span className="mt-4 text-sm font-semibold text-orange">
                    {t.products.cta}
                  </span>
                </div>
              </>
            );

            if (linkMode === "page") {
              return (
                <Link
                  key={product.id}
                  href={`/${locale}/quote/?panel=${product.panelId}`}
                  data-panel={product.panelId}
                  className={className}
                >
                  {body}
                </Link>
              );
            }

            return (
              <a
                key={product.id}
                href="#quote"
                data-panel={product.panelId}
                className={className}
              >
                {body}
              </a>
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
