import { cn } from "@/lib/cn";

interface ProgressBarProps {
  /** What the bar measures, e.g. "Unit Progress". Shown above it. */
  label: string;
  /** Keep the label for screen readers only, when the page already shows it. */
  hideLabel?: boolean;
  /** 0 to 100. Anything outside is brought back into that range. */
  value: number;
  /** Colour behind the bar. Use "white" on a grey card. */
  track?: "grey" | "white";
}

/** A wide bar with the percentage printed on it and its label above. */
export function ProgressBar({
  label,
  hideLabel = false,
  value,
  track = "grey",
}: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className="text-xs text-neutral-900">
      {!hideLabel && <span aria-hidden="true">{label}</span>}
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        className={cn(
          "relative h-5 w-full max-w-40 overflow-hidden rounded",
          !hideLabel && "mt-1",
          track === "white" ? "bg-white" : "bg-neutral-200",
        )}
      >
        <div
          className="h-full rounded bg-indigo-200"
          style={{ width: `${percent}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
          {percent}%
        </span>
      </div>
    </div>
  );
}
