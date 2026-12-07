import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface InlineSelectOption {
  value: string;
  label: string;
}

interface InlineSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: InlineSelectOption[];
  /** Put the label above the dropdown, which then fills the width. */
  stacked?: boolean;
  /** Keep the label for screen readers only. */
  hideLabel?: boolean;
}

/** Small labelled dropdown for filter bars and forms. The label sits beside it by default. */
export function InlineSelect({
  label,
  value,
  onChange,
  options,
  stacked = false,
  hideLabel = false,
}: InlineSelectProps) {
  const id = useId();

  return (
    <div className={cn("flex gap-2", stacked ? "flex-col" : "items-center")}>
      <label
        htmlFor={id}
        className={cn(
          hideLabel ? "sr-only" : "text-xs text-neutral-900",
          stacked && "font-semibold",
        )}
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "h-8 appearance-none rounded-md border border-neutral-200 bg-white pl-2.5 pr-7 text-xs text-neutral-900 outline-none focus:border-neutral-900",
            stacked && "w-full",
          )}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
        />
      </div>
    </div>
  );
}
