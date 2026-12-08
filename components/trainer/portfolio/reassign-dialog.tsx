"use client";

import { useId, useState, type FormEvent } from "react";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Modal } from "@/components/ui/modal";

/** Who a unit summary is handed to when it is reassigned. */
export const REASSIGN_TO = "Trainer";

interface ReassignDialogProps {
  /** Who the unit summary is waiting for now, e.g. "Learner/Trainer". */
  pendingFrom: string;
  /** Receives the reason when "Reassign" is pressed. */
  onReassign: (reason: string) => void;
  onClose: () => void;
}

/**
 * "Reassign Action": hands a unit summary back to the trainer, which removes
 * its signatures. Render it only while open.
 */
export function ReassignDialog({
  pendingFrom,
  onReassign,
  onClose,
}: ReassignDialogProps) {
  const reasonId = useId();
  const errorId = useId();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isConfirmed) {
      setError(`Tick "${REASSIGN_TO}" to reassign the action.`);
      return;
    }
    if (!reason.trim()) {
      setError("Give a reason for reassigning.");
      return;
    }
    onReassign(reason.trim());
  }

  return (
    <Modal open size="lg" title="Reassign Action" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <p className="text-xs text-neutral-900">
          The Unit Summary is pending action from:{" "}
          <strong className="font-semibold">{pendingFrom}</strong>
        </p>

        <fieldset>
          {/* The legend is for screen readers. The same text is shown by the paragraph. */}
          <legend className="sr-only">Reassign action to:</legend>
          <p aria-hidden="true" className="text-xs text-neutral-900">
            Reassign action to:
          </p>
          <label className="mt-2 flex items-center gap-2 text-xs text-neutral-900">
            <input
              type="checkbox"
              checked={isConfirmed}
              onChange={(event) => setIsConfirmed(event.target.checked)}
              className="size-3.5 accent-neutral-900"
            />
            {REASSIGN_TO} (removes all signatures)
          </label>
        </fieldset>

        <div>
          <label htmlFor={reasonId} className="text-xs text-neutral-900">
            Provide a reason for reassigning:
          </label>
          <textarea
            id={reasonId}
            rows={3}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            aria-required="true"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className="mt-2 block w-full resize-y rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-neutral-900"
          />
        </div>

        {error && (
          <p id={errorId} role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className={smallSecondaryButtonClass}
          >
            Cancel
          </button>
          <button type="submit" className={smallButtonClass}>
            Reassign
          </button>
        </div>
      </form>
    </Modal>
  );
}
