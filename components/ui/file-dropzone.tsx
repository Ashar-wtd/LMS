"use client";

import { useRef, useState, type DragEvent } from "react";
import { CloudUpload } from "lucide-react";
import {
  ATTACHMENT_TYPES,
  ATTACHMENT_TYPES_LABEL,
  getAttachmentError,
  MAX_ATTACHMENT_MB,
} from "@/lib/attachments";
import { cn } from "@/lib/cn";

interface FileDropzoneProps {
  /** Receives the files that passed the type and size checks. */
  onFiles: (files: File[]) => void;
}

/**
 * Box for picking files or dropping them in.
 * Files of the wrong type or over the size limit are left out, and the first
 * problem is shown under the box.
 */
export function FileDropzone({ onFiles }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleFiles(picked: FileList | null) {
    if (!picked) return;

    const candidates = Array.from(picked);
    const accepted = candidates.filter((file) => !getAttachmentError(file));

    setError(candidates.map(getAttachmentError).find(Boolean) ?? null);
    if (accepted.length > 0) onFiles(accepted);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "mx-auto flex max-w-md flex-wrap items-center justify-center gap-4 rounded-lg border border-dashed px-5 py-4 sm:flex-nowrap",
          isDragging
            ? "border-neutral-900 bg-neutral-50"
            : "border-neutral-300",
        )}
      >
        <CloudUpload className="size-8 shrink-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-neutral-900">
            Select a file or drag and drop here
          </p>
          <p className="mt-1 text-[11px] text-neutral-400">
            {ATTACHMENT_TYPES_LABEL}, file size no more than {MAX_ATTACHMENT_MB}
            MB
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ATTACHMENT_TYPES.join(",")}
          aria-label="Attach files"
          onChange={(event) => {
            handleFiles(event.target.files);
            // Clear the input so the same file can be picked again later.
            event.target.value = "";
          }}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex h-8 shrink-0 items-center rounded-md border border-neutral-900 px-3 text-[10px] font-semibold uppercase tracking-wide text-neutral-900 hover:bg-neutral-100"
        >
          Select file
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-center text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
