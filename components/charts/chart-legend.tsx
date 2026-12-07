import type { ChartDatum } from "@/components/charts/types";
import { cn } from "@/lib/cn";

interface LegendItem extends Omit<ChartDatum, "value"> {
  /** Shown after the label as "Label: value". Leave out for a label-only legend. */
  value?: number | string;
}

interface ChartLegendProps {
  items: LegendItem[];
  /** Centre the items under the chart instead of aligning them left. */
  centered?: boolean;
}

export function ChartLegend({ items, centered = false }: ChartLegendProps) {
  return (
    <ul
      className={cn(
        "flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-600",
        centered && "justify-center",
      )}
    >
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span>
            {item.label}
            {item.value !== undefined && ":"}
          </span>
          {item.value !== undefined && (
            <span className="font-semibold text-neutral-900">{item.value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
