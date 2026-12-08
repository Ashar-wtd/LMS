"use client";

import { useState } from "react";
import { ChevronDown, CircleMinus, CirclePlus } from "lucide-react";
import {
  CriteriaTable,
  ProgressKey,
} from "@/components/trainer/progress/gap-criteria";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/cn";
import { toggleId } from "@/lib/criteria-tree";
import {
  filterGapTree,
  getFirstGapPath,
  getGapNodeIds,
} from "@/lib/gap-analysis";
import type { GapFilters, GapNode } from "@/types/progress";

const BASED_ON_OPTIONS = [
  { value: "", label: "All" },
  { value: "criteria", label: "Criteria" },
  { value: "range", label: "Range" },
  { value: "knowledge", label: "Knowledge" },
  { value: "scope", label: "Scope" },
];

const STATUS_OPTIONS = [
  { value: "not-completed", label: "Not completed" },
  { value: "completed", label: "Completed" },
  { value: "not-required", label: "Not required" },
  { value: "", label: "Show all" },
];

interface GapAnalysisProps {
  tree: GapNode[];
}

/** Gap Analysis: two filters, the key, and a tree that opens down to tables of criteria. */
export function GapAnalysis({ tree }: GapAnalysisProps) {
  const [filters, setFilters] = useState<GapFilters>({
    basedOn: "",
    status: "",
  });
  const [expandedIds, setExpandedIds] = useState(() => getFirstGapPath(tree));

  const allIds = getGapNodeIds(tree);
  const isAllExpanded = allIds.every((id) => expandedIds.includes(id));

  return (
    <Panel
      title="Filters"
      action={
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <InlineSelect
            label="Based on:"
            value={filters.basedOn}
            onChange={(basedOn) =>
              setFilters({
                ...filters,
                basedOn: basedOn as GapFilters["basedOn"],
              })
            }
            options={BASED_ON_OPTIONS}
          />
          <InlineSelect
            label="Status:"
            value={filters.status}
            onChange={(status) =>
              setFilters({ ...filters, status: status as GapFilters["status"] })
            }
            options={STATUS_OPTIONS}
          />
        </div>
      }
    >
      <div className="space-y-4">
        <ProgressKey />

        <button
          type="button"
          onClick={() => setExpandedIds(isAllExpanded ? [] : allIds)}
          className={smallButtonClass}
        >
          {isAllExpanded ? "Collapse all" : "Expand all"}
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5", isAllExpanded && "rotate-180")}
          />
        </button>

        <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
          {filterGapTree(tree, filters).map((node) => (
            <GapTreeNode
              key={node.id}
              node={node}
              expandedIds={expandedIds}
              onToggle={(id) => setExpandedIds((ids) => toggleId(ids, id))}
            />
          ))}
        </ul>
      </div>
    </Panel>
  );
}

interface GapTreeNodeProps {
  node: GapNode;
  expandedIds: string[];
  onToggle: (id: string) => void;
}

/** One line of the tree. Opened, it shows its branches, or its table of criteria. */
function GapTreeNode({ node, expandedIds, onToggle }: GapTreeNodeProps) {
  const isExpanded = expandedIds.includes(node.id);
  const ToggleIcon = isExpanded ? CircleMinus : CirclePlus;
  const children = node.children ?? [];
  const criteria = node.criteria ?? [];

  return (
    <li>
      <button
        type="button"
        onClick={() => onToggle(node.id)}
        aria-expanded={isExpanded}
        className="flex w-full items-center gap-3 py-2.5 text-left text-xs text-neutral-900 hover:bg-neutral-50"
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

      {isExpanded && (
        <div className="pb-2 pl-6">
          {children.length > 0 && (
            <ul>
              {children.map((child) => (
                <GapTreeNode
                  key={child.id}
                  node={child}
                  expandedIds={expandedIds}
                  onToggle={onToggle}
                />
              ))}
            </ul>
          )}
          {criteria.length > 0 && <CriteriaTable criteria={criteria} />}
          {children.length === 0 && criteria.length === 0 && (
            <p className="py-1.5 pl-4 text-xs text-neutral-500">
              Nothing to show here for these filters.
            </p>
          )}
        </div>
      )}
    </li>
  );
}
