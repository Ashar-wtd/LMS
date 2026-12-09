"use client";

import { useId, useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/modal";
import { PillButton } from "@/components/ui/pill-button";
import { USER_STATUS_OPTIONS, type UserStatus } from "@/config/user-status";
import { cn } from "@/lib/cn";

interface SetStatusDialogProps {
  onClose: () => void;
}

/**
 * "Set a Status" pop-up, opened from the user menu: whether others see the
 * user's status, which status it is, and an out of office message.
 * TODO: nothing is loaded or sent yet. Start from the user's saved status,
 * and save through the API in `handleSubmit`.
 */
export function SetStatusDialog({ onClose }: SetStatusDialogProps) {
  const messageId = useId();
  const [isVisible, setIsVisible] = useState(true);
  const [status, setStatus] = useState<UserStatus>("online");
  const [outOfOfficeMessage, setOutOfOfficeMessage] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Your status was not saved. Saving is not connected to a server yet.",
    );
  }

  return (
    <Modal open onClose={onClose} title="Set a Status">
      <form
        onSubmit={handleSubmit}
        onChange={() => setNotice("")}
        className="space-y-3 text-xs text-neutral-900"
      >
        <label className="flex items-center gap-3">
          Show my online status:
          <input
            type="checkbox"
            role="switch"
            checked={isVisible}
            onChange={(event) => setIsVisible(event.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={cn(
              "flex h-4 w-7 items-center rounded-full p-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-neutral-900",
              isVisible ? "justify-end bg-neutral-900" : "bg-neutral-300",
            )}
          >
            <span className="size-3 rounded-full bg-white" />
          </span>
        </label>

        <fieldset className="space-y-3">
          <legend className="sr-only">Status</legend>
          {USER_STATUS_OPTIONS.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 pl-1">
              <input
                type="radio"
                name="status"
                checked={status === value}
                onChange={() => setStatus(value)}
                className="size-4 accent-neutral-900"
              />
              {label}
            </label>
          ))}
        </fieldset>

        <div>
          <label htmlFor={messageId} className="text-[11px] text-neutral-700">
            Out of office message:
          </label>
          <textarea
            id={messageId}
            rows={2}
            value={outOfOfficeMessage}
            onChange={(event) => setOutOfOfficeMessage(event.target.value)}
            className="mt-1 block w-full resize-y rounded-md border border-neutral-300 px-2.5 py-1.5 text-xs outline-none focus:border-neutral-900"
          />
        </div>

        <p role="status" className="text-red-600 empty:hidden">
          {notice}
        </p>

        <div className="flex gap-1.5">
          <PillButton type="submit">Save</PillButton>
          <PillButton onClick={onClose}>Cancel</PillButton>
        </div>
      </form>
    </Modal>
  );
}
