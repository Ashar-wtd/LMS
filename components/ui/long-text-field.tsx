import { useId } from "react";

interface LongTextFieldProps {
  label: string;
  /** Field name the text is submitted as. */
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  rows?: number;
}

/**
 * Large grey text box with its label above.
 * TODO: the design shows a formatting toolbar (bold, lists, links). That needs
 * a rich text editor library, so this is plain text for now.
 */
export function LongTextField({
  label,
  name,
  value,
  onChange,
  rows = 5,
}: LongTextFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-neutral-900">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange && ((event) => onChange(event.target.value))}
        placeholder="Write here"
        className="mt-2 block w-full resize-y rounded-lg border border-neutral-200 bg-neutral-100 px-4 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900"
      />
    </div>
  );
}
