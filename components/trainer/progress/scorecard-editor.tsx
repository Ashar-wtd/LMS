"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, CircleMinus, CirclePlus, Star } from "lucide-react";
import { StarRating } from "@/components/trainer/progress/star-rating";
import { BackLink } from "@/components/ui/back-link";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { GRADING_BANDS } from "@/config/progress";
import { cn } from "@/lib/cn";
import { toggleId } from "@/lib/criteria-tree";
import type { Scorecard, ScorecardGroup } from "@/types/progress";

/** Every criterion's current score, by criterion id. */
function getScores(scorecard: Scorecard): Record<string, number> {
  return Object.fromEntries(
    scorecard.sections.flatMap((section) =>
      section.groups.flatMap((group) =>
        group.criteria.map(({ id, currentScore }) => [id, currentScore]),
      ),
    ),
  );
}

interface ScorecardEditorProps {
  scorecard: Scorecard;
  /** Start with every section closed, as a scorecard that was just created does. */
  startCollapsed?: boolean;
  /** Where the back arrow and "Cancel" go: the learner's scorecards. */
  listHref: string;
}

/**
 * The page where a scorecard is scored: the grading key, then the sections
 * with a row of stars for each criterion. A completed scorecard is read-only.
 * TODO: nothing here is sent to a server yet. `handleSave` and `handleSubmit`
 * are where the scores should go to the API.
 */
export function ScorecardEditor({
  scorecard,
  startCollapsed = false,
  listHref,
}: ScorecardEditorProps) {
  const isReadOnly = scorecard.status === "completed";
  const [initialScores] = useState(() => getScores(scorecard));
  const [scores, setScores] = useState(initialScores);
  const [expandedIds, setExpandedIds] = useState(() =>
    startCollapsed ? [] : scorecard.sections.slice(0, 1).map(({ id }) => id),
  );
  const [message, setMessage] = useState("");

  const changedCount = Object.keys(scores).filter(
    (id) => scores[id] !== initialScores[id],
  ).length;

  function handleSave() {
    setMessage(
      "The scorecard was not saved. Saving is not connected to a server yet.",
    );
  }

  function handleSubmit() {
    setMessage(
      "The scorecard was not submitted. Submitting is not connected to a server yet.",
    );
  }

  return (
    <div className="space-y-5">
      <Panel title="Grading Instructions">
        <dl className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-900">
          {GRADING_BANDS.map((band) => (
            <div key={band.range} className="flex items-center gap-1.5">
              <dt>{band.range}:</dt>
              <dd className={cn("rounded px-1.5 py-0.5", band.className)}>
                {band.label}
              </dd>
            </div>
          ))}
        </dl>
      </Panel>

      <section className="rounded-lg border border-neutral-200 bg-white">
        <div className="flex items-center gap-3 rounded-t-lg bg-neutral-100 px-4 py-3">
          <BackLink href={listHref} label="Back to scorecards" />
          <div>
            <h1 className="text-base font-semibold text-neutral-900">
              {scorecard.name}
            </h1>
            <p className="text-xs text-neutral-900">
              {isReadOnly
                ? "This scorecard has been submitted, so its scores can no longer be changed."
                : "The current scores have been copied from the previous scorecard. Criteria with new journal entries will be highlighted"}
            </p>
          </div>
        </div>

        <div className="px-4 pb-4">
          <ul className="divide-y divide-neutral-200">
            {scorecard.sections.map((section) => {
              const isExpanded = expandedIds.includes(section.id);
              const ToggleIcon = isExpanded ? CircleMinus : CirclePlus;

              return (
                <li key={section.id}>
                  <h2>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIds((ids) => toggleId(ids, section.id))
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center gap-3 py-3 text-left text-xs text-neutral-900 hover:bg-neutral-50"
                    >
                      <ToggleIcon
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="flex-1">{section.name}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 shrink-0 text-neutral-500 transition-transform",
                          isExpanded && "rotate-180",
                        )}
                      />
                    </button>
                  </h2>

                  {isExpanded &&
                    (section.groups.length === 0 ? (
                      <p className="pb-3 pl-7 text-xs text-neutral-500">
                        Nothing to score here yet.
                      </p>
                    ) : (
                      section.groups.map((group) => (
                        <ScoreTable
                          key={group.id}
                          group={group}
                          scores={scores}
                          onScore={
                            isReadOnly
                              ? undefined
                              : (id, score) => {
                                  setScores({ ...scores, [id]: score });
                                  setMessage("");
                                }
                          }
                        />
                      ))
                    ))}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-xs text-neutral-900">
              {message ? (
                <span className="text-red-600">{message}</span>
              ) : isReadOnly ? (
                ""
              ) : changedCount === 0 ? (
                "You have not made any changes to your scores. Are you ready to submit your scorecard?"
              ) : (
                `You have changed ${changedCount} ${changedCount === 1 ? "score" : "scores"}. Are you ready to submit your scorecard?`
              )}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href={listHref} className={smallSecondaryButtonClass}>
                Cancel
              </Link>
              {!isReadOnly && (
                <>
                  <button
                    type="button"
                    onClick={handleSave}
                    className={smallButtonClass}
                  >
                    Save & Quit
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className={smallButtonClass}
                  >
                    Submit Scorecard
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ScoreTableProps {
  group: ScorecardGroup;
  scores: Record<string, number>;
  /** Leave out to show the scores without letting them be changed. */
  onScore?: (criterionId: string, score: number) => void;
}

/** One group of criteria: the previous score and a row of stars for each. */
function ScoreTable({ group, scores, onScore }: ScoreTableProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <table className="w-full min-w-[40rem] border-collapse text-xs text-neutral-900">
        <thead>
          <tr>
            <th
              scope="col"
              className="px-3 py-2 text-left text-sm font-semibold"
            >
              {group.title}
            </th>
            <th scope="col" className="w-24 px-3 py-2 text-left font-normal">
              Previous
            </th>
            <th scope="col" className="w-60 px-3 py-2 text-left font-normal">
              Current
            </th>
          </tr>
        </thead>
        <tbody>
          {group.criteria.map((criterion) => (
            <tr
              key={criterion.id}
              className={cn(
                "border-t border-neutral-200",
                criterion.hasNewJournalEntries && "bg-amber-50",
              )}
            >
              <th
                scope="row"
                className="max-w-md px-3 py-2.5 text-left font-normal"
              >
                {criterion.label}
                {criterion.hasNewJournalEntries && (
                  <span className="ml-2 rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-medium text-amber-950">
                    New journal entries
                  </span>
                )}
              </th>
              <td className="px-3 py-2.5">
                {criterion.previousScore === null ? (
                  "None"
                ) : (
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Star
                      className="size-4 fill-current text-emerald-500"
                      aria-hidden="true"
                    />
                    {criterion.previousScore.toFixed(2)}
                  </span>
                )}
              </td>
              <td className="px-3 py-2.5">
                <StarRating
                  label={criterion.label}
                  name={`score-${criterion.id}`}
                  value={scores[criterion.id]}
                  onChange={
                    onScore && ((score) => onScore(criterion.id, score))
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
