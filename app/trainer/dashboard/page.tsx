import type { Metadata } from "next";
import { TrainerDashboardStats } from "@/components/trainer/dashboard/trainer-dashboard-stats";
import { LearnerActivityForm } from "@/components/trainer/learner-activity-form";
import { LearnerDashboard } from "@/components/trainer/learner-dashboard/learner-dashboard";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { getLearnerProgress } from "@/lib/mock/learner-dashboard";
import { getTrainerDashboardData } from "@/lib/mock/trainer-dashboard";
import type { CohortOption } from "@/types/cohort";

export const metadata: Metadata = {
  title: "Trainer Dashboard",
};

// TODO: load the trainer's cohorts from the API.
const cohorts: CohortOption[] = [];

export default async function TrainerDashboardPage() {
  const [dashboard, learners] = await Promise.all([
    getTrainerDashboardData(),
    getLearnerProgress(),
  ]);

  return (
    <div className="space-y-5">
      <h1 className="sr-only">Dashboard</h1>

      <CollapsibleSection title="Learner's Activity" defaultOpen>
        {/* TODO: point `action` at the portfolio page once it exists. */}
        <LearnerActivityForm cohorts={cohorts} action="/trainer/portfolio" />
      </CollapsibleSection>

      <CollapsibleSection title="Trainer's Dashboard" defaultOpen>
        <TrainerDashboardStats data={dashboard} />
      </CollapsibleSection>

      <CollapsibleSection title="Learner Dashboard">
        <LearnerDashboard learners={learners} cohorts={cohorts} />
      </CollapsibleSection>

      {/* The content of this section is not designed yet. */}
      <CollapsibleSection title="Forms & Templates">
        <p className="text-sm text-neutral-500">
          Content for this section will be added here.
        </p>
      </CollapsibleSection>
    </div>
  );
}
