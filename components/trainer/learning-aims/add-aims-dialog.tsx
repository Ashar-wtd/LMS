"use client";

import { useId, useState } from "react";
import { Minus, Plus, Search } from "lucide-react";
import {
  smallButtonClass,
  smallDangerButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Modal } from "@/components/ui/modal";
import { toggleId } from "@/lib/criteria-tree";
import type { AimOption } from "@/types/learning-aims";

interface AddAimsDialogProps {
  /** Every learning aim that can be chosen. */
  options: AimOption[];
  /** Ids of the aims the learner has now. */
  selectedIds: string[];
  /** Receives the ids that are in "Selected learning aims" when "Save" is pressed. */
  onSave: (selectedIds: string[]) => void;
  onClose: () => void;
}

/**
 * "Add more learning aims": two lists. Tick aims on the left and press "Add"
 * to move them across, or tick them on the right and press "Remove".
 * Render it only while open.
 */
export function AddAimsDialog({
  options,
  selectedIds: initialSelectedIds,
  onSave,
  onClose,
}: AddAimsDialogProps) {
  const searchId = useId();
  const [selectedIds, setSelectedIds] = useState(initialSelectedIds);
  // The ticks in each list, waiting for "Add" or "Remove".
  const [tickedToAdd, setTickedToAdd] = useState<string[]>([]);
  const [tickedToRemove, setTickedToRemove] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const available = options.filter(
    ({ id, label }) =>
      !selectedIds.includes(id) && label.toLowerCase().includes(query),
  );
  // Keep the right-hand list in the order the aims were chosen.
  const selected = selectedIds.flatMap(
    (id) => options.find((option) => option.id === id) ?? [],
  );
  const isAllTicked =
    selected.length > 0 && tickedToRemove.length === selected.length;

  function handleAdd() {
    setSelectedIds([...selectedIds, ...tickedToAdd]);
    setTickedToAdd([]);
  }

  function handleRemove() {
    setSelectedIds(selectedIds.filter((id) => !tickedToRemove.includes(id)));
    setTickedToRemove([]);
  }

  return (
    <Modal open size="lg" title="Add more learning aims" onClose={onClose}>
      <div className="grid gap-4 md:grid-cols-2">
        <section>
          <h3 className="text-xs font-semibold text-neutral-900">
            Available learning aims
          </h3>
          <div className="relative mt-2 max-w-52">
            <label htmlFor={searchId} className="sr-only">
              Search available learning aims
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              className="h-7 w-full rounded-md border border-neutral-300 bg-white pl-2 pr-7 text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900"
            />
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-neutral-500"
            />
          </div>

          <AimChecklist
            aims={available}
            tickedIds={tickedToAdd}
            onToggle={(id) => setTickedToAdd((ids) => toggleId(ids, id))}
            emptyText={
              query
                ? "No learning aims match the search."
                : "Every learning aim is selected."
            }
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={tickedToAdd.length === 0}
            className={`${smallButtonClass} mt-3`}
          >
            Add
            <Plus className="size-3.5" aria-hidden="true" />
          </button>
        </section>

        <section className="rounded-lg border border-neutral-200 p-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-neutral-900">
            <input
              type="checkbox"
              checked={isAllTicked}
              onChange={() =>
                setTickedToRemove(
                  isAllTicked ? [] : selected.map(({ id }) => id),
                )
              }
              disabled={selected.length === 0}
              aria-label="Tick every selected learning aim"
              className="size-4 accent-neutral-900"
            />
            <h3>Selected learning aims</h3>
          </label>

          <AimChecklist
            aims={selected}
            tickedIds={tickedToRemove}
            onToggle={(id) => setTickedToRemove((ids) => toggleId(ids, id))}
            emptyText="No learning aims are selected."
          />
          <button
            type="button"
            onClick={handleRemove}
            disabled={tickedToRemove.length === 0}
            className={`${smallDangerButtonClass} mt-3 disabled:pointer-events-none disabled:opacity-40`}
          >
            Remove
            <Minus className="size-3.5" aria-hidden="true" />
          </button>
        </section>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={onClose}
          className={smallSecondaryButtonClass}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onSave(selectedIds)}
          className={smallButtonClass}
        >
          Save
        </button>
      </div>
    </Modal>
  );
}

interface AimChecklistProps {
  aims: AimOption[];
  tickedIds: string[];
  onToggle: (id: string) => void;
  emptyText: string;
}

function AimChecklist({
  aims,
  tickedIds,
  onToggle,
  emptyText,
}: AimChecklistProps) {
  if (aims.length === 0) {
    return <p className="mt-3 text-xs text-neutral-500">{emptyText}</p>;
  }

  return (
    <ul className="mt-3 space-y-2.5">
      {aims.map((aim) => (
        <li key={aim.id}>
          <label className="flex items-start gap-2 text-xs text-neutral-900">
            <input
              type="checkbox"
              checked={tickedIds.includes(aim.id)}
              onChange={() => onToggle(aim.id)}
              className="mt-0.5 size-4 shrink-0 accent-neutral-900"
            />
            {aim.label}
          </label>
        </li>
      ))}
    </ul>
  );
}
