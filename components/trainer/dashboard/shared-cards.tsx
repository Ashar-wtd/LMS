import { ChartLegend } from "@/components/charts/chart-legend";
import { HorizontalBarChart } from "@/components/charts/horizontal-bar-chart";
import { ProgressGauge } from "@/components/charts/progress-gauge";
import type { ChartDatum } from "@/components/charts/types";
import { StatCard } from "@/components/trainer/dashboard/stat-card";
import { CHART_COLORS } from "@/config/chart-colors";
import { getProgressColor, PROGRESS_BANDS } from "@/lib/progress-status";
import type { DueBandCounts } from "@/types/trainer-dashboard";

/** Cards and chart data that the trainer's and the IQA's dashboard both use. */

interface VisitGaugeCardsProps {
  /** Percentages from 0 to 100. */
  completed: number;
  planned: number;
}

/** The two gauge cards: visits completed in the last 30 days, and planned for the next 30. */
export function VisitGaugeCards({ completed, planned }: VisitGaugeCardsProps) {
  const gauges = [
    { title: "Completed visit in last 30 Days", value: completed },
    { title: "Planned visit in next 30 Days", value: planned },
  ];

  return gauges.map((gauge) => (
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
  ));
}

/** "IQA Action" card: one bar for the number of actions the IQA has asked for. */
export function IqaActionCard({ count }: { count: number }) {
  const data: ChartDatum[] = [
    { label: "IQA action required", value: count, color: CHART_COLORS.green },
  ];

  return (
    <StatCard kicker="Statistics" title="IQA Action">
      <div className="flex flex-1 flex-col justify-center">
        <HorizontalBarChart label="IQA action" data={data} hideLabels />
      </div>
      <div className="mt-5">
        <ChartLegend items={data} />
      </div>
    </StatCard>
  );
}

/** Slices of a pie chart of due work: overdue first, then by how soon it is due. */
export function toDueBandChartData(counts: DueBandCounts): ChartDatum[] {
  return [
    { label: "Overdue", value: counts.overdue, color: CHART_COLORS.orange },
    {
      label: "Due in next 7 Days",
      value: counts.next7Days,
      color: CHART_COLORS.peach,
    },
    {
      label: "Due between 7-14 days",
      value: counts.days7To14,
      color: CHART_COLORS.yellow,
    },
    {
      label: "Due between 14-28 days",
      value: counts.days14To28,
      color: CHART_COLORS.green,
    },
  ];
}
