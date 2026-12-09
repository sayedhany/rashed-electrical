import { getPhotoCredit } from "@/lib/photo-credits";

type Props = {
  src: string;
  label: string;
};

export function PhotoCreditBadge({ src, label }: Props) {
  const credit = getPhotoCredit(src);
  if (!credit) return null;

  return (
    <a
      href={credit.source}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute bottom-0 end-0 z-10 bg-navy/80 px-2 py-1 text-[10px] leading-tight text-white/85 transition hover:text-white"
    >
      {label} · {credit.author} · {credit.license}
    </a>
  );
}
