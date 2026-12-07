"use client";

import { useState } from "react";
import { FileText, Link2, X } from "lucide-react";
import { CreateLinkDialog } from "@/components/ui/create-link-dialog";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { SupportedFileTypes } from "@/components/ui/supported-file-types";
import type { ProfileAttachment } from "@/types/profile";

interface AttachmentsFieldProps {
  /** Files already saved on the profile. */
  existing: ProfileAttachment[];
  /** Files and links added in this visit and not yet saved. */
  files: File[];
  links: string[];
  onFilesChange: (files: File[]) => void;
  onLinksChange: (links: string[]) => void;
}

const removeButtonClass =
  "rounded p-0.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900";

export function AttachmentsField({
  existing,
  files,
  links,
  onFilesChange,
  onLinksChange,
}: AttachmentsFieldProps) {
  const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);

  return (
    <div className="rounded-lg bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => setIsLinkDialogOpen(true)}
          className="inline-flex h-7 items-center rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700"
        >
          Create link
        </button>
        <SupportedFileTypes />
      </div>

      <div className="mt-5">
        <FileDropzone
          onFiles={(added) => onFilesChange([...files, ...added])}
        />
      </div>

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

        {links.map((link) => (
          <li key={link} className="flex items-center gap-2 text-xs">
            <Link2 className="size-4 shrink-0" aria-hidden="true" />
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="break-all text-neutral-900 underline underline-offset-2"
            >
              {link}
            </a>
            <span className="text-neutral-500">(not saved yet)</span>
            <button
              type="button"
              onClick={() =>
                onLinksChange(links.filter((other) => other !== link))
              }
              aria-label={`Remove ${link}`}
              className={removeButtonClass}
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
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
              className={removeButtonClass}
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      <CreateLinkDialog
        open={isLinkDialogOpen}
        onClose={() => setIsLinkDialogOpen(false)}
        // Adding the same link twice keeps one copy.
        onCreate={(url) => onLinksChange([...new Set([...links, url])])}
      />
    </div>
  );
}
