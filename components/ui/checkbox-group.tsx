"use client";

import { cn } from "@/lib/cn";

interface CheckboxGroupProps {
  /** Heading for the group, read out with each tick box. */
  legend: string;
  /** Keep the heading for screen readers only. */
  hideLegend?: boolean;
  options: string[];
  /** The options that are ticked. */
  selected: string[];
  /** Leave out to show the ticks without letting them be changed. */
  onChange?: (selected: string[]) => void;
}

/** Wrapping row of labelled tick boxes. */
export function CheckboxGroup({
  legend,
  hideLegend = false,
  options,
  selected,
  onChange,
}: CheckboxGroupProps) {
  const isReadOnly = !onChange;

  function toggle(option: string) {
    onChange?.(
      selected.includes(option)
        ? selected.filter((other) => other !== option)
        : [...selected, option],
    );
  }

  return (
    <fieldset>
      <legend
        className={
          hideLegend ? "sr-only" : "text-xs font-semibold text-neutral-900"
        }
      >
        {legend}
      </legend>
      <div
        className={cn("flex flex-wrap gap-x-5 gap-y-3", !hideLegend && "mt-2")}
      >
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              "flex items-center gap-2 text-xs text-neutral-900",
              isReadOnly && "cursor-default",
            )}
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => toggle(option)}
              // Read-only boxes stay readable, unlike disabled ones.
              readOnly={isReadOnly}
              aria-readonly={isReadOnly}
              tabIndex={isReadOnly ? -1 : undefined}
              className={cn(
                "size-4 accent-neutral-900",
                isReadOnly && "pointer-events-none",
              )}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
