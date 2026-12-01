import { CHART_COLORS } from "@/config/chart-colors";

/** Progress bands used by the visit gauges, highest first. */
export const PROGRESS_BANDS = [
  { label: "90% or above", min: 90, color: CHART_COLORS.green },
  { label: "60%-90%", min: 60, color: CHART_COLORS.amber },
  { label: "Less than 60%", min: 0, color: CHART_COLORS.red },
] as const;

/** Colour of the band a percentage falls into. */
export function getProgressColor(percent: number): string {
  const band = PROGRESS_BANDS.find(({ min }) => percent >= min);
  return (band ?? PROGRESS_BANDS[PROGRESS_BANDS.length - 1]).color;
}
