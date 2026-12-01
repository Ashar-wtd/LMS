import { CHART_COLORS } from "@/config/chart-colors";

/** Progress bands used by the visit gauges, in the order the legend lists them. */
export const PROGRESS_BANDS = [
  { label: "90% or above", min: 90, color: CHART_COLORS.green },
  { label: "Less than 80%", min: 0, color: CHART_COLORS.red },
  { label: "80%-90%", min: 80, color: CHART_COLORS.amber },
] as const;

/** Colour of the band a percentage falls into: the highest band it reaches. */
export function getProgressColor(percent: number): string {
  const reached = PROGRESS_BANDS.filter(({ min }) => percent >= min);
  const band = reached.reduce(
    (highest, candidate) => (candidate.min > highest.min ? candidate : highest),
    PROGRESS_BANDS[1],
  );
  return band.color;
}
