import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { whatsappUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

export function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy text-white">
      <Image
        src={assetPath("/hero-web.jpg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="animate-hero-zoom object-cover object-center"
      />
      {/* Asymmetric industrial scrim — heavy on content side, not a soft vignette blob */}
      <div
        className="absolute inset-0"
        style={{
          background:
            locale === "ar"
              ? "linear-gradient(255deg, rgba(15,35,60,0.92) 0%, rgba(15,35,60,0.78) 42%, rgba(15,35,60,0.35) 70%, rgba(15,35,60,0.55) 100%)"
              : "linear-gradient(105deg, rgba(15,35,60,0.92) 0%, rgba(15,35,60,0.78) 42%, rgba(15,35,60,0.35) 70%, rgba(15,35,60,0.55) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28">
        <div className="animate-rise min-w-0">
          <BrandLogo locale={locale} size="lg" />
        </div>
        <h1 className="font-display animate-rise animate-rise-delay-1 mt-5 max-w-3xl text-[1.65rem] font-bold leading-[1.2] text-balance sm:mt-6 sm:text-5xl lg:text-[3.35rem]">
          {t.hero.headline}
        </h1>
        <p className="animate-rise animate-rise-delay-2 mt-4 max-w-xl text-sm text-white/80 sm:mt-5 sm:text-lg">
          {t.hero.support}
        </p>
        <div className="animate-rise animate-rise-delay-3 mt-7 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap">
          <a href="#quote" className="btn btn-primary animate-pulse-soft w-full sm:w-auto">
            {t.hero.cta}
          </a>
          <a
            href={whatsappUrl(
              locale === "ar"
                ? "مرحبًا، أحتاج مقايسة لوحة كهربائية أو مكاوي بخار صناعية / غلاية."
                : "Hello — I need a quote for electrical panels or industrial steam irons / boilers.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost w-full sm:w-auto"
          >
            {t.hero.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
