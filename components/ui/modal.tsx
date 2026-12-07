"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { CircleX } from "lucide-react";
import { cn } from "@/lib/cn";

interface ModalProps {
  open: boolean;
  /** Called when the user closes the dialog: the close button, Escape or a click outside. */
  onClose: () => void;
  title: string;
  /** "lg" is for dialogs that hold a whole form. */
  size?: "sm" | "lg";
  children: ReactNode;
}

/**
 * Pop-up dialog with a grey title bar and a close button.
 * It uses the browser's own <dialog>, which keeps keyboard focus inside the
 * dialog and closes on Escape. The content is only rendered while it is open,
 * so anything typed is cleared each time it opens.
 */
export function Modal({
  open,
  onClose,
  title,
  size = "sm",
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Runs after every render, so a dialog the browser closed by itself is
  // opened again whenever the parent still wants it open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // Escape asks the parent to close, which then decides what happens.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      // A click that lands on the dialog itself is a click on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn(
        "m-auto rounded-lg bg-white p-0 text-neutral-900 shadow-xl backdrop:bg-black/50",
        size === "lg" ? "w-[min(94vw,46rem)]" : "w-[min(92vw,26rem)]",
      )}
    >
      {open && (
        <>
          <div className="flex items-center justify-between gap-4 bg-neutral-100 px-4 py-3">
            <h2 id={titleId} className="text-sm font-semibold">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-full text-neutral-900 hover:text-neutral-600"
            >
              <CircleX className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="p-4">{children}</div>
        </>
      )}
    </dialog>
  );
}
