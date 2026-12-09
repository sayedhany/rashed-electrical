import { Reveal } from "@/components/reveal";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { galleryItems } from "@/lib/gallery";
import type { Messages } from "@/lib/messages";
import { assetPath } from "@/lib/paths";

export function Gallery({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section id="gallery" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="sheet-index">09 — {t.gallery.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy sm:text-4xl">
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-muted">{t.gallery.support}</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {galleryItems.map((item, index) => {
            const alt = locale === "ar" ? item.ar : item.en;
            const wide = index === 0 || index === 5;
            return (
              <Reveal
                key={item.src}
                delay={index * 60}
                className={wide ? "col-span-2" : undefined}
              >
                <figure
                  className={`gallery-tile group relative overflow-hidden bg-navy ${
                    wide ? "aspect-[16/10]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={assetPath(item.src)}
                    alt={alt}
                    fill
                    sizes={
                      wide
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 25vw"
                    }
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.08]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 bg-gradient-to-t from-navy/90 to-transparent p-3 text-xs text-white/90 opacity-90 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm">
                    {alt}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
