import { SolutionIcon } from "@/components/icons";

export function PhotoPending({
  panelId,
  label,
  className = "",
}: {
  panelId: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-navy bg-[linear-gradient(135deg,rgb(255_255_255/0.04)_25%,transparent_25%,transparent_50%,rgb(255_255_255/0.04)_50%,rgb(255_255_255/0.04)_75%,transparent_75%)] bg-[length:18px_18px] p-4 text-center ${className}`}
    >
      <SolutionIcon id={panelId} className="size-10 text-orange" />
      {label ? (
        <p className="max-w-[16rem] text-xs font-medium text-white/75">{label}</p>
      ) : null}
    </div>
  );
}
