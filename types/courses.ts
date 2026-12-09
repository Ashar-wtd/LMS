/** A course a learner can take in the portal. */
export interface Course {
  id: string;
  title: string;
  /** 0 to 100. */
  progressPercent: number;
  hasStarted: boolean;
}

/** What the learner's Courses page shows. */
export interface LearnerCourses {
  /** Courses the learner's tutor has assigned to them. */
  assigned: Course[];
  /** Every course the learner is free to start. */
  available: Course[];
}
