import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Classes for a small text, date or select control, without a width. Add one, e.g. "w-16". */
export const compactControlBaseClass =
  "h-7 min-w-0 rounded-md border border-neutral-300 bg-white px-1.5 text-xs text-neutral-900 outline-none focus:border-neutral-900 disabled:opacity-50";

/** The same control filling its CompactField. */
export const compactControlClass = `${compactControlBaseClass} w-full`;

interface CompactFieldProps {
  label: string;
  className?: string;
  /** The control. Style it with `compactControlClass`. */
  children: ReactNode;
}

/**
 * Small bold label with its control underneath, for dense grids of fields.
 * The labels sit at the bottom of their cell, so controls line up when a
 * neighbouring label wraps onto two lines.
 */
export function CompactField({
  label,
  className,
  children,
}: CompactFieldProps) {
  return (
    <label
      className={cn("flex min-w-0 flex-col justify-end gap-1.5", className)}
    >
      <span className="text-xs font-semibold leading-tight text-neutral-900">
        {label}
      </span>
      {children}
    </label>
  );
}
