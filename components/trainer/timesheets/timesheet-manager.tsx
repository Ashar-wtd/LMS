"use client";

import { useState } from "react";
import { Plus, Share } from "lucide-react";
import { EntryDialog } from "@/components/trainer/timesheets/entry-dialog";
import { OffTheJobPanel } from "@/components/trainer/timesheets/off-the-job-panel";
import {
  CategoryTotalsTable,
  EntryTable,
} from "@/components/trainer/timesheets/timesheet-tables";
import { BackLink } from "@/components/ui/back-link";
import { smallButtonClass } from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { DateRangeFilter } from "@/components/ui/date-range-filter";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { downloadTextFile } from "@/lib/download";
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  paginate,
} from "@/lib/pagination";
import {
  entriesToCsv,
  filterEntries,
  getCategoryTotals,
  getOffTheJobActuals,
  toEntryDraft,
} from "@/lib/timesheets";
import type {
  LearnerTimesheet,
  TimesheetDateRange,
  TimesheetEntry,
  TimesheetEntryDraft,
} from "@/types/timesheets";

const ALL_DATES: TimesheetDateRange = { dateFrom: "", dateTo: "" };

interface TimesheetManagerProps {
  timesheet: LearnerTimesheet;
  /** Where the back arrow goes, and what it is called for screen readers. */
  backHref: string;
  backLabel: string;
  /**
   * Whether the programme's off-the-job figures can be edited and entries
   * added here. A trainer can. A learner adds time through their journals.
   */
  canManage?: boolean;
}

/**
 * The whole Timesheets page: the off-the-job figures, time per category, and
 * the list of entries with its dialog.
 * TODO: the entries and figures live in the browser only, so changes are lost
 * when the page is left. Each handler below is marked where it should call the API.
 */
export function TimesheetManager({
  timesheet,
  backHref,
  backLabel,
  canManage = true,
}: TimesheetManagerProps) {
  const [plan, setPlan] = useState(timesheet.offTheJob);
  const [entries, setEntries] = useState(timesheet.entries);
  // The two tables are filtered separately, as the design gives each its own dates.
  const [totalsRange, setTotalsRange] = useState(ALL_DATES);
  const [entriesRange, setEntriesRange] = useState(ALL_DATES);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [pageNumber, setPageNumber] = useState(1);
  const [openEntry, setOpenEntry] = useState<TimesheetEntryDraft | null>(null);
  const [entryToDelete, setEntryToDelete] = useState<TimesheetEntry | null>(
    null,
  );

  const actuals = getOffTheJobActuals(entries);
  const listedEntries = filterEntries(entries, entriesRange);
  const page = paginate(listedEntries, pageNumber, pageSize);

  function handleSaveEntry(draft: TimesheetEntryDraft) {
    const saved = {
      description: draft.description.trim(),
      category: draft.category,
      spentBy: draft.spentBy,
      startsAt: `${draft.startDate}T${draft.startTime}`,
      durationMinutes: Number(draft.durationMinutes),
      isOffTheJob: draft.isOffTheJob,
    };

    // TODO: create or update the entry through the API.
    setEntries((current) =>
      draft.id
        ? current.map((entry) =>
            entry.id === draft.id ? { ...entry, ...saved } : entry,
          )
        : [
            ...current,
            {
              ...saved,
              id: crypto.randomUUID(),
              recordedBy: timesheet.recorderName,
            },
          ],
    );
    setOpenEntry(null);
  }

  function handleDeleteEntry(id: string) {
    // TODO: delete the entry through the API.
    setEntries((current) => current.filter((entry) => entry.id !== id));
    setEntryToDelete(null);
  }

  function openNewEntry() {
    const [startDate, startTime] = timesheet.newEntryStartsAt.split("T");

    setOpenEntry({
      id: "",
      description: "",
      category: timesheet.categories[0],
      spentBy: timesheet.people[0],
      startDate,
      startTime,
      durationMinutes: "",
      isOffTheJob: false,
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BackLink href={backHref} label={backLabel} />
          <h1 className="text-xl font-bold text-neutral-900">Timesheets</h1>
        </div>
        <button
          type="button"
          onClick={() =>
            // The file holds the entries the list is showing, on every page of it.
            downloadTextFile(
              "timesheet-entries.csv",
              entriesToCsv(listedEntries),
              "text/csv;charset=utf-8",
            )
          }
          className={smallButtonClass}
        >
          Export
          <Share className="size-3.5" aria-hidden="true" />
        </button>
      </div>

      <OffTheJobPanel
        plan={plan}
        actualMinutes={actuals.minutes}
        lastActivityDate={actuals.lastActivityDate}
        // TODO: save the three figures through the API.
        onSave={
          canManage ? (changes) => setPlan({ ...plan, ...changes }) : undefined
        }
      />

      <Panel title="Timesheets">
        <div className="space-y-4">
          <DateRangeFilter value={totalsRange} onApply={setTotalsRange} />
          <CategoryTotalsTable
            totals={getCategoryTotals(filterEntries(entries, totalsRange))}
          />
        </div>
      </Panel>

      <Panel
        title="Entries"
        afterTitle={
          <InlineSelect
            label="Page number:"
            value={String(page.page)}
            onChange={(value) => setPageNumber(Number(value))}
            options={Array.from({ length: page.pageCount }, (_, index) => ({
              value: String(index + 1),
              label: String(index + 1),
            }))}
          />
        }
        action={
          <div className="flex flex-wrap items-center gap-3">
            <InlineSelect
              label="Records per page:"
              value={String(pageSize)}
              onChange={(value) => {
                setPageSize(Number(value));
                setPageNumber(1);
              }}
              options={PAGE_SIZE_OPTIONS.map((size) => ({
                value: String(size),
                label: String(size),
              }))}
            />
            {canManage && (
              <button
                type="button"
                onClick={openNewEntry}
                className={smallButtonClass}
              >
                Create timesheet entry
                <Plus className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        }
      >
        <div className="space-y-4">
          <DateRangeFilter
            value={entriesRange}
            onApply={(range) => {
              setEntriesRange(range);
              setPageNumber(1);
            }}
          />
          <EntryTable
            entries={page.items}
            onEdit={(entry) => setOpenEntry(toEntryDraft(entry))}
            onDelete={setEntryToDelete}
          />
        </div>
      </Panel>

      {openEntry && (
        <EntryDialog
          // A new key makes the dialog start fresh for each entry.
          key={openEntry.id || "new"}
          entry={openEntry}
          categories={timesheet.categories}
          people={timesheet.people}
          onSave={handleSaveEntry}
          onClose={() => setOpenEntry(null)}
        />
      )}
      <ConfirmDialog
        open={entryToDelete !== null}
        title="Delete timesheet entry"
        message={`Delete “${entryToDelete?.description ?? ""}”? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() => entryToDelete && handleDeleteEntry(entryToDelete.id)}
        onCancel={() => setEntryToDelete(null)}
      />
    </div>
  );
}
