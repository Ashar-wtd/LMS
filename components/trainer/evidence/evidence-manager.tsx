"use client";

import { useState } from "react";
import { EvidenceTable } from "@/components/trainer/evidence/evidence-table";
import { ManageFoldersDialog } from "@/components/trainer/evidence/manage-folders-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { CreateLinkDialog } from "@/components/ui/create-link-dialog";
import { DateRangeFilter } from "@/components/ui/date-range-filter";
import { FileDropzone } from "@/components/ui/file-dropzone";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { SupportedFileTypes } from "@/components/ui/supported-file-types";
import { getLocalIsoNow } from "@/lib/date";
import { filterEvidence, getFileTypeLabel } from "@/lib/evidence";
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  paginate,
} from "@/lib/pagination";
import type {
  EvidenceDateRange,
  EvidenceFolder,
  EvidenceItem,
} from "@/types/evidence";

const headerButtonClass =
  "inline-flex h-7 items-center rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

interface EvidenceManagerProps {
  /** Folders and items to start with. Changes made here stay in the browser. */
  initialFolders: EvidenceFolder[];
  initialItems: EvidenceItem[];
  /** Address of the page that lists every file type that can be uploaded. */
  fileTypesHref: string;
}

/**
 * Upload box and list of a learner's evidence files and links.
 * TODO: every change here (upload, link, edit, delete, folders) only updates
 * the screen. Send each one to the API where its handler is marked.
 */
export function EvidenceManager({
  initialFolders,
  initialItems,
  fileTypesHref,
}: EvidenceManagerProps) {
  const [folders, setFolders] = useState(initialFolders);
  const [items, setItems] = useState(initialItems);

  // "" means all folders.
  const [folderId, setFolderId] = useState("");
  const [dateRange, setDateRange] = useState<EvidenceDateRange>({
    dateFrom: "",
    dateTo: "",
  });
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [isLinkDialogOpen, setIsLinkDialogOpen] = useState(false);
  const [isFolderDialogOpen, setIsFolderDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<EvidenceItem | null>(null);

  const folderName =
    folders.find((folder) => folder.id === folderId)?.name ?? "All folders";
  const page = paginate(
    filterEvidence(items, folderId, dateRange),
    pageNumber,
    pageSize,
  );
  const pageNumbers = Array.from(
    { length: page.pageCount },
    (_, index) => index + 1,
  );

  /** New items go to the top of the list, in the folder being viewed. */
  function addItems(
    newItems: Omit<EvidenceItem, "id" | "folderId" | "uploadedAt" | "usedIn">[],
  ) {
    const uploadedAt = getLocalIsoNow();

    setItems((current) => [
      ...newItems.map((item) => ({
        ...item,
        id: crypto.randomUUID(),
        folderId: folderId || null,
        uploadedAt,
        usedIn: [],
      })),
      ...current,
    ]);
    setPageNumber(1);
  }

  /** TODO: upload the files to the API and use the addresses it returns. */
  function handleUpload(files: File[]) {
    addItems(
      files.map((file) => ({
        title: file.name,
        typeLabel: getFileTypeLabel(file.type),
        sizeBytes: file.size,
        url: null,
      })),
    );
  }

  /** TODO: save the link through the API. */
  function handleCreateLink(url: string) {
    addItems([{ title: url, typeLabel: "Link", sizeBytes: null, url }]);
  }

  /** TODO: save the new title and folder through the API. */
  function handleSaveItem(
    id: string,
    changes: Pick<EvidenceItem, "title" | "folderId">,
  ) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  }

  /** TODO: delete the item through the API. */
  function handleConfirmDelete() {
    if (!itemToDelete) return;

    setItems((current) => current.filter(({ id }) => id !== itemToDelete.id));
    setItemToDelete(null);
  }

  /** TODO: create, rename and delete folders through the API. */
  function handleCreateFolder(name: string) {
    setFolders((current) => [{ id: crypto.randomUUID(), name }, ...current]);
  }

  function handleRenameFolder(id: string, name: string) {
    setFolders((current) =>
      current.map((folder) =>
        folder.id === id ? { ...folder, name } : folder,
      ),
    );
  }

  /** Deleting a folder keeps its items and takes them out of the folder. */
  function handleDeleteFolder(id: string) {
    setFolders((current) => current.filter((folder) => folder.id !== id));
    setItems((current) =>
      current.map((item) =>
        item.folderId === id ? { ...item, folderId: null } : item,
      ),
    );
    if (folderId === id) setFolderId("");
  }

  return (
    <div className="space-y-5">
      <Panel
        title="Upload evidence"
        hideTitle
        afterTitle={
          <div className="flex flex-wrap items-center gap-2">
            <InlineSelect
              label="Show uploaded files from:"
              value={folderId}
              onChange={(value) => {
                setFolderId(value);
                setPageNumber(1);
              }}
              options={[
                { value: "", label: "All folder" },
                ...folders.map(({ id, name }) => ({ value: id, label: name })),
              ]}
            />
            <button
              type="button"
              onClick={() => setIsFolderDialogOpen(true)}
              className={headerButtonClass}
            >
              Manage folders
            </button>
            <button
              type="button"
              onClick={() => setIsLinkDialogOpen(true)}
              className={headerButtonClass}
            >
              Create link
            </button>
          </div>
        }
        action={<SupportedFileTypes href={fileTypesHref} />}
      >
        <FileDropzone onFiles={handleUpload} />
      </Panel>

      <Panel
        title={`Uploaded Files in ${folderName} (${page.start} - ${page.end} of ${page.total})`}
        afterTitle={
          <InlineSelect
            label="Page number:"
            value={String(page.page)}
            onChange={(value) => setPageNumber(Number(value))}
            options={pageNumbers.map((number) => ({
              value: String(number),
              label: String(number),
            }))}
          />
        }
        action={
          <InlineSelect
            label="Records per page:"
            value={String(pageSize)}
            onChange={(value) => {
              setPageSize(Number(value));
              setPageNumber(1);
            }}
            options={PAGE_SIZE_OPTIONS.map((size) => ({
              value: String(size),
              label: String(size),
            }))}
          />
        }
      >
        <div className="space-y-4">
          <DateRangeFilter
            value={dateRange}
            onApply={(range) => {
              setDateRange(range);
              setPageNumber(1);
            }}
          />
          <EvidenceTable
            items={page.items}
            folders={folders}
            onSave={handleSaveItem}
            onDelete={setItemToDelete}
          />
        </div>
      </Panel>

      <CreateLinkDialog
        open={isLinkDialogOpen}
        onClose={() => setIsLinkDialogOpen(false)}
        onCreate={handleCreateLink}
      />
      <ManageFoldersDialog
        open={isFolderDialogOpen}
        onClose={() => setIsFolderDialogOpen(false)}
        folders={folders}
        onCreate={handleCreateFolder}
        onRename={handleRenameFolder}
        onDelete={handleDeleteFolder}
      />
      <ConfirmDialog
        open={itemToDelete !== null}
        title="Delete file"
        message={`Delete “${itemToDelete?.title}”? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
}
