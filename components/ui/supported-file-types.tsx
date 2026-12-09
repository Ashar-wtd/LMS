"use client";

import Link from "next/link";
import { useState } from "react";
import { Info } from "lucide-react";
import { ATTACHMENT_TYPES_LABEL, MAX_ATTACHMENT_MB } from "@/lib/attachments";

const linkClass =
  "inline-flex items-center gap-1.5 text-xs text-neutral-900 underline underline-offset-2 hover:no-underline";

interface SupportedFileTypesProps {
  /**
   * Address of the page that lists the file types. Without it, the link
   * shows or hides a short note beneath it instead.
   */
  href?: string;
}

/** The "View supported file types" link shown beside an upload box. */
export function SupportedFileTypes({ href }: SupportedFileTypesProps) {
  const [open, setOpen] = useState(false);

  if (href) {
    return (
      <Link href={href} className={linkClass}>
        View supported file types
        <Info className="size-3.5" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <div className="text-right">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className={linkClass}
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
