"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { PillButton } from "@/components/ui/pill-button";
import { cn } from "@/lib/cn";
import type { EvidenceFolder } from "@/types/evidence";

interface ManageFoldersDialogProps {
  open: boolean;
  onClose: () => void;
  folders: EvidenceFolder[];
  onCreate: (name: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

/** What the dialog is doing. Only one row can be worked on at a time. */
type Mode =
  | { type: "idle" }
  | { type: "creating" }
  | { type: "renaming"; id: string }
  | { type: "deleting"; id: string };

/** Dialog for adding, renaming and deleting folders. */
export function ManageFoldersDialog({
  open,
  onClose,
  ...listProps
}: ManageFoldersDialogProps) {
  const [mode, setMode] = useState<Mode>({ type: "idle" });

  function handleClose() {
    setMode({ type: "idle" });
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={mode.type === "creating" ? "Create a folder" : "Manage folder"}
    >
      <FolderList mode={mode} onModeChange={setMode} {...listProps} />
    </Modal>
  );
}

interface FolderListProps extends Omit<
  ManageFoldersDialogProps,
  "open" | "onClose"
> {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

function FolderList({
  mode,
  onModeChange,
  folders,
  onCreate,
  onRename,
  onDelete,
}: FolderListProps) {
  const isBusy = mode.type !== "idle";
  const backToList = () => onModeChange({ type: "idle" });

  /** Why a name cannot be used, or `null` when it is fine. */
  function getNameError(name: string, ownId?: string): string | null {
    if (!name) return "Enter a folder name.";

    const isTaken = folders.some(
      (folder) =>
        folder.id !== ownId && folder.name.toLowerCase() === name.toLowerCase(),
    );
    return isTaken ? "A folder with this name already exists." : null;
  }

  return (
    <>
      {mode.type === "creating" ? (
        <p className="text-center text-xs text-neutral-700">
          Give your folder a name and save it or cancel
        </p>
      ) : (
        <button
          type="button"
          disabled={isBusy}
          onClick={() => onModeChange({ type: "creating" })}
          className="inline-flex h-7 items-center gap-1.5 rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700 disabled:pointer-events-none disabled:opacity-40"
        >
          Create Folder
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      )}

      <div className="mt-3 flex justify-between border-y border-neutral-200 px-3 py-2 text-xs text-neutral-500">
        <span>Folders</span>
        <span>Action</span>
      </div>

      <ul>
        {mode.type === "creating" && (
          <li className="border-b border-neutral-200 px-3 py-2.5">
            <FolderNameForm
              label="New folder name"
              initialName=""
              getError={getNameError}
              onSave={(name) => {
                onCreate(name);
                backToList();
              }}
              onCancel={backToList}
            />
          </li>
        )}

        {folders.length === 0 && mode.type !== "creating" && (
          <li className="px-3 py-6 text-center text-xs text-neutral-500">
            No folders yet.
          </li>
        )}

        {folders.map((folder) => {
          const isActive = "id" in mode && mode.id === folder.id;

          return (
            <li
              key={folder.id}
              className={cn(
                "border-b border-neutral-200 px-3 py-2.5",
                isBusy && !isActive && "opacity-40",
              )}
            >
              {isActive && mode.type === "renaming" ? (
                <FolderNameForm
                  label={`New name for ${folder.name}`}
                  initialName={folder.name}
                  getError={(name) => getNameError(name, folder.id)}
                  onSave={(name) => {
                    onRename(folder.id, name);
                    backToList();
                  }}
                  onCancel={backToList}
                />
              ) : isActive && mode.type === "deleting" ? (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <p>
                    Delete “{folder.name}”? Its files are kept, without a
                    folder.
                  </p>
                  <div className="flex gap-1.5">
                    <PillButton
                      onClick={() => {
                        onDelete(folder.id);
                        backToList();
                      }}
                    >
                      Delete
                    </PillButton>
                    <PillButton onClick={backToList}>Cancel</PillButton>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span>{folder.name}</span>
                  <div className="flex gap-1.5">
                    <PillButton
                      disabled={isBusy}
                      aria-label={`Edit ${folder.name}`}
                      onClick={() =>
                        onModeChange({ type: "renaming", id: folder.id })
                      }
                    >
                      Edit
                    </PillButton>
                    <PillButton
                      disabled={isBusy}
                      aria-label={`Delete ${folder.name}`}
                      onClick={() =>
                        onModeChange({ type: "deleting", id: folder.id })
                      }
                    >
                      Delete
                    </PillButton>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

interface FolderNameFormProps {
  /** Read by screen readers, since the box has no visible label. */
  label: string;
  initialName: string;
  getError: (name: string) => string | null;
  onSave: (name: string) => void;
  onCancel: () => void;
}

/** Text box with Save and Cancel, used for both new and renamed folders. */
function FolderNameForm({
  label,
  initialName,
  getError,
  onSave,
  onCancel,
}: FolderNameFormProps) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = name.trim();
    const problem = getError(trimmed);
    if (problem) {
      setError(problem);
      return;
    }
    onSave(trimmed);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center justify-between gap-3">
        <input
          type="text"
          aria-label={label}
          aria-invalid={error !== null}
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
          }}
          autoFocus
          className="h-7 w-44 rounded border border-neutral-400 px-2 text-xs outline-none focus:border-neutral-900"
        />
        <div className="flex gap-1.5">
          <PillButton type="submit">Save</PillButton>
          <PillButton onClick={onCancel}>Cancel</PillButton>
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
