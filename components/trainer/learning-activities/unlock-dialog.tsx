"use client";

import { useId, useState, type FormEvent } from "react";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Modal } from "@/components/ui/modal";
import type { UnlockRecipient } from "@/types/learning-activities";

interface UnlockDialogProps {
  title: string;
  /** What is being unlocked, as it reads in a sentence, e.g. "learning activity". */
  subject: string;
  /** The facts in the table at the top, e.g. who it is assigned to now. */
  facts: { label: string; value: string }[];
  recipients: UnlockRecipient[];
  /** Receives the chosen person and the reason when "Unlock" is pressed. */
  onUnlock: (recipient: UnlockRecipient, reason: string) => void;
  onClose: () => void;
}

/**
 * Asks who a locked learning activity or plan should be unlocked to, and why.
 * Render it only while open.
 */
export function UnlockDialog({
  title,
  subject,
  facts,
  recipients,
  onUnlock,
  onClose,
}: UnlockDialogProps) {
  const reasonId = useId();
  const errorId = useId();
  // The first person starts chosen, as in the design.
  const [recipientId, setRecipientId] = useState(recipients[0]?.id ?? "");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const question = `Who should the ${subject} be unlocked to?`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const recipient = recipients.find(({ id }) => id === recipientId);
    if (!recipient) {
      setError("Choose who to unlock it to.");
      return;
    }
    if (!reason.trim()) {
      setError("Give a reason for unlocking.");
      return;
    }
    onUnlock(recipient, reason.trim());
  }

  return (
    <Modal open size="lg" title={title} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center text-xs text-neutral-900">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-500">
                {facts.map(({ label }) => (
                  <th
                    key={label}
                    scope="col"
                    className="px-3 py-2.5 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-neutral-200">
                {facts.map(({ label, value }) => (
                  <td key={label} className="px-3 py-3">
                    {value}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <fieldset>
          {/* The legend is for screen readers. The same text is shown by the paragraph. */}
          <legend className="sr-only">{question}</legend>
          <p aria-hidden="true" className="text-xs text-neutral-900">
            {question}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            {recipients.map((recipient) => (
              <label
                key={recipient.id}
                className="flex items-center gap-2 text-xs text-neutral-900"
              >
                <input
                  type="radio"
                  name="unlock-recipient"
                  checked={recipientId === recipient.id}
                  onChange={() => setRecipientId(recipient.id)}
                  className="size-3.5 accent-blue-600"
                />
                {recipient.name} ({recipient.role})
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={reasonId} className="text-xs text-neutral-900">
            Provide a reason for unlocking:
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
            Unlock
          </button>
        </div>
      </form>
    </Modal>
  );
}
