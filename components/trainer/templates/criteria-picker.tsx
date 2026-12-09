"use client";

import { useState } from "react";
import { CriteriaTree } from "@/components/trainer/templates/criteria-tree";
import { ExpandAllButton } from "@/components/trainer/templates/expand-all-button";
import {
  primaryButtonClass,
  secondaryButtonClass,
} from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import {
  getBranchIds,
  getCriteria,
  getFirstPathIds,
  toggleId,
} from "@/lib/criteria-tree";
import type { CriteriaNode } from "@/types/templates";

interface CriteriaPickerProps {
  /** Learning aims at the top level, then units, sections and criteria. */
  tree: CriteriaNode[];
  /** Ids of the criteria that are ticked to begin with. */
  initialSelectedIds: string[];
  /** Receives the ticked criteria when "Save" is pressed. */
  onSave: (criteria: CriteriaNode[]) => void;
  onCancel: () => void;
}

/** "Set Criteria" screen: a tree of learning aims and units with tick boxes on the criteria. */
export function CriteriaPicker({
  tree,
  initialSelectedIds,
  onSave,
  onCancel,
}: CriteriaPickerProps) {
  // "" means "show every learning aim" and "show every unit".
  const [aimId, setAimId] = useState("");
  const [unitId, setUnitId] = useState("");
  const [selectedIds, setSelectedIds] = useState(initialSelectedIds);
  const [expandedIds, setExpandedIds] = useState(() => getFirstPathIds(tree));

  const selectedAim = tree.find((aim) => aim.id === aimId);
  const units = selectedAim?.children ?? [];

  // Narrow the tree to the chosen learning aim, and to the chosen unit within it.
  const visibleTree = !selectedAim
    ? tree
    : [
        {
          ...selectedAim,
          children: unitId ? units.filter((unit) => unit.id === unitId) : units,
        },
      ];

  function handleSave() {
    onSave(getCriteria(tree).filter(({ id }) => selectedIds.includes(id)));
  }

  return (
    <Panel title="Set Criteria" headingLevel="h1">
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <InlineSelect
            stacked
            label="(1) Use this menu to find the unit(s) you wish to map the question to:"
            value={aimId}
            onChange={(value) => {
              setAimId(value);
              setUnitId("");
            }}
            options={[
              { value: "", label: "All learning aims" },
              ...tree.map(({ id, label }) => ({ value: id, label })),
            ]}
          />
          <InlineSelect
            stacked
            label="(2) Select one or more units from this list"
            value={unitId}
            onChange={setUnitId}
            options={[
              { value: "", label: "All units" },
              ...units.map(({ id, label }) => ({ value: id, label })),
            ]}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-900">
            Select the criteria you wish to map to this question:
          </p>
          <ExpandAllButton
            branchIds={getBranchIds(visibleTree)}
            expandedIds={expandedIds}
            onChange={setExpandedIds}
            className="mt-2"
          />
        </div>

        <CriteriaTree
          nodes={visibleTree}
          expandedIds={expandedIds}
          selectedIds={selectedIds}
          onToggleExpanded={(id) => setExpandedIds((ids) => toggleId(ids, id))}
          onToggleSelected={(id) => setSelectedIds((ids) => toggleId(ids, id))}
        />

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className={primaryButtonClass}
          >
            Save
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
    </Panel>
  );
}
