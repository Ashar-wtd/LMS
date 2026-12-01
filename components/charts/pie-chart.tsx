import type { ChartDatum } from "@/components/charts/types";

const SIZE = 100;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2;

interface PieChartProps {
  /** Describes the chart for screen readers, e.g. "Learners on target". */
  label: string;
  data: ChartDatum[];
  className?: string;
}

/** Point on the circle edge. Angle 0 is 12 o'clock and increases clockwise. */
function pointAt(fraction: number): string {
  const angle = fraction * 2 * Math.PI - Math.PI / 2;
  const x = CENTER + RADIUS * Math.cos(angle);
  const y = CENTER + RADIUS * Math.sin(angle);
  return `${x.toFixed(3)} ${y.toFixed(3)}`;
}

function slicePath(startFraction: number, endFraction: number): string {
  const largeArc = endFraction - startFraction > 0.5 ? 1 : 0;

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${pointAt(startFraction)}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${pointAt(endFraction)}`,
    "Z",
  ].join(" ");
}

export function PieChart({ label, data, className }: PieChartProps) {
  const slices = data.filter((datum) => datum.value > 0);
  const total = slices.reduce((sum, datum) => sum + datum.value, 0);
  const summary = data.map((d) => `${d.label}: ${d.value}`).join(", ");

  if (total === 0) {
    return (
      <p className="py-10 text-center text-sm text-neutral-500">No data yet.</p>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={`${label}. ${summary}`}
      className={className}
    >
      {slices.map((slice, index) => {
        const valueBefore = slices
          .slice(0, index)
          .reduce((sum, previous) => sum + previous.value, 0);
        const start = valueBefore / total;
        const end = (valueBefore + slice.value) / total;
        const tooltip = `${slice.label}: ${slice.value}`;

        // A single slice covers the whole circle, which an arc cannot draw.
        if (slices.length === 1) {
          return (
            <circle
              key={slice.label}
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill={slice.color}
            >
              <title>{tooltip}</title>
            </circle>
          );
        }

        return (
          <path
            key={slice.label}
            d={slicePath(start, end)}
            fill={slice.color}
            // White outline keeps neighbouring slices visually separate.
            stroke="#ffffff"
            strokeWidth={1}
            strokeLinejoin="round"
            className="transition-opacity hover:opacity-80"
          >
            <title>{tooltip}</title>
          </path>
        );
      })}
    </svg>
  );
}
