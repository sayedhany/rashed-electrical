export type BrandLogo = {
  name: string;
  src: string;
  tier: 1 | 2;
};

/** Component brands shown in Powered by — logo files in /public/brands */
export const brandLogos: BrandLogo[] = [
  { name: "Schneider Electric", src: "/brands/schneider-electric.svg", tier: 1 },
  { name: "ABB", src: "/brands/abb.svg", tier: 1 },
  { name: "Siemens", src: "/brands/siemens.svg", tier: 1 },
  { name: "Omron", src: "/brands/omron.svg", tier: 1 },
  { name: "LS Electric", src: "/brands/ls-electric.svg", tier: 2 },
  { name: "CHINT", src: "/brands/chint.png", tier: 2 },
  { name: "Delta", src: "/brands/delta.svg", tier: 2 },
  { name: "Lovato", src: "/brands/lovato.png", tier: 2 },
  { name: "Tense", src: "/brands/tense.svg", tier: 2 },
  { name: "Mean Well", src: "/brands/mean-well.svg", tier: 2 },
  { name: "Elsewedy", src: "/brands/elsewedy.svg", tier: 2 },
];
