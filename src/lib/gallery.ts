export type GalleryItem = {
  src: string;
  en: string;
  ar: string;
};

/** Workshop / panel photography used across gallery & about. */
export const galleryItems: GalleryItem[] = [
  {
    src: "/workshop/wiring-detail.jpg",
    en: "Numbered wiring and neat ducts inside the enclosure",
    ar: "أسلاك مرقّمة ومجاري مرتبة داخل الكابينة",
  },
  {
    src: "/workshop/assembly.jpg",
    en: "Motor control assembly ready for shop testing",
    ar: "تجميع لوحة محرك جاهز لاختبار الورشة",
  },
  {
    src: "/workshop/ats-panel.jpg",
    en: "ATS panel layout for grid ↔ generator transfer",
    ar: "تخطيط لوحة ATS للنقل بين الشبكة والمولد",
  },
  {
    src: "/workshop/vfd-panel.jpg",
    en: "VFD / inverter panel for pump and process duty",
    ar: "لوحة VFD / إنفرتر لواجب المضخات والعمليات",
  },
  {
    src: "/workshop/plc-panel.jpg",
    en: "PLC cabinet with clear I/O and labeled terminals",
    ar: "كابينة PLC بتوزيع I/O واضح ونهايات معلّمة",
  },
  {
    src: "/workshop/star-delta.jpg",
    en: "Star/Delta starter panel under build",
    ar: "لوحة ستار/دلتا أثناء التجميع",
  },
  {
    src: "/workshop/drive.jpg",
    en: "Industrial drive / inverter hardware",
    ar: "محرك تردد / إنفرتر صناعي",
  },
  {
    src: "/workshop/switchgear.jpg",
    en: "Protection and switchgear layout",
    ar: "تخطيط الحماية والقواطع",
  },
  {
    src: "/products/steam-iron-panel.jpg",
    en: "IP54 steam-boiler control panel with PID and numbered wiring",
    ar: "لوحة تحكم غلاية بخار IP54 بـ PID وأسلاك مرقّمة",
  },
];
