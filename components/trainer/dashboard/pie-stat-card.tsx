import type { ReactNode } from "react";
import { ChartLegend } from "@/components/charts/chart-legend";
import { PieChart } from "@/components/charts/pie-chart";
import type { ChartDatum } from "@/components/charts/types";
import { StatCard } from "@/components/trainer/dashboard/stat-card";

interface PieStatCardProps {
  title: ReactNode;
  /** Plain-text name of the chart for screen readers. */
  label: string;
  data: ChartDatum[];
}

/** "Statistics" card with a pie chart and a legend listing each value. */
export function PieStatCard({ title, label, data }: PieStatCardProps) {
  return (
    <StatCard kicker="Statistics" title={title}>
      <PieChart label={label} data={data} className="mx-auto size-40" />
      <div className="mt-5">
        <ChartLegend items={data} />
      </div>
    </StatCard>
  );
}
