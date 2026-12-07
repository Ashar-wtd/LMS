"use client";

import { useState } from "react";
import { ChevronDown, CircleMinus, CirclePlus } from "lucide-react";
import {
  primaryButtonClass,
  secondaryButtonClass,
  smallButtonClass,
} from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/cn";
import {
  getBranchIds,
  getCriteria,
  getFirstPathIds,
  isCriterion,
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

  const allBranchIds = getBranchIds(visibleTree);
  const isAllExpanded = allBranchIds.every((id) => expandedIds.includes(id));

  function toggle(ids: string[], id: string): string[] {
    return ids.includes(id)
      ? ids.filter((other) => other !== id)
      : [...ids, id];
  }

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
          <button
            type="button"
            onClick={() => setExpandedIds(isAllExpanded ? [] : allBranchIds)}
            className={cn(smallButtonClass, "mt-2")}
          >
            {isAllExpanded ? "Collapse all" : "Expand all"}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5", isAllExpanded && "rotate-180")}
            />
          </button>
        </div>

        <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
          {visibleTree.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              expandedIds={expandedIds}
              selectedIds={selectedIds}
              onToggleExpanded={(id) =>
                setExpandedIds((ids) => toggle(ids, id))
              }
              onToggleSelected={(id) =>
                setSelectedIds((ids) => toggle(ids, id))
              }
            />
          ))}
        </ul>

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

interface TreeNodeProps {
  node: CriteriaNode;
  expandedIds: string[];
  selectedIds: string[];
  onToggleExpanded: (id: string) => void;
  onToggleSelected: (id: string) => void;
}

/** One line of the tree: a tick box for a criterion, or a row that opens a branch. */
function TreeNode({ node, ...shared }: TreeNodeProps) {
  if (isCriterion(node)) {
    return (
      <li>
        <label className="flex items-start gap-3 py-2 text-xs text-neutral-900">
          <input
            type="checkbox"
            checked={shared.selectedIds.includes(node.id)}
            onChange={() => shared.onToggleSelected(node.id)}
            className="mt-0.5 size-4 shrink-0 accent-neutral-900"
          />
          <span className="max-w-xl">{node.label}</span>
        </label>
      </li>
    );
  }

  const isExpanded = shared.expandedIds.includes(node.id);
  const children = node.children ?? [];
  const ToggleIcon = isExpanded ? CircleMinus : CirclePlus;

  return (
    <li>
      <button
        type="button"
        onClick={() => shared.onToggleExpanded(node.id)}
        aria-expanded={isExpanded}
        className="flex w-full items-center gap-3 py-2 text-left text-xs text-neutral-900 hover:bg-neutral-50"
      >
        <ToggleIcon className="size-4 shrink-0" aria-hidden="true" />
        <span className="flex-1">{node.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "mr-2 size-3.5 shrink-0 text-neutral-500 transition-transform",
            isExpanded && "rotate-180",
          )}
        />
      </button>

      {isExpanded &&
        (children.length > 0 ? (
          <ul className="pl-6">
            {children.map((child) => (
              <TreeNode key={child.id} node={child} {...shared} />
            ))}
          </ul>
        ) : (
          <p className="py-2 pl-10 text-xs text-neutral-500">
            Nothing to show here yet.
          </p>
        ))}
    </li>
  );
}
