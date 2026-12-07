"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { FileText, Image as ImageIcon, Link2 } from "lucide-react";
import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/cn";
import { formatFileSize } from "@/lib/evidence";
import { formatDateTime } from "@/lib/format";
import type { EvidenceFolder, EvidenceItem } from "@/types/evidence";

const COLUMNS = [
  "Title",
  "Folder",
  "Type",
  "Size",
  "Used in Learning Activities",
  "Action",
];

/** How long "Copied" stays on the Copy Link button, in milliseconds. */
const COPIED_MESSAGE_MS = 2000;

interface EvidenceTableProps {
  items: EvidenceItem[];
  folders: EvidenceFolder[];
  /** Saves a new title and folder for an item. */
  onSave: (
    id: string,
    changes: Pick<EvidenceItem, "title" | "folderId">,
  ) => void;
  onDelete: (item: EvidenceItem) => void;
}

export function EvidenceTable({
  items,
  folders,
  onSave,
  onDelete,
}: EvidenceTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const folderNames = new Map(
    folders.map((folder) => [folder.id, folder.name]),
  );

  async function copyLink(item: EvidenceItem) {
    if (!item.url) return;

    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), COPIED_MESSAGE_MS);
    } catch {
      // The browser blocked clipboard access, so there is nothing to confirm.
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-y border-neutral-200">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-3 py-2 font-normal text-neutral-500 first:text-left [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="py-10 text-neutral-500">
                No files match these filters.
              </td>
            </tr>
          )}
          {items.map((item) => {
            if (item.id === editingId) {
              return (
                <EditRow
                  key={item.id}
                  item={item}
                  folders={folders}
                  onSave={(changes) => {
                    onSave(item.id, changes);
                    setEditingId(null);
                  }}
                  onCancel={() => setEditingId(null)}
                />
              );
            }

            const isDimmed = editingId !== null;

            return (
              <tr
                key={item.id}
                className={cn(
                  "border-b border-neutral-200",
                  isDimmed && "opacity-40",
                )}
              >
                <td className="px-3 py-3">
                  <ItemTitle item={item}>
                    <p>{item.title}</p>
                  </ItemTitle>
                </td>
                <td className="px-3 py-3">
                  {item.folderId ? folderNames.get(item.folderId) : ""}
                </td>
                <td className="px-3 py-3">{item.typeLabel}</td>
                <td className="px-3 py-3">
                  {item.sizeBytes === null
                    ? ""
                    : formatFileSize(item.sizeBytes)}
                </td>
                <td className="px-3 py-3">
                  <UsageLinks item={item} className="text-blue-600" />
                </td>
                <td className="px-3 py-3">
                  <div className="flex justify-end gap-1.5">
                    <PillButton
                      disabled={isDimmed || !item.url}
                      title={
                        item.url
                          ? undefined
                          : "A link is available once the file is saved"
                      }
                      onClick={() => copyLink(item)}
                    >
                      {copiedId === item.id ? "Copied" : "Copy Link"}
                    </PillButton>
                    <PillButton
                      disabled={isDimmed}
                      aria-label={`Edit ${item.title}`}
                      onClick={() => setEditingId(item.id)}
                    >
                      Edit
                    </PillButton>
                    <PillButton
                      disabled={isDimmed}
                      aria-label={`Delete ${item.title}`}
                      onClick={() => onDelete(item)}
                    >
                      Delete
                    </PillButton>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

interface ItemTitleProps {
  item: EvidenceItem;
  /** The title itself: plain text, or a text box while editing. */
  children: React.ReactNode;
}

/** File icon, title and upload date. */
function ItemTitle({ item, children }: ItemTitleProps) {
  const Icon =
    item.typeLabel === "Link"
      ? Link2
      : item.typeLabel === "Pdf"
        ? FileText
        : ImageIcon;

  return (
    <div className="flex items-center gap-3 text-left">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-neutral-900">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        {children}
        <p className="mt-0.5 text-[11px] opacity-70">
          Date uploaded: {formatDateTime(item.uploadedAt)}
        </p>
      </div>
    </div>
  );
}

function UsageLinks({
  item,
  className,
}: {
  item: EvidenceItem;
  className: string;
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-1.5">
      {item.usedIn.map((usage) => (
        <li key={usage.code}>
          <Link href={usage.href} className={cn("hover:underline", className)}>
            [{usage.code}]
          </Link>
        </li>
      ))}
    </ul>
  );
}

interface EditRowProps {
  item: EvidenceItem;
  folders: EvidenceFolder[];
  onSave: (changes: Pick<EvidenceItem, "title" | "folderId">) => void;
  onCancel: () => void;
}

/** The black row shown while an item's title and folder are being edited. */
function EditRow({ item, folders, onSave, onCancel }: EditRowProps) {
  const [title, setTitle] = useState(item.title);
  const [folderId, setFolderId] = useState(item.folderId ?? "");
  const formId = `edit-evidence-${item.id}`;
  const fieldClass =
    "h-7 rounded border border-white bg-white px-2 text-xs text-neutral-900 outline-none focus:ring-2 focus:ring-neutral-400";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    if (trimmed) onSave({ title: trimmed, folderId: folderId || null });
  }

  return (
    <tr className="bg-neutral-900 text-white">
      <td className="rounded-l-lg px-3 py-3">
        {/* The form sits in one cell. The other cells join it by its id. */}
        <form id={formId} onSubmit={handleSubmit}>
          <ItemTitle item={item}>
            <input
              type="text"
              aria-label="Title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              autoFocus
              className={cn(fieldClass, "w-full min-w-40")}
            />
          </ItemTitle>
        </form>
      </td>
      <td className="px-3 py-3">
        <select
          form={formId}
          aria-label="Folder"
          value={folderId}
          onChange={(event) => setFolderId(event.target.value)}
          className={fieldClass}
        >
          <option value="">No folder</option>
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
      </td>
      <td className="px-3 py-3">{item.typeLabel}</td>
      <td className="px-3 py-3">
        {item.sizeBytes === null ? "" : formatFileSize(item.sizeBytes)}
      </td>
      <td className="px-3 py-3">
        <UsageLinks item={item} className="text-blue-300" />
      </td>
      <td className="rounded-r-lg px-3 py-3">
        <div className="flex justify-end gap-1.5">
          <PillButton tone="light" type="submit" form={formId} className="px-6">
            Save
          </PillButton>
          <PillButton tone="light" onClick={onCancel} className="px-6">
            Cancel
          </PillButton>
        </div>
      </td>
    </tr>
  );
}
