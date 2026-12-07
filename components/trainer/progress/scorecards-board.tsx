"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { ChevronRight, Plus } from "lucide-react";
import { LineChart } from "@/components/charts/line-chart";
import { smallButtonClass } from "@/components/ui/button-styles";
import { InlineSelect } from "@/components/ui/inline-select";
import { MultiSelectMenu } from "@/components/ui/multi-select-menu";
import { Panel } from "@/components/ui/panel";
import { Pill } from "@/components/ui/pill";
import { getScorecardPath } from "@/config/learner-portfolio";
import { SERIES_COLORS } from "@/config/progress";
import {
  formatDayMonthYear,
  formatMonth,
  formatMonthAndYear,
} from "@/lib/charts";
import type { LearningGrowth, ScorecardSummary } from "@/types/progress";

/** Choices of "Date range": how many of the latest months to plot. "" is all of them. */
const DURATIONS = [
  { value: "", label: "Full duration" },
  { value: "6", label: "Last 6 months" },
  { value: "3", label: "Last 3 months" },
];

const SCORE_TICKS = [0, 2, 4, 6, 8, 10];

interface ScorecardsBoardProps {
  learnerId: string;
  scorecards: ScorecardSummary[];
  growth: LearningGrowth;
}

/** The Scorecards page: the learner's scorecards beside a chart of their scores over time. */
export function ScorecardsBoard({
  learnerId,
  scorecards,
  growth,
}: ScorecardsBoardProps) {
  const dateId = useId();
  const [dateDraft, setDateDraft] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [duration, setDuration] = useState("");
  const [unitIds, setUnitIds] = useState(() =>
    growth.units.map(({ id }) => id),
  );

  // ISO dates sort like text, so they can be compared as strings.
  const listed = scorecards.filter(
    (scorecard) => !dateFrom || scorecard.submittedOn >= dateFrom,
  );
  // A new scorecard copies the last one, so the draft has to be finished first.
  const hasDraft = scorecards.some(({ status }) => status === "draft");

  const firstMonth = duration
    ? Math.max(growth.months.length - Number(duration), 0)
    : 0;
  const months = growth.months.slice(firstMonth);
  // Each unit keeps its place in the colour list, whichever units are showing.
  const series = growth.units.flatMap((unit, index) =>
    unitIds.includes(unit.id)
      ? [
          {
            id: unit.id,
            label: unit.name,
            color: SERIES_COLORS[index],
            values: unit.scores.slice(firstMonth),
          },
        ]
      : [],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDateFrom(dateDraft);
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[2fr_3fr]">
      <h1 className="sr-only">Scorecards</h1>

      <Panel
        title="Scorecards"
        action={
          hasDraft ? (
            <button
              type="button"
              disabled
              title="Finish the draft scorecard before starting a new one"
              className={smallButtonClass}
            >
              Create New Scorecard
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          ) : (
            <Link
              href={getScorecardPath(learnerId, "new")}
              className={smallButtonClass}
            >
              Create New Scorecard
              <Plus className="size-3.5" aria-hidden="true" />
            </Link>
          )
        }
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap items-center gap-2"
        >
          <label htmlFor={dateId} className="text-xs text-neutral-900">
            Date From:
          </label>
          <input
            id={dateId}
            type="date"
            value={dateDraft}
            onChange={(event) => setDateDraft(event.target.value)}
            className="h-8 rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900"
          />
          <button type="submit" className={`${smallButtonClass} h-8`}>
            Submit
          </button>
        </form>

        {listed.length === 0 ? (
          <p className="mt-4 text-xs text-neutral-900">
            There are no records to display
          </p>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {listed.map((scorecard) => {
              const isDraft = scorecard.status === "draft";
              const href = getScorecardPath(learnerId, scorecard.id);

              return (
                <li
                  key={scorecard.id}
                  className="flex items-center justify-between gap-3 rounded-lg bg-neutral-100 px-3 py-2.5"
                >
                  <div>
                    <Pill tone={isDraft ? "warning" : "success"}>
                      {isDraft ? "Draft" : "Completed"}
                    </Pill>
                    <p className="mt-1.5 text-xs text-neutral-700">
                      <span className="font-semibold text-neutral-900">
                        {scorecard.name}
                      </span>
                      <span aria-hidden="true"> • </span>
                      {isDraft ? "Saved" : "Submitted"} on{" "}
                      {formatDayMonthYear(scorecard.submittedOn)}
                    </p>
                  </div>
                  {isDraft ? (
                    <Link href={href} className={smallButtonClass}>
                      Continue
                      <span className="sr-only"> {scorecard.name}</span>
                    </Link>
                  ) : (
                    <Link
                      href={href}
                      aria-label={`Open ${scorecard.name}`}
                      className="rounded p-1 text-neutral-900 hover:bg-neutral-200"
                    >
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <Panel
        title="Learning Growth"
        action={
          <div className="flex flex-wrap items-center gap-3">
            <InlineSelect
              label="Date range:"
              value={duration}
              onChange={setDuration}
              options={DURATIONS}
            />
            <MultiSelectMenu
              label="Show units"
              options={growth.units.map(({ id, name }) => ({
                value: id,
                label: name,
              }))}
              selected={unitIds}
              onChange={setUnitIds}
            />
          </div>
        }
      >
        <LineChart
          title="Average scorecard score by month"
          xLabels={months.map(formatMonth)}
          xNames={months.map(formatMonthAndYear)}
          series={series}
          yTicks={SCORE_TICKS}
          showMarkers
        />
      </Panel>
    </div>
  );
}
