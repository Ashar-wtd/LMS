import type { CriteriaNode, Criterion } from "@/types/templates";

/** "[1.1b] Create proposals", or just the text when the code is already part of it. */
export function formatCriterion({ code, text }: Criterion): string {
  return code ? `[${code}] ${text}` : text;
}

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

/** Ids of the branches that lead down to any of the given criteria, so those start in view. */
export function getPathIdsTo(
  nodes: CriteriaNode[],
  criteriaIds: string[],
): string[] {
  return nodes.flatMap((node) => {
    const children = node.children;
    if (!children) return [];

    const below = getPathIdsTo(children, criteriaIds);
    const holdsOne = children.some(
      (child) => isCriterion(child) && criteriaIds.includes(child.id),
    );
    return holdsOne || below.length > 0 ? [node.id, ...below] : [];
  });
}

/** Adds the id to the list, or removes it when it is already there. */
export function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];
}

/**
 * The tree cut off above the criteria, so units and outcomes are the lines
 * that get ticked. A branch that holds only criteria becomes a tick box.
 */
export function toOutcomeTree(nodes: CriteriaNode[]): CriteriaNode[] {
  return nodes.map((node) => {
    const children = node.children;
    if (!children) return node;

    const holdsOnlyCriteria =
      children.length > 0 && children.every(isCriterion);
    return holdsOnlyCriteria
      ? { id: node.id, label: node.label }
      : { ...node, children: toOutcomeTree(children) };
  });
}

/** The tree without the criteria whose ids are given. */
export function withoutCriteria(
  nodes: CriteriaNode[],
  hiddenIds: string[],
): CriteriaNode[] {
  return nodes
    .filter((node) => !(isCriterion(node) && hiddenIds.includes(node.id)))
    .map((node) =>
      node.children
        ? { ...node, children: withoutCriteria(node.children, hiddenIds) }
        : node,
    );
}

/** Every line that can be ticked, with its label, for showing what was chosen. */
export function findNodes(
  nodes: CriteriaNode[],
  ids: string[],
): CriteriaNode[] {
  return nodes.flatMap((node) => [
    ...(ids.includes(node.id) ? [node] : []),
    ...findNodes(node.children ?? [], ids),
  ]);
}

/** The ticked criteria under one outcome, with the names that lead to it. */
export interface CriteriaGroup {
  /** Id of the outcome the criteria sit under. */
  id: string;
  /** The unit and the outcome, e.g. ["[Unit 01] Skills", "[1] IT"]. */
  tags: string[];
  criteria: CriteriaNode[];
}

/**
 * The ticked criteria, grouped by the outcome they sit directly under. Each
 * group is tagged with the branches that lead to it, leaving out the learning
 * aim at the top.
 */
export function groupSelectedCriteria(
  nodes: CriteriaNode[],
  selectedIds: string[],
  trail: string[] = [],
): CriteriaGroup[] {
  return nodes.flatMap((node) => {
    const children = node.children;
    if (!children) return [];

    const ticked = children.filter(
      (child) => isCriterion(child) && selectedIds.includes(child.id),
    );
    const here = [...trail, node.label];
    const deeper = groupSelectedCriteria(children, selectedIds, here);

    return ticked.length > 0
      ? [{ id: node.id, tags: here.slice(1), criteria: ticked }, ...deeper]
      : deeper;
  });
}
