"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectMenuProps {
  /** What is being chosen, e.g. "Show units". It starts the button's text. */
  label: string;
  options: MultiSelectOption[];
  /** The values that are ticked. */
  selected: string[];
  onChange: (selected: string[]) => void;
  /** Which edge of the button the list lines up with. */
  align?: "left" | "right";
}

/**
 * Button that opens a small list of tick boxes, for choosing several things.
 * The button shows the first choice and how many more there are.
 * It closes on Escape or a click anywhere else.
 */
export function MultiSelectMenu({
  label,
  options,
  selected,
  onChange,
  align = "right",
}: MultiSelectMenuProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const chosen = options.filter(({ value }) => selected.includes(value));
  const summary =
    chosen.length === 0
      ? "None"
      : chosen.length === 1
        ? chosen[0].label
        : `${chosen[0].label} (${chosen.length - 1} more)`;

  function toggle(value: string) {
    onChange(
      selected.includes(value)
        ? selected.filter((other) => other !== value)
        : [...selected, value],
    );
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={listId}
        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {label}: {summary}
        <ChevronDown className="size-3.5 text-neutral-500" aria-hidden="true" />
      </button>

      {isOpen && (
        <ul
          id={listId}
          className={`absolute z-20 mt-1 min-w-40 rounded-md border border-neutral-200 bg-white p-1 shadow-md ${
            align === "left" ? "left-0" : "right-0"
          }`}
        >
          {options.map((option) => (
            <li key={option.value}>
              <label className="flex cursor-pointer items-center justify-between gap-4 rounded px-2 py-1.5 text-xs text-neutral-900 hover:bg-neutral-100">
                {option.label}
                <input
                  type="checkbox"
                  checked={selected.includes(option.value)}
                  onChange={() => toggle(option.value)}
                  className="size-3.5 accent-neutral-900"
                />
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
