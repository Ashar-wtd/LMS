/** A point in the chart's own coordinates. */
export interface ChartPoint {
  x: number;
  y: number;
}

/** Straight lines through the points, as an SVG path. */
export function toStraightPath(points: ChartPoint[]): string {
  return points
    .map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${x},${y}`)
    .join(" ");
}

/**
 * A smooth curve through the points, as an SVG path.
 * It uses monotone cubic interpolation: the curve passes through every point
 * and never rises above or dips below the two points it runs between, so it
 * cannot suggest a value that is not in the data.
 */
export function toSmoothPath(points: ChartPoint[]): string {
  if (points.length < 3) return toStraightPath(points);

  // Slope of each straight segment, then a tangent at each point.
  const slopes = points
    .slice(1)
    .map(
      (point, index) =>
        (point.y - points[index].y) / (point.x - points[index].x),
    );
  const tangents = points.map((_, index) => {
    const before = slopes[index - 1];
    const after = slopes[index];

    if (before === undefined) return after;
    if (after === undefined) return before;
    // A peak or a dip gets a flat tangent, which is what stops overshoot.
    if (before * after <= 0) return 0;
    return (2 * before * after) / (before + after);
  });

  return points
    .map((point, index) => {
      if (index === 0) return `M${point.x},${point.y}`;

      const previous = points[index - 1];
      const third = (point.x - previous.x) / 3;
      return (
        `C${previous.x + third},${previous.y + tangents[index - 1] * third} ` +
        `${point.x - third},${point.y - tangents[index] * third} ${point.x},${point.y}`
      );
    })
    .join(" ");
}

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2025-03" becomes "Mar". */
export function formatMonth(isoMonth: string): string {
  return MONTH_NAMES[Number(isoMonth.slice(5, 7)) - 1];
}

/** "2025-03" becomes "Mar 2025". */
export function formatMonthAndYear(isoMonth: string): string {
  return `${formatMonth(isoMonth)} ${isoMonth.slice(0, 4)}`;
}

/** "2025-02-05" becomes "05 Feb 2025". */
export function formatDayMonthYear(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day} ${MONTH_NAMES[Number(month) - 1]} ${year}`;
}
