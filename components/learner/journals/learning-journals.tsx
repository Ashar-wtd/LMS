"use client";

import Link from "next/link";
import { useState } from "react";
import { Filter, Share } from "lucide-react";
import { JournalDetails } from "@/components/learner/journals/journal-details";
import { JournalForm } from "@/components/learner/journals/journal-form";
import { TimelineItem } from "@/components/learner/journals/timeline-item";
import { smallButtonClass } from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DateRangeFilter } from "@/components/ui/date-range-filter";
import { InlineSelect } from "@/components/ui/inline-select";
import { Modal } from "@/components/ui/modal";
import { toggleId } from "@/lib/criteria-tree";
import { getLocalIsoNow } from "@/lib/date";
import { downloadTextFile } from "@/lib/download";
import {
  EMPTY_JOURNAL_DRAFT,
  filterJournals,
  getDraftMinutes,
  journalsToCsv,
  NO_JOURNAL_FILTERS,
  toJournalDraft,
} from "@/lib/journals";
import type { Journal, JournalDraft, LearnerJournals } from "@/types/journals";

const NOT_SAVED =
  "It shows here until you leave the page. Saving journals is not connected to a server yet.";

/** A draft turned into the journal it describes. Picked files are listed by name only. */
function toJournal(
  draft: JournalDraft,
  kept: Pick<Journal, "id" | "authorName" | "createdOn">,
): Journal {
  return {
    ...kept,
    title: draft.title.trim(),
    category: draft.category,
    date: draft.date,
    startTime: draft.startTime,
    durationMinutes: getDraftMinutes(draft) ?? 0,
    isOffTheJob: draft.isOffTheJob,
    reflection: draft.reflection.trim(),
    files: [
      ...draft.files,
      // TODO: upload the new files and use the addresses the server gives back.
      ...draft.newFiles.map((file, index) => ({
        name: file.name,
        url: `#not-uploaded-${kept.id}-${index}`,
      })),
    ],
    activityRefs: draft.activityRefs,
    criteriaIds: draft.criteriaIds,
    privacy: draft.privacy,
  };
}

interface LearningJournalsProps {
  data: LearnerJournals;
  /** The learner's timesheet, opened by "Show Timesheet". */
  timesheetHref: string;
}

/**
 * "Learning Journals": a timeline of what the learner did and made of it.
 * The first stop writes a new journal. The others are the saved ones, newest
 * first, each with edit and delete.
 * TODO: journals live in the browser only. `handleCreate`, `handleUpdate` and
 * `handleDelete` are where they should go to the API.
 */
export function LearningJournals({
  data,
  timesheetHref,
}: LearningJournalsProps) {
  const { learnerName, categories, activities, criteria } = data;
  const [journals, setJournals] = useState(data.journals);
  // Ids of the saved journals that are closed. They start open, as in the design.
  const [closedIds, setClosedIds] = useState<string[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  // Counts the journals written in this sitting, to start each form fresh.
  const [writtenCount, setWrittenCount] = useState(0);
  // The day the "new journal" stop shows. It is set when the stop is opened,
  // so the page renders the same on the server and in the browser.
  const [today, setToday] = useState<string | null>(null);
  const [editing, setEditing] = useState<Journal | null>(null);
  const [toDelete, setToDelete] = useState<Journal | null>(null);
  const [areFiltersOpen, setAreFiltersOpen] = useState(false);
  const [filters, setFilters] = useState(NO_JOURNAL_FILTERS);
  const [notice, setNotice] = useState("");

  const visible = filterJournals(journals, filters);
  const firstName = learnerName.split(" ")[0];
  const options = { categories, activities, criteria };

  function toggleWriting() {
    setToday(getLocalIsoNow().slice(0, 10));
    setIsWriting((open) => !open);
  }

  function handleCreate(draft: JournalDraft) {
    const createdOn = getLocalIsoNow().slice(0, 10);
    const journal = toJournal(draft, {
      id: `new-${writtenCount + 1}`,
      authorName: learnerName,
      createdOn,
    });

    setJournals([journal, ...journals]);
    setWrittenCount(writtenCount + 1);
    setIsWriting(false);
    setNotice(`“${journal.title}” was added. ${NOT_SAVED}`);
  }

  function handleUpdate(draft: JournalDraft) {
    if (!editing) return;

    const updated = toJournal(draft, editing);
    setJournals(
      journals.map((journal) =>
        journal.id === updated.id ? updated : journal,
      ),
    );
    setEditing(null);
    setNotice(`“${updated.title}” was updated. ${NOT_SAVED}`);
  }

  function handleDelete(journal: Journal) {
    setJournals(journals.filter(({ id }) => id !== journal.id));
    setToDelete(null);
    setNotice(
      `“${journal.title}” was removed from this page. Deleting journals is not connected to a server yet.`,
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="sr-only">Learning Journals</h1>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={timesheetHref} className={smallButtonClass}>
          Show Timesheet
        </Link>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() =>
              // The file holds the journals the timeline is showing.
              downloadTextFile(
                "learning-journals.csv",
                journalsToCsv(visible),
                "text/csv;charset=utf-8",
              )
            }
            className={smallButtonClass}
          >
            Export
            <Share className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setAreFiltersOpen((open) => !open)}
            aria-expanded={areFiltersOpen}
            className={smallButtonClass}
          >
            Filters
            <Filter className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {areFiltersOpen && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border border-neutral-200 bg-white p-3">
          <InlineSelect
            label="Category:"
            value={filters.category}
            onChange={(category) => setFilters({ ...filters, category })}
            options={[
              { value: "", label: "Show All" },
              ...categories.map((category) => ({
                value: category,
                label: category,
              })),
            ]}
          />
          <DateRangeFilter
            value={filters}
            onApply={(range) => setFilters({ ...filters, ...range })}
          />
        </div>
      )}

      <p role="status" className="text-xs text-neutral-600 empty:hidden">
        {notice}
      </p>

      <ol>
        <TimelineItem
          // Before it is opened the stop borrows the newest journal's day.
          date={today ?? journals[0]?.createdOn ?? "2025-01-01"}
          authorName={learnerName}
          label="the new journal form"
          prompt={`Welcome back ${firstName}! Click here to add a new journal`}
          isOpen={isWriting}
          onToggle={toggleWriting}
          isLast={visible.length === 0}
        >
          <JournalForm
            // A new key empties the form after each journal is created.
            key={writtenCount}
            initialDraft={EMPTY_JOURNAL_DRAFT}
            {...options}
            submitLabel="Create"
            onSubmit={handleCreate}
            onCancel={() => {
              setIsWriting(false);
              setWrittenCount(writtenCount + 1);
            }}
          />
        </TimelineItem>

        {visible.map((journal, index) => (
          <TimelineItem
            key={journal.id}
            date={journal.createdOn}
            authorName={journal.authorName}
            label={`the journal ${journal.title}`}
            isOpen={!closedIds.includes(journal.id)}
            onToggle={() => setClosedIds(toggleId(closedIds, journal.id))}
            isLast={index === visible.length - 1}
          >
            <JournalDetails
              journal={journal}
              activities={activities}
              criteria={criteria}
              onEdit={() => setEditing(journal)}
              onDelete={() => setToDelete(journal)}
            />
          </TimelineItem>
        ))}
      </ol>

      {journals.length > 0 && visible.length === 0 && (
        <p className="text-center text-xs text-neutral-500">
          No journals match these filters.
        </p>
      )}

      {editing && (
        <Modal
          open
          size="lg"
          title="Edit Journal"
          onClose={() => setEditing(null)}
        >
          <JournalForm
            // A new key makes the form start fresh for each journal.
            key={editing.id}
            initialDraft={toJournalDraft(editing)}
            {...options}
            submitLabel="Update"
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete journal"
        message={`Delete “${toDelete?.title ?? ""}”? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() => toDelete && handleDelete(toDelete)}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
