import { LearnersDueTable } from "@/components/trainer/dashboard/learners-due-table";
import { PieStatCard } from "@/components/trainer/dashboard/pie-stat-card";
import {
  IqaActionCard,
  toDueBandChartData,
  VisitGaugeCards,
} from "@/components/trainer/dashboard/shared-cards";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { TaskDueCard } from "@/components/trainer/dashboard/task-due-card";
import type { IqaDashboardData } from "@/types/iqa-dashboard";

interface IqaDashboardStatsProps {
  data: IqaDashboardData;
}

/** The cards of the "IQA Dashboard" section. They are the trainer dashboard's cards, with the IQA's figures. */
export function IqaDashboardStats({ data }: IqaDashboardStatsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <StatCard kicker="Data" title="Trainer IQA Resubmissions">
        <LearnersDueTable
          learners={data.resubmissions}
          emptyText="No resubmissions are due."
        />
      </StatCard>

      <VisitGaugeCards
        completed={data.completedVisitsProgress}
        planned={data.plannedVisitsProgress}
      />

      <IqaActionCard count={data.iqaActionsRequired} />

      <StatCard kicker="Data" title="Learners Due to Complete next 90 days">
        <LearnersDueTable learners={data.learnersDueToComplete} />
      </StatCard>

      <TaskDueCard counts={data.tasksDue} />

      <PieStatCard
        title="Trainer Caseloads"
        label="Trainer caseloads"
        data={toDueBandChartData(data.trainerCaseloads)}
      />

      <TaskDueCard
        counts={data.unitsToSample}
        title="Units to be sampled"
        label="Units to be sampled"
      />
    </div>
  );
}
