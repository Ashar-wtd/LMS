import type { LearnerCourses } from "@/types/courses";

/**
 * The signed-in learner's courses. Sample copied from the design: nothing
 * assigned, and three courses to start.
 * TODO: replace with a call to the courses API.
 */
export async function getOwnCourses(): Promise<LearnerCourses> {
  const course = (id: string) => ({
    id,
    title: "BRITISH VALUES",
    progressPercent: 51,
    hasStarted: false,
  });

  return {
    assigned: [],
    available: [course("1"), course("2"), course("3")],
  };
}
