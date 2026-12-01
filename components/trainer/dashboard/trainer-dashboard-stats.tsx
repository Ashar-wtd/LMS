import { ChartLegend } from "@/components/charts/chart-legend";
import { HorizontalBarChart } from "@/components/charts/horizontal-bar-chart";
import { ProgressGauge } from "@/components/charts/progress-gauge";
import type { ChartDatum } from "@/components/charts/types";
import { LearnersDueTable } from "@/components/trainer/dashboard/learners-due-table";
import { PieStatCard } from "@/components/trainer/dashboard/pie-stat-card";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { VisitCalendar } from "@/components/trainer/dashboard/visit-calendar";
import { CHART_COLORS } from "@/config/chart-colors";
import { getProgressColor, PROGRESS_BANDS } from "@/lib/progress-status";
import type {
  TargetBreakdown,
  TrainerDashboardData,
} from "@/types/trainer-dashboard";

interface TrainerDashboardStatsProps {
  data: TrainerDashboardData;
}

function toTargetChartData(breakdown: TargetBreakdown): ChartDatum[] {
  return [
    {
      label: "Behind target",
      value: breakdown.behind,
      color: CHART_COLORS.orange,
    },
    {
      label: "On target",
      value: breakdown.onTarget,
      color: CHART_COLORS.amber,
    },
    {
      label: "Ahead of target",
      value: breakdown.ahead,
      color: CHART_COLORS.green,
    },
  ];
}

export function TrainerDashboardStats({ data }: TrainerDashboardStatsProps) {
  const visitGauges = [
    {
      title: "Completed visit in last 30 Days",
      value: data.completedVisitsProgress,
    },
    {
      title: "Planned visit in next 30 Days",
      value: data.plannedVisitsProgress,
    },
  ];

  const iqaActions: ChartDatum[] = [
    {
      label: "IQA action required",
      value: data.iqaActionsRequired,
      color: CHART_COLORS.green,
    },
  ];

  const lastLoggedIn: ChartDatum[] = [
    {
      label: "Over 30 days",
      value: data.lastLoggedIn.over30Days,
      color: CHART_COLORS.orange,
    },
    {
      label: "8 - 30 days",
      value: data.lastLoggedIn.days8To30,
      color: CHART_COLORS.amber,
    },
    {
      label: "Within last 7 Days",
      value: data.lastLoggedIn.within7Days,
      color: CHART_COLORS.green,
    },
  ];

  const noOffTheJobActivity: ChartDatum[] = [
    {
      label: "Over 4 Weeks",
      value: data.noOffTheJobActivity.over4Weeks,
      color: CHART_COLORS.orange,
    },
    {
      label: "3 to 4 Weeks",
      value: data.noOffTheJobActivity.weeks3To4,
      color: CHART_COLORS.peach,
    },
    {
      label: "2 to 3 Weeks",
      value: data.noOffTheJobActivity.weeks2To3,
      color: CHART_COLORS.yellow,
    },
    {
      label: "1 to 2 Weeks",
      value: data.noOffTheJobActivity.weeks1To2,
      color: CHART_COLORS.green,
    },
    {
      label: "Learning Break",
      value: data.noOffTheJobActivity.learningBreak,
      color: CHART_COLORS.blue,
    },
  ];

  const progressReviewsDue: ChartDatum[] = [
    {
      label: "Overdue",
      value: data.progressReviewsDue.overdue,
      color: CHART_COLORS.orange,
    },
    {
      label: "Due in next 7 Days",
      value: data.progressReviewsDue.next7Days,
      color: CHART_COLORS.peach,
    },
    {
      label: "Due between 7-14 days",
      value: data.progressReviewsDue.days7To14,
      color: CHART_COLORS.yellow,
    },
    {
      label: "Due between 14-28 days",
      value: data.progressReviewsDue.days14To28,
      color: CHART_COLORS.green,
    },
  ];

  const tasksDue: ChartDatum[] = [
    {
      label: "Immediately",
      value: data.tasksDue.immediately,
      color: CHART_COLORS.purple,
    },
    {
      label: "This week",
      value: data.tasksDue.thisWeek,
      color: CHART_COLORS.neutral,
    },
    {
      label: "Next week",
      value: data.tasksDue.nextWeek,
      color: CHART_COLORS.amber,
    },
    {
      label: "In two weeks",
      value: data.tasksDue.inTwoWeeks,
      color: CHART_COLORS.green,
    },
  ];

  // Open the calendar on the month of the visit range, when there is one.
  const calendarMonth = data.visitRange
    ? {
        year: Number(data.visitRange.start.slice(0, 4)),
        month: Number(data.visitRange.start.slice(5, 7)) - 1,
      }
    : undefined;

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <StatCard kicker="Calendar">
        {/* TODO: pass onRangeChange from a client component to reload the data. */}
        <VisitCalendar
          initialMonth={calendarMonth}
          defaultRange={data.visitRange}
        />
      </StatCard>

      {visitGauges.map((gauge) => (
        <StatCard key={gauge.title} kicker="Statistics" title={gauge.title}>
          <ProgressGauge
            label={gauge.title}
            value={gauge.value}
            color={getProgressColor(gauge.value)}
            className="mx-auto size-44"
          />
          <div className="mt-5">
            <ChartLegend items={[...PROGRESS_BANDS]} centered />
          </div>
        </StatCard>
      ))}

      <StatCard kicker="Statistics" title="IQA Action">
        <div className="flex flex-1 flex-col justify-center">
          <HorizontalBarChart label="IQA action" data={iqaActions} hideLabels />
        </div>
        <div className="mt-5">
          <ChartLegend items={iqaActions} />
        </div>
      </StatCard>

      <StatCard kicker="Date" title="Learners Due to Complete next 90 days">
        <LearnersDueTable learners={data.learnersDueToComplete} />
      </StatCard>

      <PieStatCard
        title="Learners Last Logged In"
        label="Learners last logged in"
        data={lastLoggedIn}
      />

      <PieStatCard
        title="Learners on Target"
        label="Learners on target"
        data={toTargetChartData(data.learnersOnTarget)}
      />

      <PieStatCard
        title={
          <>
            Learners on Target{" "}
            <span className="text-xs font-semibold">(Off-The-Job)</span>
          </>
        }
        label="Learners on target, off-the-job"
        data={toTargetChartData(data.learnersOnTargetOffTheJob)}
      />

      <PieStatCard
        title="No Off-The-Job Activity"
        label="No off-the-job activity"
        data={noOffTheJobActivity}
      />

      <PieStatCard
        title="Progress review due"
        label="Progress reviews due"
        data={progressReviewsDue}
      />

      <StatCard kicker="Statistics" title="Task Due">
        <HorizontalBarChart label="Tasks due" data={tasksDue} />
        <div className="mt-5">
          <ChartLegend items={tasksDue} />
        </div>
      </StatCard>
    </div>
  );
}
