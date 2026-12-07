"use client";

import { useState } from "react";
import { LineChart } from "@/components/charts/line-chart";
import { DateRangeFilter } from "@/components/ui/date-range-filter";
import {
  JOURNEY_GROUP_LABELS,
  JOURNEY_SERIES,
  SERIES_COLORS,
  type JourneyGroup,
} from "@/config/progress";
import { formatMonth, formatMonthAndYear } from "@/lib/charts";
import type { LearningJourney } from "@/types/progress";

const Y_TICKS = [0, 20, 40, 60, 80, 100];

interface LearningJourneyChartProps {
  journey: LearningJourney;
}

/**
 * Learning Journey: a line chart of the learner's year, with dates to narrow
 * it and tick boxes that choose which lines are drawn.
 */
export function LearningJourneyChart({ journey }: LearningJourneyChartProps) {
  const [range, setRange] = useState({ dateFrom: "", dateTo: "" });
  const [shownGroups, setShownGroups] = useState<JourneyGroup[]>([
    "activities",
  ]);

  // A month is kept when any part of it falls inside the chosen dates.
  const monthIndexes = journey.months.flatMap((month, index) => {
    const isAfterStart = !range.dateFrom || month >= range.dateFrom.slice(0, 7);
    const isBeforeEnd = !range.dateTo || month <= range.dateTo.slice(0, 7);
    return isAfterStart && isBeforeEnd ? [index] : [];
  });
  const months = monthIndexes.map((index) => journey.months[index]);

  // Each line keeps its place in the colour list, whichever lines are showing.
  const series = JOURNEY_SERIES.flatMap((line, index) =>
    shownGroups.includes(line.group)
      ? [
          {
            id: line.id,
            label: line.label,
            color: SERIES_COLORS[index],
            values: monthIndexes.map((month) => journey.series[line.id][month]),
          },
        ]
      : [],
  );

  return (
    <section className="rounded-lg border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-t-lg bg-neutral-100 px-4 py-3">
        <DateRangeFilter value={range} onApply={setRange} submitLabel="Show" />
        <fieldset className="flex flex-wrap gap-x-5 gap-y-2">
          <legend className="sr-only">Lines to show</legend>
          {(Object.keys(JOURNEY_GROUP_LABELS) as JourneyGroup[]).map(
            (group) => (
              <label
                key={group}
                className="flex items-center gap-2 text-xs text-neutral-900"
              >
                <input
                  type="checkbox"
                  checked={shownGroups.includes(group)}
                  onChange={(event) =>
                    setShownGroups(
                      event.target.checked
                        ? [...shownGroups, group]
                        : shownGroups.filter((other) => other !== group),
                    )
                  }
                  className="size-4 accent-neutral-900"
                />
                {JOURNEY_GROUP_LABELS[group]}
              </label>
            ),
          )}
        </fieldset>
      </div>

      <div className="p-4">
        <LineChart
          title="Learning journey by month"
          xLabels={months.map(formatMonth)}
          xNames={months.map(formatMonthAndYear)}
          series={series}
          yTicks={Y_TICKS}
          valueSuffix="%"
          smooth
        />
      </div>
    </section>
  );
}
