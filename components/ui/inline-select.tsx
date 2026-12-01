import { useId } from "react";
import { ChevronDown } from "lucide-react";

interface InlineSelectOption {
  value: string;
  label: string;
}

interface InlineSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: InlineSelectOption[];
}

/** Small dropdown with its label on the same line, for filter bars. */
export function InlineSelect({
  label,
  value,
  onChange,
  options,
}: InlineSelectProps) {
  const id = useId();

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-neutral-900">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-8 appearance-none rounded-md border border-neutral-200 bg-white pl-2.5 pr-7 text-xs text-neutral-900 outline-none focus:border-neutral-900"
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
