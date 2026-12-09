import { ChartLegend } from "@/components/charts/chart-legend";
import { HorizontalBarChart } from "@/components/charts/horizontal-bar-chart";
import type { ChartDatum } from "@/components/charts/types";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { CHART_COLORS } from "@/config/chart-colors";
import type { TaskDueCounts } from "@/types/trainer-dashboard";

interface TaskDueCardProps {
  counts: TaskDueCounts;
  /** The card's title, and the chart's name for screen readers. */
  title?: string;
  label?: string;
}

/**
 * "Task Due" card: one bar per time band, with the counts in the legend.
 * Other work that is due by the same bands can use it under another title.
 */
export function TaskDueCard({
  counts,
  title = "Task Due",
  label = "Tasks due",
}: TaskDueCardProps) {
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
    <StatCard kicker="Statistics" title={title}>
      <HorizontalBarChart label={label} data={data} />
      <div className="mt-5">
        <ChartLegend items={data} />
      </div>
    </StatCard>
  );
}
