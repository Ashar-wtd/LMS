import type { ReactNode } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";

interface QuickFillBoxProps {
  /** Copies the values in the box onto every row below. */
  onApply: () => void;
  /** The fields, usually CompactField elements. They are laid out by `className`. */
  className: string;
  children: ReactNode;
}

/** Grey box of fields with a "Quick Fill" button that copies them onto every row. */
export function QuickFillBox({
  onApply,
  className,
  children,
}: QuickFillBoxProps) {
  return (
    <div className="rounded-lg bg-neutral-100 p-3">
      <div className={className}>{children}</div>
      <button
        type="button"
        onClick={onApply}
        className={`${smallButtonClass} mt-3`}
      >
        Quick Fill
      </button>
    </div>
  );
}
