"use client";

import { useRef, useState, type DragEvent } from "react";
import { CloudUpload, FileText, Info, X } from "lucide-react";
import {
  ATTACHMENT_TYPES,
  ATTACHMENT_TYPES_LABEL,
  getAttachmentError,
  MAX_ATTACHMENT_MB,
} from "@/lib/attachments";
import { cn } from "@/lib/cn";
import type { ProfileAttachment } from "@/types/profile";

interface AttachmentsFieldProps {
  /** Files already saved on the profile. */
  existing: ProfileAttachment[];
  /** Files picked in this visit and not yet saved. */
  files: File[];
  onFilesChange: (files: File[]) => void;
}

export function AttachmentsField({
  existing,
  files,
  onFilesChange,
}: AttachmentsFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showTypes, setShowTypes] = useState(false);

  /** Adds the files that pass the type and size checks, and reports the first that does not. */
  function addFiles(picked: FileList | null) {
    if (!picked) return;

    const candidates = Array.from(picked);
    const firstError = candidates.map(getAttachmentError).find(Boolean) ?? null;

    setError(firstError);
    onFilesChange([
      ...files,
      ...candidates.filter((file) => !getAttachmentError(file)),
    ]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  return (
    <div className="rounded-lg bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* TODO: open the "add a link" dialog once it is designed. */}
        <button
          type="button"
          className="inline-flex h-7 items-center rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700"
        >
          Create link
        </button>
        <button
          type="button"
          onClick={() => setShowTypes((value) => !value)}
          aria-expanded={showTypes}
          className="inline-flex items-center gap-1.5 text-xs text-neutral-900 underline underline-offset-2"
        >
          View supported file types
          <Info className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      {showTypes && (
        <p className="mt-2 text-right text-xs text-neutral-600">
          {ATTACHMENT_TYPES_LABEL} files, up to {MAX_ATTACHMENT_MB}MB each.
        </p>
      )}

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "mx-auto mt-5 flex max-w-md flex-wrap items-center justify-center gap-4 rounded-lg border border-dashed px-5 py-4 sm:flex-nowrap",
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
            addFiles(event.target.files);
            // Clear the input so the same file can be picked again after removal.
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

      <ul className="mt-5 space-y-2">
        {existing.map((attachment) => (
          <li key={attachment.id} className="flex items-center gap-2 text-xs">
            <FileText className="size-4 shrink-0" aria-hidden="true" />
            <a
              href={attachment.url}
              className="text-neutral-900 underline underline-offset-2"
            >
              {attachment.name}
            </a>
          </li>
        ))}
        {files.map((file, index) => (
          <li
            key={`${file.name}-${file.lastModified}-${index}`}
            className="flex items-center gap-2 text-xs"
          >
            <FileText className="size-4 shrink-0" aria-hidden="true" />
            <span className="text-neutral-900">{file.name}</span>
            <span className="text-neutral-500">(not saved yet)</span>
            <button
              type="button"
              onClick={() =>
                onFilesChange(files.filter((_, other) => other !== index))
              }
              aria-label={`Remove ${file.name}`}
              className="rounded p-0.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
