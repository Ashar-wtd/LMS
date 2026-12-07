import { FileText, X } from "lucide-react";

interface FileListProps {
  files: File[];
  /** Receives the files that are left after one is removed. */
  onChange: (files: File[]) => void;
}

/** Names of the files picked so far, each with a button to remove it. */
export function FileList({ files, onChange }: FileListProps) {
  if (files.length === 0) return null;

  return (
    <ul className="space-y-2">
      {files.map((file, index) => (
        // The same file can be picked twice, so the position is part of the key.
        <li
          key={`${file.name}-${index}`}
          className="flex items-center gap-2 text-xs text-neutral-900"
        >
          <FileText className="size-4 shrink-0" aria-hidden="true" />
          <span className="break-all">{file.name}</span>
          <button
            type="button"
            onClick={() =>
              onChange(files.filter((_, other) => other !== index))
            }
            aria-label={`Remove ${file.name}`}
            className="rounded p-0.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
