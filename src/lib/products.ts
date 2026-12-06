/**
 * Common catalog + indicative EGP price ranges.
 * Images: free Wikimedia Commons photos matched to Arabic product searches
 * (لوحة DOL / ستار دلتا / سوفت ستارتر / VFD / ATS / PLC).
 * Edit price numbers when shop rates change.
 */
export type ProductLocaleCopy = {
  title: string;
  spec: string;
};

export type CommonProduct = {
  id: string;
  /** Maps to quote-form panel type */
  panelId: string;
  image: string;
  priceMin: number;
  priceMax: number;
  currency: "EGP";
  en: ProductLocaleCopy;
  ar: ProductLocaleCopy;
};

export const commonProducts: CommonProduct[] = [
  {
    id: "dol",
    panelId: "motor-pump",
    image: "/products/dol.jpg",
    priceMin: 8_000,
    priceMax: 18_000,
    currency: "EGP",
    en: {
      title: "DOL motor panel",
      spec: "Typical 5.5–15 kW · contactor + protection",
    },
    ar: {
      title: "لوحة تشغيل مباشر (DOL)",
      spec: "عادة 5.5–15 كيلووات · كونتاكتور وحمايات",
    },
  },
  {
    id: "star-delta",
    panelId: "motor-pump",
    image: "/products/star-delta.jpg",
    priceMin: 15_000,
    priceMax: 35_000,
    currency: "EGP",
    en: {
      title: "Star/Delta starter panel",
      spec: "Typical 15–37 kW · reduced-voltage start",
    },
    ar: {
      title: "لوحة ستار/دلتا",
      spec: "عادة 15–37 كيلووات · تشغيل بجهد مخفّض",
    },
  },
  {
    id: "soft-starter",
    panelId: "motor-pump",
    image: "/products/soft-starter.jpg",
    priceMin: 25_000,
    priceMax: 55_000,
    currency: "EGP",
    en: {
      title: "Soft starter panel",
      spec: "Electronic soft start · pumps & conveyors",
    },
    ar: {
      title: "لوحة سوفت ستارتر",
      spec: "تشغيل ناعم إلكتروني · مضخات وسيور",
    },
  },
  {
    id: "vfd",
    panelId: "vfd",
    image: "/products/vfd.jpg",
    priceMin: 30_000,
    priceMax: 85_000,
    currency: "EGP",
    en: {
      title: "VFD / inverter panel",
      spec: "Speed control · deep-well & process pumps",
    },
    ar: {
      title: "لوحة محول تردد (VFD)",
      spec: "تحكم في السرعة · آبار ومضخات عمليات",
    },
  },
  {
    id: "ats",
    panelId: "ats",
    image: "/products/ats.jpg",
    priceMin: 28_000,
    priceMax: 75_000,
    currency: "EGP",
    en: {
      title: "ATS transfer panel",
      spec: "Typical 100–400 A · grid ↔ generator",
    },
    ar: {
      title: "لوحة تحويل تلقائي (ATS)",
      spec: "عادة 100–400 أمبير · شبكة ↔ مولد",
    },
  },
  {
    id: "plc",
    panelId: "plc",
    image: "/products/plc.jpg",
    priceMin: 45_000,
    priceMax: 140_000,
    currency: "EGP",
    en: {
      title: "PLC / HMI panel",
      spec: "Machine & irrigation automation — scope-based",
    },
    ar: {
      title: "لوحة PLC / HMI",
      spec: "أتمتة ماكينات وري — حسب نطاق العمل",
    },
  },
];

export function formatPriceRange(
  min: number,
  max: number,
  currency: string,
  locale: "ar" | "en",
): string {
  const fmt = new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
    numberingSystem: "latn",
  });
  const unit = locale === "ar" ? "ج.م." : currency;
  return `${fmt.format(min)} – ${fmt.format(max)} ${unit}`;
}
