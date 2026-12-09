"use client";

import { useRef } from "react";
import { Search } from "lucide-react";
import { useFocusShortcut } from "@/hooks/use-focus-shortcut";

interface SearchFieldProps {
  /** `id` of the form the search belongs to. Pressing Enter submits that form. */
  formId?: string;
  /** Query parameter the text is sent as. */
  name?: string;
  /** Shown as the placeholder and read out as the field's name. */
  label: string;
  /** The search text currently applied, for a search that is sent with a form. */
  defaultValue?: string;
  /**
   * For a list that filters in the browser instead: the text in the box, and
   * what to do when it changes.
   */
  value?: string;
  onChange?: (value: string) => void;
}

/** Search box for list pages. Ctrl+/ (or Cmd+/ on Mac) moves focus to it. */
export function SearchField({
  formId,
  name = "q",
  label,
  defaultValue,
  value,
  onChange,
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useFocusShortcut(inputRef, "/");

  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400"
      />
      <input
        ref={inputRef}
        type="search"
        name={name}
        form={formId}
        aria-label={label}
        placeholder={label}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange && ((event) => onChange(event.target.value))}
        className="h-8 w-56 rounded-md bg-neutral-100 pl-8 pr-9 text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900"
      />
      <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 font-sans text-[10px] text-neutral-400">
        ⌘/
      </kbd>
    </div>
  );
}
