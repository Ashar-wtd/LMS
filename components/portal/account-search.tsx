"use client";

import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

/** Top bar search field. Ctrl+K (or Cmd+K on Mac) moves focus to it. */
export function AccountSearch() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <form role="search" className="relative hidden md:block">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
      />
      <input
        ref={inputRef}
        type="search"
        name="q"
        aria-label="Search for account"
        placeholder="Search for account"
        className="h-9 w-56 rounded-lg bg-neutral-100 pl-9 pr-12 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-900"
      />
      <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-neutral-500">
        ⌘K
      </kbd>
    </form>
  );
}
