"use client";

import { useState, type FormEvent } from "react";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import {
  CompactField,
  compactControlClass,
} from "@/components/ui/compact-field";
import { Modal } from "@/components/ui/modal";
import { EVENT_TONES } from "@/config/calendar";
import type { CalendarEvent, EventTone } from "@/types/calendar";

type NewEvent = Omit<CalendarEvent, "id">;

interface AddEventDialogProps {
  /** The day the new event starts on, unless another is chosen. */
  date: string;
  onAdd: (event: NewEvent) => void;
  onClose: () => void;
}

/**
 * Pop-up for adding an event to the calendar. Render it only while it is
 * wanted, so it starts blank each time.
 * TODO: this form is not in the design, which only shows the "Add event" button.
 */
export function AddEventDialog({ date, onAdd, onClose }: AddEventDialogProps) {
  const [draft, setDraft] = useState<NewEvent>({
    title: "",
    date,
    startTime: "09:00",
    endTime: "10:00",
    tone: "green",
  });
  const [error, setError] = useState("");

  function change(changes: Partial<NewEvent>) {
    setDraft({ ...draft, ...changes });
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = draft.title.trim();
    if (!title) return setError("Enter a name for the event.");
    if (!draft.date) return setError("Choose a date.");
    if (!draft.startTime || !draft.endTime) {
      return setError("Choose when the event starts and ends.");
    }
    // Times on the 24-hour clock sort like text.
    if (draft.endTime <= draft.startTime) {
      return setError("The event must end after it starts.");
    }

    onAdd({ ...draft, title });
    onClose();
  }

  return (
    <Modal open onClose={onClose} title="Add event">
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <CompactField label="Event name">
          <input
            type="text"
            value={draft.title}
            onChange={(event) => change({ title: event.target.value })}
            autoFocus
            className={compactControlClass}
          />
        </CompactField>

        <div className="grid grid-cols-3 gap-3">
          <CompactField label="Date">
            <input
              type="date"
              value={draft.date}
              onChange={(event) => change({ date: event.target.value })}
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Starts">
            <input
              type="time"
              value={draft.startTime}
              onChange={(event) => change({ startTime: event.target.value })}
              className={compactControlClass}
            />
          </CompactField>
          <CompactField label="Ends">
            <input
              type="time"
              value={draft.endTime}
              onChange={(event) => change({ endTime: event.target.value })}
              className={compactControlClass}
            />
          </CompactField>
        </div>

        <CompactField label="Colour">
          <select
            value={draft.tone}
            onChange={(event) =>
              change({ tone: event.target.value as EventTone })
            }
            className={compactControlClass}
          >
            {Object.entries(EVENT_TONES).map(([tone, { label }]) => (
              <option key={tone} value={tone}>
                {label}
              </option>
            ))}
          </select>
        </CompactField>

        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button type="submit" className={smallButtonClass}>
            Add event
          </button>
          <button
            type="button"
            onClick={onClose}
            className={smallSecondaryButtonClass}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
