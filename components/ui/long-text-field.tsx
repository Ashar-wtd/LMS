import { useId } from "react";
import { cn } from "@/lib/cn";

interface LongTextFieldProps {
  label: string;
  /** Keep the label for screen readers only, when a heading above already names the box. */
  hideLabel?: boolean;
  /** Field name the text is submitted as. */
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  rows?: number;
  /** Grey hint shown while the box is empty. */
  placeholder?: string;
}

/**
 * Large grey text box with its label above.
 * TODO: the design shows a formatting toolbar (bold, lists, links). That needs
 * a rich text editor library, so this is plain text for now.
 */
export function LongTextField({
  label,
  hideLabel = false,
  name,
  value,
  onChange,
  rows = 5,
  placeholder = "Write here",
}: LongTextFieldProps) {
  const id = useId();

  return (
    <div>
      <label
        htmlFor={id}
        className={
          hideLabel ? "sr-only" : "text-xs font-semibold text-neutral-900"
        }
      >
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange && ((event) => onChange(event.target.value))}
        placeholder={placeholder}
        className={cn(
          "block w-full resize-y rounded-lg border border-neutral-200 bg-neutral-100 px-4 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900",
          !hideLabel && "mt-2",
        )}
      />
    </div>
  );
}
