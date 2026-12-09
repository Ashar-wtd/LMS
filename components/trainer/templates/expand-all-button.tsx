import { ChevronDown } from "lucide-react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";

interface ExpandAllButtonProps {
  /** Ids of every branch of the tree the button is for. */
  branchIds: string[];
  /** Ids of the branches that are open. */
  expandedIds: string[];
  onChange: (expandedIds: string[]) => void;
  className?: string;
}

/** "Expand all" for a criteria tree. Once everything is open it reads "Collapse all". */
export function ExpandAllButton({
  branchIds,
  expandedIds,
  onChange,
  className,
}: ExpandAllButtonProps) {
  const isAllExpanded = branchIds.every((id) => expandedIds.includes(id));

  return (
    <button
      type="button"
      onClick={() => onChange(isAllExpanded ? [] : branchIds)}
      className={cn(smallButtonClass, className)}
    >
      {isAllExpanded ? "Collapse all" : "Expand all"}
      <ChevronDown
        aria-hidden="true"
        className={cn("size-3.5", isAllExpanded && "rotate-180")}
      />
    </button>
  );
}
