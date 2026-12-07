import { ChartLegend } from "@/components/charts/chart-legend";
import { HorizontalBarChart } from "@/components/charts/horizontal-bar-chart";
import type { ChartDatum } from "@/components/charts/types";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { CHART_COLORS } from "@/config/chart-colors";
import type { TaskDueCounts } from "@/types/trainer-dashboard";

interface TaskDueCardProps {
  counts: TaskDueCounts;
}

/** "Task Due" card: one bar per time band, with the counts in the legend. */
export function TaskDueCard({ counts }: TaskDueCardProps) {
  const data: ChartDatum[] = [
    {
      label: "Immediately",
      value: counts.immediately,
      color: CHART_COLORS.purple,
    },
    { label: "This week", value: counts.thisWeek, color: CHART_COLORS.neutral },
    { label: "Next week", value: counts.nextWeek, color: CHART_COLORS.amber },
    {
      label: "In two weeks",
      value: counts.inTwoWeeks,
      color: CHART_COLORS.green,
    },
  ];

  return (
    <StatCard kicker="Statistics" title="Task Due">
      <HorizontalBarChart label="Tasks due" data={data} />
      <div className="mt-5">
        <ChartLegend items={data} />
      </div>
    </StatCard>
  );
}
