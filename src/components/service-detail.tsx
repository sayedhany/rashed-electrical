import Image from "next/image";
import Link from "next/link";
import { PhotoCreditBadge } from "@/components/photo-credit";
import { RichDetailSections } from "@/components/rich-detail-sections";
import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";
import {
  serviceCopy,
  servicePath,
  services,
  type ServiceDef,
} from "@/lib/services";

export function ServiceDetail({
  locale,
  t,
  service,
}: {
  locale: Locale;
  t: Messages;
  service: ServiceDef;
}) {
  const copy = serviceCopy(service, locale);
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 4);
  const quoteHref = `/${locale}/quote/?panel=${service.panelId}`;

  return (
    <article>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        {service.image ? (
          <>
            <Image
              src={assetPath(service.image)}
              alt=""
              fill
              priority
              sizes="100vw"
              className="animate-hero-zoom object-cover object-center opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
          </>
        ) : null}
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
            {t.pages.serviceEyebrow}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold text-balance sm:text-4xl lg:text-5xl">
            {copy.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {copy.support}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={quoteHref} className="btn btn-primary">
              {t.hero.cta}
            </Link>
            <a
              href={whatsappUrl(copy.ctaPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              {t.hero.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy">
              {copy.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {copy.body}
            </p>
            {copy.overviewParagraphs?.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 space-y-3">
              {copy.bullets.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-navy">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="border border-[color:var(--color-line)] bg-slate p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
              {t.pages.applicationsLabel}
            </p>
            <ul className="mt-5 space-y-3">
              {copy.applications.map((item) => (
                <li
                  key={item}
                  className="border-b border-[color:var(--color-line)] pb-3 text-sm text-navy last:border-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
            <Link href={quoteHref} className="btn btn-primary mt-8 w-full">
              {t.pages.quoteThis}
            </Link>
          </aside>
        </div>
      </section>

      <RichDetailSections copy={copy} t={t} />

      {service.gallery.length > 0 ? (
        <section className="border-t border-[color:var(--color-line)] bg-slate">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-navy">
              {t.pages.galleryLabel}
            </h2>
            <p className="mt-2 max-w-2xl text-muted">{t.pages.gallerySupport}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.gallery.map((src, index) => (
                <div
                  key={`${src}-${index}`}
                  className={`group relative overflow-hidden bg-navy ${
                    index === 0
                      ? "aspect-[16/10] sm:col-span-2 lg:col-span-2"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={assetPath(src)}
                    alt={`${copy.title} — ${index + 1}`}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 640px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <PhotoCreditBadge src={src} label={t.pages.photoReference} />
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={quoteHref} className="btn btn-primary">
                {t.pages.quoteThis}
              </Link>
              <a
                href={whatsappUrl(copy.ctaPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                {t.hero.whatsapp}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-navy">
            {t.pages.relatedTitle}
          </h2>
          <div className="mt-8 grid gap-0 border border-[color:var(--color-line)] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => {
              const relatedCopy = serviceCopy(item, locale);
              return (
                <Link
                  key={item.slug}
                  href={servicePath(locale, item.slug)}
                  className="border-b border-[color:var(--color-line)] p-5 transition hover:bg-slate sm:odd:border-e lg:border-e lg:[&:nth-child(4n)]:border-e-0 lg:border-b-0"
                >
                  <h3 className="font-display text-base font-semibold text-navy">
                    {relatedCopy.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted line-clamp-2">
                    {relatedCopy.support}
                  </p>
                </Link>
              );
            })}
          </div>
          <p className="mt-8">
            <Link
              href={`/${locale}/`}
              className="text-sm font-semibold text-orange hover:underline"
            >
              {t.pages.backHome}
            </Link>
          </p>
        </div>
      </section>
    </article>
  );
}
