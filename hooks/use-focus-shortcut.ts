import { useEffect, type RefObject } from "react";

/**
 * Focuses `ref` when the user presses Ctrl (or Cmd on Mac) plus `key`.
 * For example, `useFocusShortcut(inputRef, "k")` listens for Ctrl+K.
 */
export function useFocusShortcut(
  ref: RefObject<HTMLElement | null>,
  key: string,
): void {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const hasModifier = event.metaKey || event.ctrlKey;

      if (hasModifier && event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        ref.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [ref, key]);
}
