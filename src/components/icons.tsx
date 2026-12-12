import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

function Base({ title, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function IconMotor(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 5v2.5M12 16.5V19M5 12h2.5M16.5 12H19" />
    </Base>
  );
}

export function IconAts(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 7h7v10H4zM13 7h7v10h-7z" />
      <path d="M11 12h2" />
      <path d="M7 4v3M17 4v3M7 17v3M17 17v3" />
    </Base>
  );
}

export function IconVfd(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="5" width="16" height="14" />
      <path d="M8 15V9l3 3 3-3v6" />
    </Base>
  );
}

export function IconPlc(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="6" width="18" height="12" />
      <path d="M7 10h2M11 10h2M15 10h2M7 14h4M13 14h4" />
    </Base>
  );
}

export function IconPfc(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" />
      <path d="M3 19h18" />
    </Base>
  );
}

export function IconDistribution(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M8 8h8M8 12h8M8 16h5" />
      <path d="M4 8h16M4 12h16M4 16h16" opacity="0.35" />
    </Base>
  );
}

export function IconBms(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M7 9h4v6H7zM13 9h4M13 12h4M13 15h3" />
    </Base>
  );
}

export function IconFire(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3c2.5 3 4 5.2 4 8a4 4 0 1 1-8 0c0-1.5.6-3 2-4.5C11 5.2 11.5 4 12 3z" />
      <path d="M12 14a2 2 0 0 0 2-2c0-1-.5-1.8-1.2-2.5" />
    </Base>
  );
}

export function IconSteamIron(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 17h16l-2-6H9l-5 6z" />
      <path d="M9 11V8h6l2 3" />
      <path d="M7 20h2M11 20h2M15 20h2" />
    </Base>
  );
}

export function IconWiring(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5 7h6v3H8v7M19 7h-6v3h3v7" />
      <circle cx="8" cy="19" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="16" cy="19" r="1.5" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function IconComponents(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="4" width="7" height="7" />
      <rect x="13" y="4" width="7" height="7" />
      <rect x="4" y="13" width="7" height="7" />
      <rect x="13" y="13" width="7" height="7" />
    </Base>
  );
}

export function IconDrawing(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M15 4v3h3M8 11h8M8 14h8M8 17h5" />
    </Base>
  );
}

export function IconTested(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M8 12.5l2.5 2.5L16 9" />
    </Base>
  );
}

export function IconWell(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v10" />
      <path d="M8 7h8" />
      <path d="M7 21c0-3 2.2-5 5-5s5 2 5 5" />
      <circle cx="12" cy="15" r="1.5" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function IconGenerator(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="5" y="8" width="14" height="10" />
      <path d="M8 8V6h8v2M9 13h2M13 13h2M8 18v2M16 18v2" />
    </Base>
  );
}

export function IconHvac(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </Base>
  );
}

export function IconFactory(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 20V10l5 3V10l5 3V8h8v12z" />
      <path d="M15 12h2M15 15h2" />
    </Base>
  );
}

export function IconMachine(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4" y="7" width="16" height="11" />
      <path d="M8 7V5h8v2M9 12h6M8 18v2M16 18v2" />
    </Base>
  );
}

export function IconFarm(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 19h16" />
      <path d="M7 19V11l5-5 5 5v8" />
      <path d="M10 19v-4h4v4" />
    </Base>
  );
}

export function IconBrief(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M8 7V5h8v2" />
      <rect x="5" y="7" width="14" height="13" />
      <path d="M9 12h6M9 15h4" />
    </Base>
  );
}

export function IconDesign(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 20l8-8 3 3 5-5" />
      <path d="M15 7l2-2 3 3-2 2z" />
    </Base>
  );
}

export function IconAssemble(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14.7 6.3l3 3-8.4 8.4H6.3v-3z" />
      <path d="M12 20h8" />
    </Base>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 3h4l1 4-2 1a12 12 0 0 0 5 5l1-2 4 1v4a2 2 0 0 1-2 2A15 15 0 0 1 5 5a2 2 0 0 1 2-2z" />
    </Base>
  );
}

export function IconMapPin(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </Base>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 4v10" />
      <path d="M8 10l4 4 4-4" />
      <path d="M5 19h14" />
    </Base>
  );
}

export function IconWhatsapp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 1.82c4.46 0 8.09 3.63 8.09 8.09 0 4.46-3.63 8.09-8.09 8.09-1.42 0-2.8-.37-4.01-1.07l-.29-.17-3.12.82.83-3.04-.19-.31a8.05 8.05 0 0 1-1.22-4.32c0-4.46 3.63-8.09 8.09-8.09zm4.52 10.47c-.18-.09-1.07-.53-1.24-.59-.17-.06-.29-.09-.41.09-.12.18-.47.59-.58.71-.11.12-.21.13-.39.04-.18-.09-.76-.28-1.45-.89-.54-.48-.9-1.07-1.01-1.25-.1-.18-.01-.28.08-.37.08-.08.18-.21.27-.31.09-.1.12-.18.18-.3.06-.12.03-.22-.01-.31-.05-.09-.41-1-.56-1.37-.15-.36-.3-.31-.41-.31h-.35c-.12 0-.31.04-.47.22-.16.18-.62.6-.62 1.47s.63 1.7.72 1.82c.09.12 1.24 1.9 3.01 2.66 1.77.76 1.77.51 2.09.48.32-.03 1.07-.44 1.22-.86.15-.42.15-.78.1-.86-.04-.07-.16-.12-.34-.21z" />
    </svg>
  );
}

const solutionIcons = {
  distribution: IconDistribution,
  "motor-pump": IconMotor,
  ats: IconAts,
  vfd: IconVfd,
  plc: IconPlc,
  bms: IconBms,
  fire: IconFire,
  pfc: IconPfc,
  "steam-iron": IconSteamIron,
} as const;

export function SolutionIcon({
  id,
  className = "size-6 text-orange",
}: {
  id: string;
  className?: string;
}) {
  const Cmp = solutionIcons[id as keyof typeof solutionIcons] ?? IconComponents;
  return <Cmp className={className} />;
}

const qualityIcons = [IconWiring, IconComponents, IconDrawing, IconTested] as const;

export function QualityIcon({
  index,
  className = "size-6 text-orange",
}: {
  index: number;
  className?: string;
}) {
  const Cmp = qualityIcons[index % qualityIcons.length];
  return <Cmp className={className} />;
}

const industryIcons = [
  IconWell,
  IconGenerator,
  IconHvac,
  IconFactory,
  IconMachine,
  IconFarm,
] as const;

export function IndustryIcon({
  index,
  className = "size-6 text-orange",
}: {
  index: number;
  className?: string;
}) {
  const Cmp = industryIcons[index % industryIcons.length];
  return <Cmp className={className} />;
}

const processIcons = [
  IconBrief,
  IconDesign,
  IconAssemble,
  IconTested,
  IconDrawing,
] as const;

export function ProcessIcon({
  index,
  className = "size-6 text-orange",
}: {
  index: number;
  className?: string;
}) {
  const Cmp = processIcons[index % processIcons.length];
  return <Cmp className={className} />;
}
