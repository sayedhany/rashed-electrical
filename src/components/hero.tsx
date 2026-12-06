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
        src={assetPath("/hero.jpg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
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

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20">
        <div className="animate-rise">
          <BrandLogo locale={locale} variant="on-dark" className="scale-110 origin-bottom-left sm:scale-125" />
        </div>
        <h1 className="font-display animate-rise animate-rise-delay-1 mt-6 max-w-3xl text-3xl font-bold leading-[1.15] text-balance sm:text-5xl lg:text-[3.35rem]">
          {t.hero.headline}
        </h1>
        <p className="animate-rise animate-rise-delay-2 mt-5 max-w-xl text-base text-white/80 sm:text-lg">
          {t.hero.support}
        </p>
        <div className="animate-rise animate-rise-delay-3 mt-8 flex flex-wrap gap-3">
          <a href="#quote" className="btn btn-primary">
            {t.hero.cta}
          </a>
          <a
            href={whatsappUrl(
              locale === "ar"
                ? "مرحبًا، أحتاج مقايسة لوحة تحكم."
                : "Hello — I need a control panel quote.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            {t.hero.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
