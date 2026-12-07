"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { ATTACHMENT_TYPES_LABEL, MAX_ATTACHMENT_MB } from "@/lib/attachments";

/** "View supported file types" link that shows or hides a short note beneath it. */
export function SupportedFileTypes() {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-right">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs text-neutral-900 underline underline-offset-2"
      >
        View supported file types
        <Info className="size-3.5" aria-hidden="true" />
      </button>
      {open && (
        <p className="mt-1 text-xs text-neutral-600">
          {ATTACHMENT_TYPES_LABEL} files, up to {MAX_ATTACHMENT_MB}MB each.
        </p>
      )}
    </div>
  );
}
