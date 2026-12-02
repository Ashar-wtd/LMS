interface ProgressMeterProps {
  label: string;
  /** Percentage from 0 to 100. */
  value: number;
}

/** Labelled bar with the percentage printed on it, e.g. "Progress: 12%". */
export function ProgressMeter({ label, value }: ProgressMeterProps) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className="flex items-center justify-end gap-1.5">
      <span className="text-xs text-neutral-700">{label}:</span>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        className="relative h-3.5 w-16 overflow-hidden rounded-full bg-neutral-100"
      >
        <div
          className="h-full rounded-full bg-indigo-200"
          style={{ width: `${percent}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-neutral-900">
          {percent}%
        </span>
      </div>
    </div>
  );
}
