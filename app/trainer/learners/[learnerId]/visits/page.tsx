import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { ReportTable } from "@/components/trainer/reports/report-table";
import { LearnerSwitch } from "@/components/trainer/visits/learner-switch";
import { AutoSubmitDate } from "@/components/ui/auto-submit-date";
import { AutoSubmitSelect } from "@/components/ui/auto-submit-select";
import { BackLink } from "@/components/ui/back-link";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { getLearnerPath, getNewPlanPath } from "@/config/learner-portfolio";
import { getScheduledVisits, getVisitLearners } from "@/lib/mock/visits";
import type { ReportRow } from "@/lib/reports/types";
import type { SearchParams } from "@/lib/search-params";
import {
  formatVisitTime,
  readVisitFilters,
  VISIT_TYPE_LABELS,
} from "@/lib/visits";
import type { ScheduledVisit } from "@/types/visits";

const FORM_ID = "visit-filters";
const HEADERS = [
  "Date/ Time",
  "Location",
  "Planned Activities",
  "Actual Activities",
];

export const metadata: Metadata = {
  title: "Visits",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
  searchParams: Promise<SearchParams>;
}

export default function VisitsPage(props: PageProps) {
  return (
    // The learner and filters come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading visits…</p>}
    >
      <Visits {...props} />
    </Suspense>
  );
}

async function Visits({ params, searchParams }: PageProps) {
  const { learnerId } = await params;
  const filters = readVisitFilters(await searchParams);
  const [learners, visits] = await Promise.all([
    getVisitLearners(),
    getScheduledVisits(learnerId, filters),
  ]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink
          href={getLearnerPath(learnerId)}
          label="Back to learner portfolio"
        />
        <h1 className="text-xl font-bold text-neutral-900">Visits</h1>
      </div>

      <Panel title="Schedules">
        <div className="space-y-4">
          {/* A plain GET form: the date and type controls belong to it by its id. */}
          <form id={FORM_ID} method="get" className="hidden" />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <LearnerSwitch learners={learners} learnerId={learnerId} />
            <AutoSubmitDate
              formId={FORM_ID}
              name="dateFrom"
              label="Date From:"
              value={filters.dateFrom}
            />
            <AutoSubmitDate
              formId={FORM_ID}
              name="dateTo"
              label="Date To:"
              value={filters.dateTo}
            />
            <AutoSubmitSelect
              formId={FORM_ID}
              name="visitType"
              label="Visit Type:"
              value={filters.visitType}
              options={[
                { value: "", label: "All types" },
                ...Object.entries(VISIT_TYPE_LABELS).map(([value, label]) => ({
                  value,
                  label,
                })),
              ]}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href={getNewPlanPath(learnerId)} className={smallButtonClass}>
              Create new Plan Of Activity/action
              <Plus className="size-3.5" aria-hidden="true" />
            </Link>
            {/* TODO: link this to the new progress review page once it is designed. */}
            <button
              type="button"
              disabled
              title="The progress review screen is not designed yet"
              className={smallButtonClass}
            >
              Create new Progress Review
              <Plus className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <ReportTable headers={HEADERS} rows={visits.map(toRow)} />
        </div>
      </Panel>
    </div>
  );
}

function toRow(visit: ScheduledVisit): ReportRow {
  const time = formatVisitTime(visit);

  return {
    key: visit.id,
    cells: [
      { text: time, content: time },
      { text: visit.location, content: visit.location },
      toActivityCell(visit.plannedActivities),
      toActivityCell(visit.actualActivities),
    ],
  };
}

function toActivityCell(names: string[]) {
  // TODO: make each activity a link to its page once those are designed.
  return { text: names.join(", "), content: <ActivityNames names={names} /> };
}

function ActivityNames({ names }: { names: string[] }) {
  return (
    <ul className="space-y-1 text-blue-600">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
