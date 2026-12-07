"use client";

import { Avatar } from "@/components/ui/avatar";
import { smallButtonClass } from "@/components/ui/button-styles";
import type { AssignableLearner } from "@/types/templates";

interface LearnerPickerProps {
  learners: AssignableLearner[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
  /** Allow only one learner to be ticked at a time. */
  single?: boolean;
}

/** Tick boxes for choosing learners, with "Select all" and "Deselect all". */
export function LearnerPicker({
  learners,
  selectedIds,
  onChange,
  single = false,
}: LearnerPickerProps) {
  function toggle(id: string) {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((other) => other !== id));
    } else {
      onChange(single ? [id] : [...selectedIds, id]);
    }
  }

  return (
    <fieldset>
      <legend className="sr-only">Learners</legend>

      <div className="flex gap-2">
        {!single && (
          <button
            type="button"
            onClick={() => onChange(learners.map(({ id }) => id))}
            className={smallButtonClass}
          >
            Select all
          </button>
        )}
        <button
          type="button"
          onClick={() => onChange([])}
          className={smallButtonClass}
        >
          Deselect all
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
        {learners.map((learner) => (
          <label
            key={learner.id}
            className="flex items-center gap-2 text-xs text-neutral-900"
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(learner.id)}
              onChange={() => toggle(learner.id)}
              className="size-4 accent-neutral-900"
            />
            <Avatar name={learner.name} src={learner.avatarUrl} size={24} />
            {learner.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
