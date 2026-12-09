"use client";

import { useState } from "react";
import { CriteriaTree } from "@/components/trainer/templates/criteria-tree";
import { ExpandAllButton } from "@/components/trainer/templates/expand-all-button";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { LongTextField } from "@/components/ui/long-text-field";
import { Modal } from "@/components/ui/modal";
import { getBranchIds, getPathIdsTo, toggleId } from "@/lib/criteria-tree";
import type { CriteriaNode } from "@/types/templates";

/** What the dialog hands back: the ticked criteria and the evidence text. */
export interface CriteriaChoice {
  criteriaIds: string[];
  evidence: string;
}

interface SetCriteriaDialogProps {
  /** Learning aims at the top level, then units, outcomes and criteria. */
  tree: CriteriaNode[];
  /** What is ticked and written when the dialog opens. */
  initial: CriteriaChoice;
  /** Receives the choice. "Save & Quit" then closes the dialog, "Save" leaves it open. */
  onSave: (choice: CriteriaChoice) => void;
  onClose: () => void;
}

/**
 * "Set Criteria": the tree of what a learning activity can be mapped to, with
 * a tick box on each criterion, and the evidence box under it. Render it only
 * while open.
 */
export function SetCriteriaDialog({
  tree,
  initial,
  onSave,
  onClose,
}: SetCriteriaDialogProps) {
  // The tree starts closed, as in the design, apart from the branches that
  // hold criteria already ticked.
  const [expandedIds, setExpandedIds] = useState(() =>
    getPathIdsTo(tree, initial.criteriaIds),
  );
  const [criteriaIds, setCriteriaIds] = useState(initial.criteriaIds);
  const [evidence, setEvidence] = useState(initial.evidence);
  const [notice, setNotice] = useState("");

  function save() {
    onSave({ criteriaIds, evidence });
  }

  return (
    <Modal open size="lg" title="Set Criteria" onClose={onClose}>
      <div className="space-y-4">
        <ExpandAllButton
          branchIds={getBranchIds(tree)}
          expandedIds={expandedIds}
          onChange={setExpandedIds}
        />

        <CriteriaTree
          nodes={tree}
          expandedIds={expandedIds}
          selectedIds={criteriaIds}
          onToggleExpanded={(id) => setExpandedIds((ids) => toggleId(ids, id))}
          onToggleSelected={(id) => {
            setCriteriaIds((ids) => toggleId(ids, id));
            setNotice("");
          }}
        />

        <div>
          <h3 className="rounded-lg bg-neutral-100 px-3 py-2 text-sm font-semibold text-neutral-900">
            Evidence
          </h3>
          <div className="mt-2">
            <LongTextField
              label="Evidence"
              hideLabel
              name="criteria-evidence"
              rows={4}
              value={evidence}
              onChange={(text) => {
                setEvidence(text);
                setNotice("");
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <p role="status" className="mr-auto text-xs text-neutral-600">
            {notice}
          </p>
          <button
            type="button"
            onClick={() => {
              save();
              onClose();
            }}
            className={smallButtonClass}
          >
            Save & Quit
          </button>
          <button
            type="button"
            onClick={() => {
              save();
              setNotice(
                criteriaIds.length === 1
                  ? "1 criterion is set on the activity."
                  : `${criteriaIds.length} criteria are set on the activity.`,
              );
            }}
            className={smallButtonClass}
          >
            Save
          </button>
          <button
            type="button"
            onClick={onClose}
            className={smallSecondaryButtonClass}
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
}
