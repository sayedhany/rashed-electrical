import { contact } from "@/lib/contact";
import type { Messages } from "@/lib/messages";

const mapsQuery = encodeURIComponent(`${contact.address}, Egypt`);
const embedSrc = `https://maps.google.com/maps?q=${mapsQuery}&z=14&hl=en&output=embed`;
const openSrc = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export function MapSection({ t }: { t: Messages }) {
  return (
    <section id="map" className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div>
            <p className="sheet-index">11 — {t.map.eyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-4xl">
              {t.map.title}
            </h2>
            <p className="mt-3 text-white/70">{t.map.support}</p>

            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.map.addressLabel}
                </dt>
                <dd className="mt-1 text-white/90" dir="ltr">
                  {contact.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.map.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${contact.phoneTel}`}
                    className="text-white/90 hover:text-orange"
                    dir="ltr"
                  >
                    {contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
                  {t.map.areaLabel}
                </dt>
                <dd className="mt-1 text-white/70">{contact.serviceArea}</dd>
              </div>
            </dl>

            <a
              href={openSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              {t.map.openMaps}
            </a>
          </div>

          <div className="overflow-hidden border border-white/15 bg-white/5">
            <iframe
              title={t.map.mapTitle}
              src={embedSrc}
              className="h-[320px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
