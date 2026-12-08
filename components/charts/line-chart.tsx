"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { toSmoothPath, toStraightPath, type ChartPoint } from "@/lib/charts";

// Width the chart is drawn at before the browser has measured its box.
const DEFAULT_WIDTH = 720;
// Space around the plot for the numbers and labels, in pixels.
const PLOT = { left: 44, right: 16, top: 12, bottom: 30 };
// Below this width only every other x label fits.
const NARROW_WIDTH = 480;

export interface LineSeries {
  id: string;
  label: string;
  color: string;
  /** One value per x position. `null` leaves a gap in the line. */
  values: (number | null)[];
}

interface LineChartProps {
  /** What the chart shows, read out by screen readers. */
  title: string;
  /** Short text under each x position, e.g. "Jan". */
  xLabels: string[];
  /** Fuller text for each x position, used in the tooltip and the table. */
  xNames: string[];
  series: LineSeries[];
  /** The numbers down the left, lowest first. The last one is the top of the chart. */
  yTicks: number[];
  /** Text added after every value, e.g. "%". */
  valueSuffix?: string;
  /** Draw curves through the points instead of straight lines. */
  smooth?: boolean;
  /** Mark each value with a dot. */
  showMarkers?: boolean;
}

/**
 * Line chart with a key, a tooltip and a table of the same numbers.
 * Move the pointer over it, or focus it and use the arrow keys, to read the
 * values at one position.
 */
export function LineChart({
  title,
  xLabels,
  xNames,
  series,
  yTicks,
  valueSuffix = "",
  smooth = false,
  showMarkers = false,
}: LineChartProps) {
  const titleId = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  // The chart is drawn at the real width of its box, so text stays one size.
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  // The x position whose values the tooltip shows, if any.
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // The box is a different element with and without a chart in it, so the
  // measuring starts again whenever that changes.
  const hasChart = xLabels.length > 0 && series.length > 0;
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => {
      const measured = Math.round(entry.contentRect.width);
      // A box that is hidden or being removed reports no width. Ignore that.
      if (measured > 0) setWidth(measured);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [hasChart]);

  // Wide charts are a little under half as tall as they are wide.
  const height = Math.min(Math.max(Math.round(width * 0.42), 220), 340);
  const labelStep = width < NARROW_WIDTH ? 2 : 1;
  const yMax = yTicks[yTicks.length - 1];
  const plotWidth = width - PLOT.left - PLOT.right;
  const plotHeight = height - PLOT.top - PLOT.bottom;
  const lastIndex = Math.max(xLabels.length - 1, 1);
  const getX = (index: number) => PLOT.left + (index / lastIndex) * plotWidth;
  const getY = (value: number) =>
    PLOT.top + plotHeight - (value / yMax) * plotHeight;
  const formatValue = (value: number | null) =>
    value === null ? "No data" : `${value}${valueSuffix}`;

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const box = frameRef.current?.getBoundingClientRect();
    if (!box || xLabels.length === 0) return;

    // The pointer only has to be nearest to a position, not on a line.
    const x = event.clientX - box.left;
    const index = Math.round(((x - PLOT.left) / plotWidth) * lastIndex);
    setActiveIndex(Math.min(Math.max(index, 0), xLabels.length - 1));
  }

  function handleKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step || xLabels.length === 0) return;

    event.preventDefault();
    const next = (activeIndex ?? 0) + step;
    setActiveIndex(Math.min(Math.max(next, 0), xLabels.length - 1));
  }

  // With nothing to draw, the box stays in place so it can still be measured.
  if (!hasChart) {
    return (
      <div ref={frameRef}>
        <p className="py-10 text-center text-xs text-neutral-500">
          There is nothing to plot. Choose some lines to show, or widen the
          dates.
        </p>
      </div>
    );
  }

  return (
    <div>
      <ul className="mb-3 flex flex-wrap gap-2">
        {series.map((line) => (
          <li
            key={line.id}
            className="flex items-center gap-1.5 rounded-md border border-neutral-200 px-2 py-1 text-[11px] text-neutral-700"
          >
            <LineKey color={line.color} />
            {line.label}
          </li>
        ))}
      </ul>

      <div ref={frameRef} className="relative">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={titleId}
          tabIndex={0}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setActiveIndex(null)}
          onFocus={() => setActiveIndex((index) => index ?? 0)}
          onBlur={() => setActiveIndex(null)}
          onKeyDown={handleKeyDown}
          className="block max-w-full touch-pan-y rounded-md outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
        >
          <title id={titleId}>
            {`${title}. Use the left and right arrow keys to read the values.`}
          </title>

          {yTicks.map((tick) => (
            <g key={tick}>
              <line
                x1={PLOT.left}
                x2={width - PLOT.right}
                y1={getY(tick)}
                y2={getY(tick)}
                className="stroke-neutral-200"
              />
              <text
                x={PLOT.left - 8}
                y={getY(tick)}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-neutral-500 text-[11px]"
              >
                {tick}
                {valueSuffix}
              </text>
            </g>
          ))}
          {xLabels.map(
            (label, index) =>
              index % labelStep === 0 && (
                <text
                  key={xNames[index]}
                  x={getX(index)}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-neutral-500 text-[11px]"
                >
                  {label}
                </text>
              ),
          )}

          {activeIndex !== null && (
            <line
              x1={getX(activeIndex)}
              x2={getX(activeIndex)}
              y1={PLOT.top}
              y2={PLOT.top + plotHeight}
              className="stroke-neutral-400"
            />
          )}

          {series.map((line) => (
            <g key={line.id}>
              {getRuns(line.values, getX, getY).map((run) => (
                <path
                  key={run[0].x}
                  d={smooth ? toSmoothPath(run) : toStraightPath(run)}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
              {line.values.map((value, index) => {
                const isActive = index === activeIndex;
                if (value === null || !(showMarkers || isActive)) return null;

                return (
                  // The white ring keeps a dot readable where lines cross.
                  <circle
                    key={xNames[index]}
                    cx={getX(index)}
                    cy={getY(value)}
                    r={isActive ? 5 : 4}
                    fill={line.color}
                    className="stroke-white"
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          ))}
        </svg>

        {activeIndex !== null && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 z-10 min-w-32 rounded-md border border-neutral-200 bg-white px-2.5 py-2 text-[11px] shadow-md"
            // The tooltip sits beside the hairline, on whichever side has room.
            style={
              activeIndex > lastIndex / 2
                ? { right: width - getX(activeIndex) + 12 }
                : { left: getX(activeIndex) + 12 }
            }
          >
            <p className="font-medium text-neutral-500">
              {xNames[activeIndex]}
            </p>
            <ul className="mt-1 space-y-0.5">
              {series.map((line) => (
                <li key={line.id} className="flex items-center gap-1.5">
                  <LineKey color={line.color} />
                  <span className="font-semibold text-neutral-900">
                    {formatValue(line.values[activeIndex])}
                  </span>
                  <span className="text-neutral-500">{line.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {/* The same reading for screen readers, announced as it changes. */}
        <p aria-live="polite" className="sr-only">
          {activeIndex !== null &&
            `${xNames[activeIndex]}: ${series
              .map(
                (line) =>
                  `${line.label} ${formatValue(line.values[activeIndex])}`,
              )
              .join(", ")}`}
        </p>
      </div>

      <details className="mt-3 text-xs text-neutral-900">
        <summary className="cursor-pointer text-neutral-500 hover:text-neutral-900">
          View as a table
        </summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-right">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-500">
                <th scope="col" className="py-1.5 pr-3 text-left font-normal" />
                {series.map((line) => (
                  <th
                    key={line.id}
                    scope="col"
                    className="px-2 py-1.5 font-normal"
                  >
                    {line.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {xNames.map((name, index) => (
                <tr key={name} className="border-b border-neutral-100">
                  <th scope="row" className="py-1.5 pr-3 text-left font-normal">
                    {name}
                  </th>
                  {series.map((line) => (
                    <td key={line.id} className="px-2 py-1.5 tabular-nums">
                      {formatValue(line.values[index])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}

/** Short stroke in a line's colour, for the key and the tooltip. */
function LineKey({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="h-0.5 w-3 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

/** The values as runs of points, split wherever a value is missing. */
function getRuns(
  values: (number | null)[],
  getX: (index: number) => number,
  getY: (value: number) => number,
): ChartPoint[][] {
  const runs: ChartPoint[][] = [[]];

  values.forEach((value, index) => {
    if (value === null) runs.push([]);
    else runs[runs.length - 1].push({ x: getX(index), y: getY(value) });
  });
  return runs.filter((run) => run.length > 0);
}
