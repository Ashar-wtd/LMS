"use client";

import { useState } from "react";
import { ChevronDown, CircleMinus, CirclePlus } from "lucide-react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { GAP_PROGRESS_STYLES } from "@/config/progress";
import { cn } from "@/lib/cn";
import { toggleId } from "@/lib/criteria-tree";
import {
  filterGapTree,
  getFirstGapPath,
  getGapNodeIds,
} from "@/lib/gap-analysis";
import type {
  GapCriterion,
  GapFilters,
  GapNode,
  GapProgress,
} from "@/types/progress";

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
        <ul className="grid gap-x-6 gap-y-2 rounded-lg border border-neutral-200 p-3 text-xs text-neutral-900 md:grid-flow-col md:grid-rows-2">
          {(Object.keys(GAP_PROGRESS_STYLES) as GapProgress[]).map(
            (progress) => (
              <li key={progress} className="flex items-center gap-2.5">
                <ProgressBadge progress={progress} isDecorative />
                {GAP_PROGRESS_STYLES[progress].label}
              </li>
            ),
          )}
        </ul>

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

const headerClass =
  "px-3 py-2 font-normal [&:not(:first-child)]:border-l [&:not(:first-child)]:border-neutral-200";

function CriteriaTable({ criteria }: { criteria: GapCriterion[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-center text-xs text-neutral-900">
        <thead>
          <tr className="border-b border-neutral-200 text-neutral-500">
            <th scope="col" className={`${headerClass} text-left`}>
              Criteria
            </th>
            <th scope="col" className={`${headerClass} w-52`}>
              Supporting Evidence
            </th>
            <th scope="col" className={`${headerClass} w-24`}>
              Progress
            </th>
          </tr>
        </thead>
        <tbody>
          {criteria.map((criterion) => (
            <tr key={criterion.id} className="border-b border-neutral-200">
              <th
                scope="row"
                className="max-w-md px-3 py-3 text-left font-normal"
              >
                {criterion.label}
              </th>
              <td className="px-3 py-3">
                <ul className="flex flex-wrap justify-center gap-1.5">
                  {criterion.evidenceCodes.map((code) => (
                    <li
                      key={code}
                      className="rounded-md bg-neutral-900 px-1.5 py-0.5 text-[10px] font-medium text-white"
                    >
                      {code}
                    </li>
                  ))}
                </ul>
              </td>
              <td className="px-3 py-3">
                <ProgressBadge progress={criterion.progress} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface ProgressBadgeProps {
  progress: GapProgress;
  /** In the key the meaning is written beside the badge, so it needs no label of its own. */
  isDecorative?: boolean;
}

/** Coloured square with the letter of a gap analysis state. */
function ProgressBadge({ progress, isDecorative = false }: ProgressBadgeProps) {
  const { letter, label, className } = GAP_PROGRESS_STYLES[progress];

  return (
    <span
      aria-hidden={isDecorative || undefined}
      title={isDecorative ? undefined : label}
      className={cn(
        "inline-flex size-5 shrink-0 items-center justify-center rounded text-[11px] font-medium",
        className,
      )}
    >
      {letter}
      {!isDecorative && <span className="sr-only">: {label}</span>}
    </span>
  );
}
