const SIZE = 120;
const CENTER = SIZE / 2;
const STROKE_WIDTH = 7;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
/** The arc covers 270 degrees and is open at the bottom. */
const SWEEP_DEGREES = 270;

interface ProgressGaugeProps {
  /** Describes the gauge for screen readers. */
  label: string;
  /** Percentage from 0 to 100. */
  value: number;
  /** Colour of the filled part of the arc. */
  color: string;
  /** Small caption above the percentage. */
  caption?: string;
  className?: string;
}

function pointAt(degreesFromStart: number): string {
  const startAngle = 90 + (360 - SWEEP_DEGREES) / 2;
  const angle = ((startAngle + degreesFromStart) * Math.PI) / 180;
  const x = CENTER + RADIUS * Math.cos(angle);
  const y = CENTER + RADIUS * Math.sin(angle);
  return `${x.toFixed(3)} ${y.toFixed(3)}`;
}

const ARC_PATH = `M ${pointAt(0)} A ${RADIUS} ${RADIUS} 0 1 1 ${pointAt(SWEEP_DEGREES)}`;

export function ProgressGauge({
  label,
  value,
  color,
  caption = "Total Progress",
  className,
}: ProgressGaugeProps) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div
      role="img"
      aria-label={`${label}: ${percent}%`}
      className={`relative ${className ?? ""}`}
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        aria-hidden="true"
        className="size-full"
      >
        {/* Track: a light tint of the fill colour. */}
        <path
          d={ARC_PATH}
          fill="none"
          stroke={color}
          strokeOpacity={0.2}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
        />
        {percent > 0 && (
          <path
            d={ARC_PATH}
            fill="none"
            stroke={color}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${percent} 100`}
          />
        )}
      </svg>

      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center"
      >
        <span className="text-xs text-neutral-500">{caption}</span>
        <span className="text-xl font-bold text-neutral-900">{percent}%</span>
      </div>
    </div>
  );
}
