import { useId } from "react";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Panel } from "@/components/ui/panel";
import type { VisitType } from "@/types/reports";
import type {
  NextVisitDetails,
  PlanFormOptions,
  PlanVisitDetails,
} from "@/types/visits";

const VISIT_TYPE_CHOICES: { value: VisitType; label: string }[] = [
  { value: "face-to-face", label: "Face-to-face visit" },
  { value: "remote", label: "Remote session" },
];

interface TypeAndLocationProps {
  /** Keeps the two "Type" groups on the page apart. */
  groupName: string;
  visitType: VisitType;
  location: string;
  onChange: (changes: { visitType?: VisitType; location?: string }) => void;
}

/** "Type" choice and "Location" box, shared by every panel that describes a visit. */
export function TypeAndLocation({
  groupName,
  visitType,
  location,
  onChange,
}: TypeAndLocationProps) {
  const locationId = useId();

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      <fieldset>
        <legend className="text-xs text-neutral-900">Type</legend>
        <div className="mt-2 flex h-8 flex-wrap items-center gap-x-4">
          {VISIT_TYPE_CHOICES.map((choice) => (
            <label
              key={choice.value}
              className="flex items-center gap-2 text-xs text-neutral-900"
            >
              <input
                type="radio"
                name={groupName}
                checked={visitType === choice.value}
                onChange={() => onChange({ visitType: choice.value })}
                className="size-4 accent-neutral-900"
              />
              {choice.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="w-full sm:w-64">
        <label htmlFor={locationId} className="text-xs text-neutral-900">
          Location
        </label>
        <input
          id={locationId}
          type="text"
          value={location}
          onChange={(event) => onChange({ location: event.target.value })}
          placeholder="Enter location"
          className="mt-2 block h-8 w-full rounded-md border border-neutral-200 bg-white px-2.5 text-xs text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-900"
        />
      </div>
    </div>
  );
}

interface ThisVisitPanelProps {
  visit: PlanVisitDetails;
  options: PlanFormOptions;
  /** Shown under the title box when the plan is saved without a title. */
  titleError: string | null;
  onChange: (changes: Partial<PlanVisitDetails>) => void;
}

/** "This Plan Of Activity/action Visit": what the visit is and how it went. */
export function ThisVisitPanel({
  visit,
  options,
  titleError,
  onChange,
}: ThisVisitPanelProps) {
  const titleErrorId = useId();

  return (
    <Panel title="This Plan Of Activity/action Visit">
      <div className="space-y-4">
        <TypeAndLocation
          groupName="this-visit-type"
          visitType={visit.visitType}
          location={visit.location}
          onChange={onChange}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <FilledField label="Title" required>
              <input
                type="text"
                value={visit.title}
                onChange={(event) => onChange({ title: event.target.value })}
                aria-required="true"
                aria-invalid={titleError !== null}
                aria-describedby={titleError ? titleErrorId : undefined}
                className={filledControlClass}
              />
            </FilledField>
            {titleError && (
              <p
                id={titleErrorId}
                role="alert"
                className="mt-1.5 text-xs text-red-600"
              >
                {titleError}
              </p>
            )}
          </div>
          <FilledField label="Learner status">
            <select
              value={visit.learnerStatus}
              onChange={(event) =>
                onChange({ learnerStatus: event.target.value })
              }
              className={filledControlClass}
            >
              {options.learnerStatuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </FilledField>
          <FilledField label="Outcome">
            <select
              value={visit.outcome}
              onChange={(event) => onChange({ outcome: event.target.value })}
              className={filledControlClass}
            >
              {options.outcomes.map((outcome) => (
                <option key={outcome}>{outcome}</option>
              ))}
            </select>
          </FilledField>
          <FilledField label="Date">
            <input
              type="date"
              value={visit.date}
              onChange={(event) => onChange({ date: event.target.value })}
              className={filledControlClass}
            />
          </FilledField>
        </div>
      </div>
    </Panel>
  );
}

const NEXT_VISIT_TIMES = [
  { key: "startDate", label: "Start Date", type: "date" },
  { key: "endDate", label: "End Date", type: "date" },
  { key: "startTime", label: "Start time", type: "time" },
  { key: "endTime", label: "End time", type: "time" },
] as const;

interface NextVisitPanelProps {
  nextVisit: NextVisitDetails;
  onChange: (changes: Partial<NextVisitDetails>) => void;
}

/** "Set Next Planned Visit". Unticking the title switches the whole panel off. */
export function NextVisitPanel({ nextVisit, onChange }: NextVisitPanelProps) {
  return (
    <Panel
      title="Set Next Planned Visit"
      beforeTitle={
        <input
          type="checkbox"
          checked={nextVisit.isPlanned}
          onChange={(event) => onChange({ isPlanned: event.target.checked })}
          aria-label="Plan the next visit"
          className="size-4 accent-neutral-900"
        />
      }
    >
      <fieldset
        disabled={!nextVisit.isPlanned}
        className="space-y-4 disabled:opacity-50"
      >
        <legend className="sr-only">Next planned visit</legend>
        <TypeAndLocation
          groupName="next-visit-type"
          visitType={nextVisit.visitType}
          location={nextVisit.location}
          onChange={onChange}
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {NEXT_VISIT_TIMES.map(({ key, label, type }) => (
            <FilledField key={key} label={label}>
              <input
                type={type}
                value={nextVisit[key]}
                onChange={(event) => onChange({ [key]: event.target.value })}
                className={filledControlClass}
              />
            </FilledField>
          ))}
        </div>
      </fieldset>
    </Panel>
  );
}
