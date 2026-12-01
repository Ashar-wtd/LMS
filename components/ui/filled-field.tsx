import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FilledFieldProps {
  label: string;
  required?: boolean;
  className?: string;
  /** The input, textarea or other control. Style it with `filledControlClass`. */
  children: ReactNode;
}

/** Classes for a control placed inside a FilledField. */
export const filledControlClass =
  "mt-1 block w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400";

/**
 * Grey box with the label inside it and the control underneath.
 * The whole box is a <label>, so clicking anywhere in it focuses the control.
 */
export function FilledField({
  label,
  required = false,
  className,
  children,
}: FilledFieldProps) {
  return (
    <label
      className={cn(
        "block rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5 focus-within:border-neutral-900",
        className,
      )}
    >
      <span className="block text-xs text-neutral-800">
        {label}
        {required && <span aria-hidden="true">*</span>}
      </span>
      {children}
    </label>
  );
}
