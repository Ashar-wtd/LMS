"use client";

import { useState } from "react";
import { CourseCard } from "@/components/learner/courses/course-card";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import type { Course } from "@/types/courses";

const ORDER_OPTIONS = [
  { value: "asc", label: "Name Ascending" },
  { value: "desc", label: "Name Descending" },
];

interface CourseCatalogueProps {
  courses: Course[];
  /** Address of the Courses page. A course's own page is under it. */
  coursesHref: string;
}

/** The second "Courses" panel: every course the learner can start, sorted and searched in the browser. */
export function CourseCatalogue({
  courses,
  coursesHref,
}: CourseCatalogueProps) {
  const [order, setOrder] = useState("asc");
  const [query, setQuery] = useState("");

  const wanted = query.trim().toLowerCase();
  const direction = order === "asc" ? 1 : -1;
  const visible = courses
    .filter((course) => course.title.toLowerCase().includes(wanted))
    .sort((a, b) => direction * a.title.localeCompare(b.title));

  return (
    <Panel
      title="Courses"
      afterTitle={
        <InlineSelect
          label="Order:"
          value={order}
          onChange={setOrder}
          options={ORDER_OPTIONS}
        />
      }
      action={
        <SearchField
          label="Search for courses"
          value={query}
          onChange={setQuery}
        />
      }
    >
      {visible.length === 0 ? (
        <p className="py-6 text-center text-xs text-neutral-500">
          {courses.length === 0
            ? "There are no courses to start yet."
            : "No courses match your search."}
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((course) => (
            <li key={course.id}>
              <CourseCard
                course={course}
                href={`${coursesHref}/${course.id}`}
              />
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
