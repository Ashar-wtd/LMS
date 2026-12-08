"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen } from "lucide-react";
import { InlineSelect } from "@/components/ui/inline-select";
import { getProgressDetailPath } from "@/config/learner-portfolio";
import type { ProgressOverview, UnitProgressCard } from "@/types/progress";

interface ProgressOverviewBoardProps {
  learnerId: string;
  /** The learner's overall progress, the same figure as the portfolio's gauge. */
  overallPercent: number;
  overview: ProgressOverview;
}

/**
 * The Progress page: overall progress, then a card per learning aim for the
 * unit number that is chosen. Two tick boxes change what the cards show.
 */
export function ProgressOverviewBoard({
  learnerId,
  overallPercent,
  overview,
}: ProgressOverviewBoardProps) {
  const [unitNumber, setUnitNumber] = useState(overview.units[0]?.number ?? 1);
  const [includePending, setIncludePending] = useState(false);
  const [isDetailed, setIsDetailed] = useState(false);

  const cards =
    overview.units.find((unit) => unit.number === unitNumber)?.cards ?? [];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-neutral-200 bg-white px-4 py-2.5">
        <h1 className="flex items-center gap-2 text-base font-semibold text-neutral-900">
          Overall Progress:
          <span className="rounded bg-emerald-200 px-1.5 py-0.5 text-xs font-semibold text-emerald-950">
            {overallPercent}%
          </span>
        </h1>
        <div className="flex flex-wrap gap-2">
          <ToggleBox
            label="Include pending learning activities"
            checked={includePending}
            onChange={setIncludePending}
          />
          <ToggleBox
            label="Show detailed view"
            checked={isDetailed}
            onChange={setIsDetailed}
          />
        </div>
      </div>

      <section className="rounded-lg border border-neutral-200 bg-white">
        <div className="flex flex-wrap items-center gap-4 rounded-t-lg bg-neutral-100 px-4 py-2.5">
          <h2 className="sr-only">Progress by unit</h2>
          <InlineSelect
            label="Unit:"
            value={String(unitNumber)}
            onChange={(value) => setUnitNumber(Number(value))}
            options={overview.units.map(({ number }) => ({
              value: String(number),
              label: String(number),
            }))}
          />
          {/* Opens the first card's unit. Each card's name opens its own. */}
          {cards.length > 0 && (
            <Link
              href={getProgressDetailPath(learnerId, cards[0].unitId)}
              className="text-xs text-blue-600 underline underline-offset-2"
            >
              View Details
            </Link>
          )}
        </div>

        {cards.length === 0 ? (
          <p className="px-4 py-8 text-center text-xs text-neutral-500">
            There is no progress to show for this learner yet.
          </p>
        ) : (
          <ul className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <li key={card.unitId}>
                <ProgressCard
                  card={card}
                  href={getProgressDetailPath(learnerId, card.unitId)}
                  includePending={includePending}
                  isDetailed={isDetailed}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

interface ToggleBoxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** A tick box drawn inside its own small outlined box. */
function ToggleBox({ label, checked, onChange }: ToggleBoxProps) {
  return (
    <label className="flex items-center gap-2 rounded-md border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-900">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-3.5 accent-neutral-900"
      />
      {label}
    </label>
  );
}

interface ProgressCardProps {
  card: UnitProgressCard;
  /** Address of the unit's details page. */
  href: string;
  includePending: boolean;
  isDetailed: boolean;
}

function ProgressCard({
  card,
  href,
  includePending,
  isDetailed,
}: ProgressCardProps) {
  const actual = includePending
    ? card.actualWithPendingPercent
    : card.actualPercent;
  const unitProgress = includePending
    ? card.unitProgressWithPendingPercent
    : card.unitProgressPercent;

  return (
    <article className="h-full rounded-xl bg-neutral-100 p-4">
      <h3 className="flex items-start gap-3 text-sm font-semibold text-neutral-900">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-200">
          <BookOpen className="size-4" aria-hidden="true" />
        </span>
        <Link href={href} className="hover:underline">
          {card.aimName}
        </Link>
      </h3>

      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-8 text-xs text-neutral-900">
        <div>
          <dt>Actual:</dt>
          <dd className="mt-1 text-sm font-semibold">{actual}%</dd>
        </div>
        <div>
          <dt id={`${card.unitId}-progress`}>Unit Progress</dt>
          <dd className="mt-1">
            <div
              role="meter"
              aria-labelledby={`${card.unitId}-progress`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={unitProgress}
              aria-valuetext={`${unitProgress}%`}
              className="relative h-5 max-w-40 overflow-hidden rounded bg-neutral-200"
            >
              <div
                className="h-full rounded bg-indigo-200"
                style={{ width: `${unitProgress}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
                {unitProgress}%
              </span>
            </div>
          </dd>
        </div>
      </dl>

      {isDetailed && (
        <ul className="mt-3 space-y-1 border-t border-neutral-200 pt-3 text-xs text-neutral-900">
          {card.outcomes.map((outcome, index) => (
            <li key={outcome.title} className="flex justify-between gap-3">
              <span>
                [{index + 1}] {outcome.title}
              </span>
              <span className="font-semibold">{outcome.progressPercent}%</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
