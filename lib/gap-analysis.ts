import type {
  GapCriterion,
  GapFilters,
  GapNode,
  GapProgress,
} from "@/types/progress";

/** The gap analysis states each "Status" choice lets through. */
const STATUS_PROGRESS: Record<
  Exclude<GapFilters["status"], "">,
  GapProgress[]
> = {
  completed: ["counting"],
  "not-completed": ["pending", "none"],
  "not-required": ["not-required"],
};

function matches(criterion: GapCriterion, filters: GapFilters): boolean {
  const { basedOn, status } = filters;

  return (
    (!basedOn || criterion.kind === basedOn) &&
    (!status || STATUS_PROGRESS[status].includes(criterion.progress))
  );
}

/** The tree with only the criteria that match the filters. Every branch is kept. */
export function filterGapTree(
  nodes: GapNode[],
  filters: GapFilters,
): GapNode[] {
  return nodes.map((node) => ({
    ...node,
    children: node.children && filterGapTree(node.children, filters),
    criteria: node.criteria?.filter((criterion) => matches(criterion, filters)),
  }));
}

/** Ids of every line of the tree, for "Expand all". */
export function getGapNodeIds(nodes: GapNode[]): string[] {
  return nodes.flatMap((node) => [
    node.id,
    ...getGapNodeIds(node.children ?? []),
  ]);
}

/** Ids of the lines that lead down to the first criteria, so they start in view. */
export function getFirstGapPath(nodes: GapNode[]): string[] {
  for (const node of nodes) {
    if (node.criteria?.length) return [node.id];

    const path = getFirstGapPath(node.children ?? []);
    if (path.length > 0) return [node.id, ...path];
  }
  return [];
}
