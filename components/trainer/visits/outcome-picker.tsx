"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { CriteriaTree } from "@/components/trainer/templates/criteria-tree";
import {
  primaryButtonClass,
  secondaryButtonClass,
  smallButtonClass,
} from "@/components/ui/button-styles";
import { cn } from "@/lib/cn";
import {
  getBranchIds,
  getCriteria,
  getFirstPathIds,
  toggleId,
  toOutcomeTree,
  withoutCriteria,
} from "@/lib/criteria-tree";
import type { CriteriaNode } from "@/types/templates";

const SCOPES = {
  all: "All Criteria",
  outcomes: "Units/ Outcomes",
  incomplete: "Incomplete Criteria",
};

type Scope = keyof typeof SCOPES;

interface OutcomePickerProps {
  /** Learning aims at the top level, then units, sections and criteria. */
  tree: CriteriaNode[];
  /** Criteria the learner has finished, hidden under "Incomplete Criteria". */
  completedCriteriaIds: string[];
  initialSelectedIds: string[];
  initialEvidence: string;
  /** Receives the ticked lines and the evidence text when "Continue" is pressed. */
  onContinue: (selectedIds: string[], evidence: string) => void;
  onCancel: () => void;
}

/** "Select Outcome": maps a task to criteria, or to whole units and outcomes. */
export function OutcomePicker({
  tree,
  completedCriteriaIds,
  initialSelectedIds,
  initialEvidence,
  onContinue,
  onCancel,
}: OutcomePickerProps) {
  const evidenceId = useId();
  const [scope, setScope] = useState<Scope>("incomplete");
  const [selectedIds, setSelectedIds] = useState(initialSelectedIds);
  const [expandedIds, setExpandedIds] = useState(() => getFirstPathIds(tree));
  const [evidence, setEvidence] = useState(initialEvidence);

  const visibleTree =
    scope === "outcomes"
      ? toOutcomeTree(tree)
      : scope === "incomplete"
        ? withoutCriteria(tree, completedCriteriaIds)
        : tree;

  const allBranchIds = getBranchIds(visibleTree);
  const isAllExpanded = allBranchIds.every((id) => expandedIds.includes(id));

  function handleContinue() {
    // Ticks on lines that the current choice of "Select" hides are dropped.
    const tickableIds = getCriteria(visibleTree).map(({ id }) => id);
    onContinue(
      selectedIds.filter((id) => tickableIds.includes(id)),
      evidence,
    );
  }

  return (
    <div className="space-y-4">
      <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-900">
        <legend className="float-left mr-4">Select:</legend>
        {(Object.keys(SCOPES) as Scope[]).map((key) => (
          <label key={key} className="flex items-center gap-1.5">
            <input
              type="radio"
              name="outcome-scope"
              checked={scope === key}
              onChange={() => setScope(key)}
              className="size-3.5 accent-neutral-900"
            />
            {SCOPES[key]}
          </label>
        ))}
      </fieldset>

      <button
        type="button"
        onClick={() => setExpandedIds(isAllExpanded ? [] : allBranchIds)}
        className={smallButtonClass}
      >
        {isAllExpanded ? "Collapse all" : "Expand all"}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5", isAllExpanded && "rotate-180")}
        />
      </button>

      <CriteriaTree
        nodes={visibleTree}
        expandedIds={expandedIds}
        selectedIds={selectedIds}
        onToggleExpanded={(id) => setExpandedIds((ids) => toggleId(ids, id))}
        onToggleSelected={(id) => setSelectedIds((ids) => toggleId(ids, id))}
      />

      <div>
        <label
          htmlFor={evidenceId}
          className="block rounded-lg bg-neutral-100 px-3 py-2 text-sm font-semibold text-neutral-900"
        >
          Evidence
        </label>
        {/* TODO: the design shows a formatting toolbar here. See LongTextField. */}
        <textarea
          id={evidenceId}
          rows={4}
          value={evidence}
          onChange={(event) => setEvidence(event.target.value)}
          placeholder="Write here"
          className="mt-2 block w-full resize-y rounded-lg border border-neutral-200 bg-neutral-100 px-4 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={handleContinue}
          className={primaryButtonClass}
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={secondaryButtonClass}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
