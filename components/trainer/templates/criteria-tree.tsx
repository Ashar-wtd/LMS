import { ChevronDown, CircleMinus, CirclePlus } from "lucide-react";
import { cn } from "@/lib/cn";
import { isCriterion } from "@/lib/criteria-tree";
import type { CriteriaNode } from "@/types/templates";

interface CriteriaTreeProps {
  /** Learning aims at the top level, then units, sections and criteria. */
  nodes: CriteriaNode[];
  /** Ids of the branches that are open. */
  expandedIds: string[];
  /** Ids of the criteria that are ticked. */
  selectedIds: string[];
  onToggleExpanded: (id: string) => void;
  onToggleSelected: (id: string) => void;
}

/** Tree of learning aims and units, with a tick box on each criterion. */
export function CriteriaTree({ nodes, ...shared }: CriteriaTreeProps) {
  return (
    <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
      {nodes.map((node) => (
        <TreeNode key={node.id} node={node} {...shared} />
      ))}
    </ul>
  );
}

interface TreeNodeProps extends Omit<CriteriaTreeProps, "nodes"> {
  node: CriteriaNode;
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
