import Link from "next/link";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/button-styles";

interface SaveBarProps {
  onSave: () => void;
  /** Where "Cancel" goes. */
  cancelHref: string;
  /** What happened when "Save" was pressed, if anything needs saying. */
  message: string;
}

/** "Save" and "Cancel" at the foot of a page, with a line for the outcome. */
export function SaveBar({ onSave, cancelHref, message }: SaveBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={onSave} className={primaryButtonClass}>
        Save
      </button>
      <Link href={cancelHref} className={secondaryButtonClass}>
        Cancel
      </Link>
      <p role="status" className="text-xs text-red-600">
        {message}
      </p>
    </div>
  );
}
