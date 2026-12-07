import { cn } from "@/lib/cn";
import { REVIEW_STATUS_STYLES } from "@/lib/progress-reviews";
import type { ProgressReviewStatus } from "@/types/progress-reviews";

interface StatusSquareProps {
  status: ProgressReviewStatus;
  size?: "sm" | "md";
}

/** Coloured square for a review status, with a letter for the signed ones. */
export function StatusSquare({ status, size = "md" }: StatusSquareProps) {
  const { colorClass, letter } = REVIEW_STATUS_STYLES[status];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[2px] text-[10px] font-medium text-green-900",
        size === "md" ? "size-4" : letter ? "size-3.5" : "size-2.5",
        colorClass,
      )}
    >
      {letter}
    </span>
  );
}

/** Key above the list: what each coloured square means. */
export function ReviewStatusKey() {
  const statuses = Object.keys(REVIEW_STATUS_STYLES) as ProgressReviewStatus[];

  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-neutral-900">
      {statuses.map((status) => (
        <li key={status} className="flex items-center gap-2">
          <StatusSquare status={status} />
          {REVIEW_STATUS_STYLES[status].legend}
        </li>
      ))}
    </ul>
  );
}
