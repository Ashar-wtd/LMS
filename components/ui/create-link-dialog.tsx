"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Modal } from "@/components/ui/modal";
import { PillButton } from "@/components/ui/pill-button";
import { parseWebAddress } from "@/lib/evidence";

interface CreateLinkDialogProps {
  open: boolean;
  onClose: () => void;
  /** Receives the web address once it has been checked. */
  onCreate: (url: string) => void;
}

/** Dialog that asks for a web address to add as a link. */
export function CreateLinkDialog({
  open,
  onClose,
  onCreate,
}: CreateLinkDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title="Create a link">
      <CreateLinkFields onClose={onClose} onCreate={onCreate} />
    </Modal>
  );
}

/**
 * The dialog's content. It is deliberately not a <form>: the dialog can be
 * opened from inside another form (as on My Profile), and forms cannot be nested.
 */
function CreateLinkFields({
  onClose,
  onCreate,
}: Omit<CreateLinkDialogProps, "open">) {
  const inputId = useId();
  const errorId = useId();
  const [value, setValue] = useState("");
  const [hasError, setHasError] = useState(false);

  function create() {
    const url = parseWebAddress(value);
    if (!url) {
      setHasError(true);
      return;
    }
    onCreate(url);
    onClose();
  }

  /** Enter creates the link, and must not submit a form the dialog sits in. */
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;

    event.preventDefault();
    create();
  }

  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-center text-xs text-neutral-900"
      >
        Type the full web address (URL) of the website or page to link to:
      </label>
      <input
        id={inputId}
        type="url"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setHasError(false);
        }}
        onKeyDown={handleKeyDown}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        autoFocus
        className="mt-2 h-8 w-full rounded-md border border-neutral-300 px-2.5 text-xs outline-none focus:border-neutral-900"
      />
      {hasError && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-600">
          Enter a full web address that starts with http:// or https://
        </p>
      )}

      <p className="mt-3 text-xs font-semibold">Examples:</p>
      <p className="mt-1 text-[11px] leading-relaxed text-neutral-600">
        http://www.google.co.uk
        <br />
        http://myintranet/somepage.htm
      </p>

      <div className="mt-3 flex justify-end gap-1.5 border-b border-neutral-200 pb-3">
        <PillButton onClick={create}>Create</PillButton>
        <PillButton onClick={onClose}>Cancel</PillButton>
      </div>
    </div>
  );
}
