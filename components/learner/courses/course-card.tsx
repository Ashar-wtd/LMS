import Link from "next/link";
import { BookOpen } from "lucide-react";
import { primaryButtonClass } from "@/components/ui/button-styles";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { Course } from "@/types/courses";

interface CourseCardProps {
  course: Course;
  /** The course's own page, opened by the button. */
  href: string;
}

/** One course: its name, whether it has been started, a button to open it and how far along it is. */
export function CourseCard({ course, href }: CourseCardProps) {
  return (
    <article className="h-full rounded-xl bg-neutral-100 p-4">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-neutral-200">
          <BookOpen className="size-4" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-neutral-900">
            {course.title}
          </h3>
          <p className="mt-0.5 text-xs text-neutral-700">
            {course.hasStarted
              ? "You have started this course"
              : "You have not started this course"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        {/* TODO: the page of a course is not designed yet. */}
        <Link href={href} className={primaryButtonClass}>
          {course.hasStarted ? "Continue" : "Start"}
          <span className="sr-only"> {course.title}</span>
        </Link>
        <div className="w-32">
          <ProgressBar label="Course Progress" value={course.progressPercent} />
        </div>
      </div>
    </article>
  );
}
