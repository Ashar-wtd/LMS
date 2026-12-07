import { FileText } from "lucide-react";
import { PlanAttachments } from "@/components/trainer/visits/plan-attachments";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { LongTextField } from "@/components/ui/long-text-field";
import {
  WITNESS_CRITERIA,
  WITNESS_TITLES,
  WITNESS_TYPE_LABELS,
} from "@/config/witnesses";
import { toggleId } from "@/lib/criteria-tree";
import { CONTACT_FIELDS, WITNESS_SECTIONS } from "@/lib/witnesses";
import type {
  WitnessDetails,
  WitnessDocument,
  WitnessType,
} from "@/types/witnesses";

interface SectionProps {
  details: WitnessDetails;
  onChange: (changes: Partial<WitnessDetails>) => void;
}

/** "Expert Witness/ Witness": which of the two is being presented. */
export function WitnessTypeSection({ details, onChange }: SectionProps) {
  return (
    <fieldset className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
      {/* The legend is for screen readers. The same text is shown by the paragraph. */}
      <legend className="sr-only">
        What kind of actor are you going to present?
      </legend>
      <p aria-hidden="true" className="text-xs text-neutral-800">
        What kind of actor are you going to present?
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
        {(Object.keys(WITNESS_TYPE_LABELS) as WitnessType[]).map((type) => (
          <label
            key={type}
            className="flex items-center gap-2 text-sm text-neutral-900"
          >
            <input
              type="radio"
              name="witness-type"
              checked={details.type === type}
              onChange={() => onChange({ type })}
              className="size-4 accent-neutral-900"
            />
            {WITNESS_TYPE_LABELS[type]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** How wide each contact box is on a large screen, out of twelve columns. */
const CONTACT_SPANS: Record<(typeof CONTACT_FIELDS)[number]["key"], string> = {
  firstName: "lg:col-span-5",
  lastName: "lg:col-span-5",
  companyName: "lg:col-span-4",
  position: "lg:col-span-4",
  telephone: "lg:col-span-4",
  address: "lg:col-span-6",
  postalCode: "lg:col-span-2",
  email: "lg:col-span-4",
};

/** "Expert Witness Name & Contact". */
export function WitnessContactSection({ details, onChange }: SectionProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
      <FilledField label="Title" surface="white" className="lg:col-span-2">
        <select
          value={details.title}
          onChange={(event) => onChange({ title: event.target.value })}
          className={filledControlClass}
        >
          <option value="">Select</option>
          {WITNESS_TITLES.map((title) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </FilledField>

      {CONTACT_FIELDS.map(({ key, label, required }) => (
        <FilledField
          key={key}
          label={label}
          required={required}
          surface="white"
          className={CONTACT_SPANS[key]}
        >
          <input
            type={
              key === "email" ? "email" : key === "telephone" ? "tel" : "text"
            }
            value={details[key]}
            onChange={(event) => onChange({ [key]: event.target.value })}
            aria-required={required}
            placeholder="Text"
            className={filledControlClass}
          />
        </FilledField>
      ))}
    </div>
  );
}

/** "Expert Witness Status/ Criteria": the relationship, a comment and the criteria. */
export function WitnessCriteriaSection({ details, onChange }: SectionProps) {
  return (
    <div className="space-y-3">
      <FilledField label="Relationship to learner" required surface="white">
        <input
          type="text"
          value={details.relationshipToLearner}
          onChange={(event) =>
            onChange({ relationshipToLearner: event.target.value })
          }
          aria-required="true"
          placeholder="Text"
          className={filledControlClass}
        />
      </FilledField>
      <FilledField label="Comment" surface="white">
        <input
          type="text"
          value={details.comment}
          onChange={(event) => onChange({ comment: event.target.value })}
          placeholder="Text"
          className={filledControlClass}
        />
      </FilledField>

      {WITNESS_CRITERIA.map((criterion) => {
        const textId = `criterion-${criterion.id}`;

        return (
          <div
            key={criterion.id}
            className="rounded-lg border border-neutral-200 px-3 py-2.5"
          >
            <label className="flex items-center gap-2 text-sm text-neutral-900">
              <input
                type="checkbox"
                checked={details.criteriaIds.includes(criterion.id)}
                onChange={() =>
                  onChange({
                    criteriaIds: toggleId(details.criteriaIds, criterion.id),
                  })
                }
                aria-describedby={textId}
                className="size-4 accent-neutral-900"
              />
              <span>
                {criterion.heading}
                {criterion.rule === "always" && (
                  <span aria-hidden="true"> *</span>
                )}
              </span>
            </label>
            <p id={textId} className="mt-1.5 text-xs text-neutral-700">
              {criterion.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}

interface WitnessDocumentsSectionProps extends SectionProps {
  /** Documents already saved with the witness. */
  savedDocuments: WitnessDocument[];
  /** Files picked on this page and not saved yet. */
  files: File[];
  onFilesChange: (files: File[]) => void;
  /** Hide the button that adds files. */
  readOnly: boolean;
}

/** "Authenticating Documents": a description of the evidence, and the files. */
export function WitnessDocumentsSection({
  details,
  onChange,
  savedDocuments,
  files,
  onFilesChange,
  readOnly,
}: WitnessDocumentsSectionProps) {
  return (
    <div className="space-y-3">
      <LongTextField
        label={WITNESS_SECTIONS.documents}
        hideLabel
        name="evidenceDescription"
        rows={4}
        value={details.evidenceDescription}
        onChange={(evidenceDescription) => onChange({ evidenceDescription })}
      />

      {savedDocuments.length > 0 && (
        <ul className="space-y-2">
          {savedDocuments.map((document) => (
            <li
              key={document.name}
              className="flex items-center gap-2 text-xs text-neutral-900"
            >
              <FileText className="size-4 shrink-0" aria-hidden="true" />
              <a href={document.url} className="underline underline-offset-2">
                {document.name}
              </a>
            </li>
          ))}
        </ul>
      )}

      {readOnly ? (
        savedDocuments.length === 0 && (
          <p className="text-sm text-neutral-900">Nothing is attached</p>
        )
      ) : (
        <PlanAttachments files={files} onChange={onFilesChange} />
      )}
    </div>
  );
}
