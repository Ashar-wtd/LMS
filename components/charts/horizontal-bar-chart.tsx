import type { ChartDatum } from "@/components/charts/types";
import { cn } from "@/lib/cn";

/** The axis never ends below this value, so small counts do not fill the track. */
const MIN_AXIS_MAX = 4;

interface HorizontalBarChartProps {
  /** Describes the chart for screen readers. */
  label: string;
  data: ChartDatum[];
  /** Hide the label beside each bar, e.g. when there is only one bar. */
  hideLabels?: boolean;
}

export function HorizontalBarChart({
  label,
  data,
  hideLabels = false,
}: HorizontalBarChartProps) {
  const axisMax = Math.max(MIN_AXIS_MAX, ...data.map((datum) => datum.value));
  const ticks = Array.from({ length: axisMax + 1 }, (_, index) => index);
  const summary = data.map((d) => `${d.label}: ${d.value}`).join(", ");
  const gridClass = cn(
    "grid items-center gap-x-3",
    hideLabels ? "grid-cols-1" : "grid-cols-[auto_1fr]",
  );

  return (
    <div role="img" aria-label={`${label}. ${summary}`}>
      <div className={gridClass}>
        {data.map((datum) => {
          const width = `${(datum.value / axisMax) * 100}%`;

          return (
            <div key={datum.label} className="group/bar contents">
              {!hideLabels && (
                <span className="text-xs text-neutral-600">{datum.label}</span>
              )}

              {/* Vertical padding makes the hover area taller than the bar. */}
              <div className="py-3">
                <div className="relative h-2 rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full"
                    style={{ width, backgroundColor: datum.color }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 rounded bg-neutral-900 px-1.5 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover/bar:opacity-100"
                    style={{ left: width }}
                  >
                    {datum.value}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={cn(gridClass, "mt-1")}>
        {!hideLabels && (
          // Invisible copy of the longest label keeps the axis under the bars.
          <span className="invisible h-0 text-xs">
            {data.reduce(
              (longest, datum) =>
                datum.label.length > longest.length ? datum.label : longest,
              "",
            )}
          </span>
        )}
        <div className="flex justify-between text-xs text-neutral-500">
          {ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
