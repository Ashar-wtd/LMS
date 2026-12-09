import type { Metadata } from "next";
import { CoursesIllustration } from "@/components/illustrations/courses-illustration";
import { CourseCard } from "@/components/learner/courses/course-card";
import { CourseCatalogue } from "@/components/learner/courses/course-catalogue";
import { EmptyState } from "@/components/ui/empty-state";
import { Panel } from "@/components/ui/panel";
import { LEARNER_COURSES_PATH } from "@/config/learner-nav";
import { getOwnCourses } from "@/lib/mock/courses";

export const metadata: Metadata = {
  title: "Courses",
};

/** The learner's courses: the ones their tutor assigned, then every course they can start. */
export default async function LearnerCoursesPage() {
  const { assigned, available } = await getOwnCourses();

  return (
    <div className="space-y-4">
      <Panel title="Courses" headingLevel="h1">
        {assigned.length === 0 ? (
          <EmptyState
            illustration={
              <CoursesIllustration className="h-36 w-56 text-neutral-900" />
            }
            title="You currently have no courses assigned to you."
            description="Courses will appear when your tutor assigns them to you!"
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {assigned.map((course) => (
              <li key={course.id}>
                <CourseCard
                  course={course}
                  href={`${LEARNER_COURSES_PATH}/${course.id}`}
                />
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <CourseCatalogue courses={available} coursesHref={LEARNER_COURSES_PATH} />
    </div>
  );
}
