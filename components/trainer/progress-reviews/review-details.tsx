import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen, FileText } from "lucide-react";
import { CommentBox } from "@/components/trainer/comments/comment-box";
import { smallButtonClass } from "@/components/ui/button-styles";
import { DetailField } from "@/components/ui/detail-field";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import {
  getLearnerUnitPath,
  getLearningActivityPath,
} from "@/config/learner-portfolio";
import { formatOptionalDate, formatShortDate } from "@/lib/format";
import type { ProgressReviewDetail } from "@/types/progress-reviews";

interface ReviewDetailsProps {
  learnerId: string;
  review: ProgressReviewDetail;
  /** Where "Cancel" goes. */
  cancelHref: string;
}

/**
 * "Progress Review Details": a signed review. Everything is read-only apart
 * from the comments, where the trainer can still write to the learner.
 */
export function ReviewDetails({
  learnerId,
  review,
  cancelHref,
}: ReviewDetailsProps) {
  return (
    <Panel
      title="Progress Review"
      action={
        <p className="text-xs text-green-700">
          This progress review has already been signed.
        </p>
      }
    >
      <div className="space-y-5">
        <Section title="Summary">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <DetailField label="Actual Date">
              {formatShortDate(review.actualDate)}
            </DetailField>
            <DetailField label="Scheduled Progress Review Date">
              {formatShortDate(review.scheduledAt.slice(0, 10))}
            </DetailField>
            <DetailField label="Last Progress Review Date">
              {formatOptionalDate(review.lastReviewDate) || "None"}
            </DetailField>
            <DetailField label="Progress Review Type">
              {review.reviewType}
            </DetailField>
            <DetailField label="LSF">
              {review.lsf ?? "Not specified"}
            </DetailField>
            <DetailField label="Learner Status:">
              {review.learnerStatus}
            </DetailField>
          </dl>
        </Section>

        <Section title="Unit Progression between progress reviews">
          {review.units.length === 0 ? (
            <p className="text-xs text-neutral-500">No units to show.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {review.units.map((unit) => (
                <li key={unit.id} className="rounded-lg bg-neutral-100 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white">
                      <BookOpen className="size-4" aria-hidden="true" />
                    </span>
                    <Link
                      href={getLearnerUnitPath(learnerId, unit.id)}
                      className="text-sm font-semibold text-blue-600 hover:underline"
                    >
                      {unit.name}
                    </Link>
                  </div>
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                    <p className="text-xs text-neutral-700">
                      Planned end date:
                      <span className="mt-1 block text-sm font-semibold text-neutral-900">
                        {formatShortDate(unit.plannedEndDate)}
                      </span>
                    </p>
                    <UnitProgress value={unit.progressPercent} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Achievements between progress reviews">
          <dl className="space-y-4">
            <DetailField label="Learning Activities Completed">
              {review.completedActivities.length === 0 ? (
                "No learning activities completed"
              ) : (
                <ul className="flex flex-wrap gap-x-2 gap-y-1">
                  {review.completedActivities.map((ref) => (
                    <li key={ref}>
                      <Link
                        href={getLearningActivityPath(learnerId, ref)}
                        aria-label={`Open learning activity ${ref}`}
                        className="text-blue-600 hover:underline"
                      >
                        [{ref}]
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </DetailField>
            <DetailField label="Units Signed Off">
              {review.signedOffUnits.join(", ") || "No units signed off"}
            </DetailField>
          </dl>
        </Section>

        <Section title="Attachments">
          {review.attachments.length === 0 ? (
            <p className="text-xs text-neutral-500">Nothing is attached</p>
          ) : (
            <ul className="space-y-1 text-xs">
              {review.attachments.map((file) => (
                <li key={file.url}>
                  <a
                    href={file.url}
                    className="inline-flex items-center gap-1.5 text-neutral-900 underline underline-offset-2"
                  >
                    <FileText className="size-3.5" aria-hidden="true" />
                    {file.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Feedback & Comments">
          <CommentBox
            comments={review.comments}
            trainerName={review.trainerName}
            learnerName={review.learnerName}
          />
        </Section>

        <Section title="Declarations">
          <div className="space-y-3">
            {review.signatories.map((signatory) => (
              <SignatureField
                key={signatory.id}
                signature={signatory}
                name={`signed-${signatory.id}`}
                checked={signatory.isSigned}
                disabled
              />
            ))}
          </div>
        </Section>

        <div className="flex justify-center">
          <Link href={cancelHref} className={smallButtonClass}>
            Cancel
          </Link>
        </div>
      </div>
    </Panel>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

/** "Progress" above a bar with the percentage printed on it. The track is white, to show on the grey card. */
function UnitProgress({ value }: { value: number }) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));

  return (
    <div className="text-xs text-neutral-700">
      Progress
      <div
        role="meter"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${percent}%`}
        className="relative mt-1 h-5 w-28 overflow-hidden rounded-md bg-white"
      >
        <div
          className="h-full rounded-md bg-indigo-200"
          style={{ width: `${percent}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-neutral-900">
          {percent}%
        </span>
      </div>
    </div>
  );
}
