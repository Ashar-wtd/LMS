import type { Metadata } from "next";
import Link from "next/link";
import { CoursesIllustration } from "@/components/illustrations/courses-illustration";
import { EmptyState } from "@/components/ui/empty-state";
import { Panel } from "@/components/ui/panel";

export const metadata: Metadata = {
  title: "Courses",
};

// TODO: point this at the real subscription page.
const SUBSCRIPTION_PATH = "/trainer/subscription";

/**
 * Shows the "no access" message from the design.
 * TODO: list the courses here when the account has the course module.
 */
export default function TrainerCoursesPage() {
  return (
    <Panel title="Courses" headingLevel="h1">
      <EmptyState
        illustration={
          <CoursesIllustration className="h-36 w-56 text-neutral-900" />
        }
        title="You currently don’t have the access to course module"
        description="Courses will appear when you buy subscription module!"
        action={
          <Link
            href={SUBSCRIPTION_PATH}
            className="inline-flex h-10 items-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            Buy Subscription
          </Link>
        }
      />
    </Panel>
  );
}
