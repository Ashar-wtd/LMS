import type { AssignableLearner } from "@/types/templates";

/** Capital letters of a method name: "Product Evidence" becomes "PE". */
export function getMethodCode(method: string): string {
  return method
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/** Learners in the chosen cohort ("" means all cohorts) who pass every given check. */
export function filterLearners(
  learners: AssignableLearner[],
  cohortId: string,
  checks: ((learner: AssignableLearner) => boolean)[],
): AssignableLearner[] {
  return learners.filter(
    (learner) =>
      (!cohortId || learner.cohortId === cohortId) &&
      checks.every((check) => check(learner)),
  );
}
