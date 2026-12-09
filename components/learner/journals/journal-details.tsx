import type { ReactNode } from "react";
import { CalendarDays, Lock, SquarePen, Trash2 } from "lucide-react";
import { JournalSections } from "@/components/learner/journals/journal-sections";
import { JOURNAL_PRIVACY_LABELS } from "@/config/journals";
import { MONTH_NAMES } from "@/lib/charts";
import { formatTime12h } from "@/lib/format";
import type { Journal, JournalActivity } from "@/types/journals";
import type { Criterion } from "@/types/templates";

const boxClass =
  "rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5";
const iconButtonClass =
  "rounded p-1 text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

/** "2024-12-27" becomes "27 Dec, 2024". */
function formatJournalDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day} ${MONTH_NAMES[Number(month) - 1]}, ${year}`;
}

interface JournalDetailsProps {
  journal: Journal;
  activities: JournalActivity[];
  criteria: Criterion[];
  onEdit: () => void;
  onDelete: () => void;
}

/** A saved journal, laid out like the form it was written in but only to read. */
export function JournalDetails({
  journal,
  activities,
  criteria,
  onEdit,
  onDelete,
}: JournalDetailsProps) {
  return (
    <div className="space-y-3">
      <dl className="space-y-3">
        <Field label="Title">{journal.title}</Field>
        <Field label="Select a category">{journal.category}</Field>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Date">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              {formatJournalDate(journal.date)}
            </span>
          </Field>
          <Field label="Time">{formatTime12h(journal.startTime)}</Field>
          <Field label="Duration">{journal.durationMinutes} minutes</Field>
          <Field label="Activity type">
            {journal.isOffTheJob ? "Off the job" : "On the job"}
          </Field>
        </div>
        <div className={boxClass}>
          <dt className="sr-only">Reflection</dt>
          <dd className="min-h-14 whitespace-pre-wrap text-sm text-neutral-900">
            {journal.reflection || (
              <span className="text-neutral-400">No reflection written</span>
            )}
          </dd>
        </div>
      </dl>

      <JournalSections
        files={journal.files}
        activityRefs={journal.activityRefs}
        criteriaIds={journal.criteriaIds}
        activities={activities}
        criteria={criteria}
      />

      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-xs text-neutral-900">
          <Lock className="size-3.5" aria-hidden="true" />
          Privacy: {JOURNAL_PRIVACY_LABELS[journal.privacy]}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit the journal ${journal.title}`}
            className={iconButtonClass}
          >
            <SquarePen className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete the journal ${journal.title}`}
            className={iconButtonClass}
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

/** A grey box with a small label and the value under it. */
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={boxClass}>
      <dt className="text-xs text-neutral-800">{label}</dt>
      <dd className="mt-1 text-sm text-neutral-900">{children}</dd>
    </div>
  );
}
