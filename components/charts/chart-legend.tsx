import type { ChartDatum } from "@/components/charts/types";

interface LegendItem extends Omit<ChartDatum, "value"> {
  /** Shown after the label as "Label: value". Leave out for a label-only legend. */
  value?: number;
}

interface ChartLegendProps {
  items: LegendItem[];
}

export function ChartLegend({ items }: ChartLegendProps) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-600">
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
