import type { Metadata } from "next";
import {
  LearnerActivityForm,
  type CohortOption,
} from "@/components/trainer/learner-activity-form";
import { CollapsibleSection } from "@/components/ui/collapsible-section";

export const metadata: Metadata = {
  title: "Trainer Dashboard",
};

// TODO: load the trainer's cohorts from the API.
const cohorts: CohortOption[] = [];

/** Sections shown collapsed in the design. Their content is not designed yet. */
const PENDING_SECTIONS = [
  "Trainer's Dashboard",
  "Learner Dashboard",
  "Forms & Templates",
];

export default function TrainerDashboardPage() {
  return (
    <div className="space-y-5">
      <h1 className="sr-only">Dashboard</h1>

      <CollapsibleSection title="Learner's Activity" defaultOpen>
        {/* TODO: point `action` at the portfolio page once it exists. */}
        <LearnerActivityForm cohorts={cohorts} action="/trainer/portfolio" />
      </CollapsibleSection>

      {PENDING_SECTIONS.map((title) => (
        <CollapsibleSection key={title} title={title}>
          <p className="text-sm text-neutral-500">
            Content for this section will be added here.
          </p>
        </CollapsibleSection>
      ))}
    </div>
  );
}
