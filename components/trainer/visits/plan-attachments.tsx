"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { FileList } from "@/components/ui/file-list";
import { ATTACHMENT_TYPES, getAttachmentError } from "@/lib/attachments";

interface PlanAttachmentsProps {
  files: File[];
  onChange: (files: File[]) => void;
  /** Shown while nothing has been picked. Pass "" to show nothing. */
  emptyText?: string;
}

/** "Attachments" section of a plan: the files picked so far and a button to add more. */
export function PlanAttachments({
  files,
  onChange,
  emptyText = "Nothing is attached",
}: PlanAttachmentsProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function handlePicked(picked: FileList | null) {
    if (!picked) return;

    const candidates = Array.from(picked);
    const accepted = candidates.filter((file) => !getAttachmentError(file));

    // Files of the wrong type or size are left out, and the first problem is shown.
    setError(candidates.map(getAttachmentError).find(Boolean) ?? null);
    if (accepted.length > 0) onChange([...files, ...accepted]);
  }

  return (
    <div className="space-y-3">
      {files.length > 0 && <FileList files={files} onChange={onChange} />}
      {files.length === 0 && emptyText && (
        <p className="text-sm text-neutral-900">{emptyText}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ATTACHMENT_TYPES.join(",")}
        aria-label="Attach files to the plan"
        onChange={(event) => {
          handlePicked(event.target.files);
          // Clear the input so the same file can be picked again later.
          event.target.value = "";
        }}
        className="sr-only"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={smallButtonClass}
      >
        Add Attachments
        <Plus className="size-3.5" aria-hidden="true" />
      </button>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
