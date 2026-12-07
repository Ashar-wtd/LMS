import type { CriteriaNode } from "@/types/templates";

/** True for a criterion, which can be ticked. Branches have `children`. */
export function isCriterion(node: CriteriaNode): boolean {
  return node.children === undefined;
}

/** Every criterion under the given nodes, in display order. */
export function getCriteria(nodes: CriteriaNode[]): CriteriaNode[] {
  return nodes.flatMap((node) =>
    node.children ? getCriteria(node.children) : [node],
  );
}

/** Ids of every branch under the given nodes, for "Expand all". */
export function getBranchIds(nodes: CriteriaNode[]): string[] {
  return nodes.flatMap((node) =>
    node.children ? [node.id, ...getBranchIds(node.children)] : [],
  );
}

/** Ids of the branches that lead down to the first criterion, so it starts in view. */
export function getFirstPathIds(nodes: CriteriaNode[]): string[] {
  for (const node of nodes) {
    if (!node.children) continue;

    const leadsToCriterion = getCriteria(node.children).length > 0;
    if (leadsToCriterion) return [node.id, ...getFirstPathIds(node.children)];
  }
  return [];
}
