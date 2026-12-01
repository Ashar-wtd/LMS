import Link from "next/link";
import { UserRound } from "lucide-react";
import { FilledField, filledControlClass } from "@/components/ui/filled-field";
import { Panel } from "@/components/ui/panel";
import { EXIT_REVIEW_QUESTIONS } from "@/config/forms/exit-review";
import { cn } from "@/lib/cn";
import type { FormSignature } from "@/types/learner-forms";

interface ExitReviewFormProps {
  signature: FormSignature;
  /** Where "Cancel" goes. */
  cancelHref: string;
}

/** "2025-03-03" becomes "2025/03/03", as the design shows it. */
function formatSignatureDate(iso: string): string {
  return iso.replaceAll("-", "/");
}

export function ExitReviewForm({ signature, cancelHref }: ExitReviewFormProps) {
  const lastIndex = EXIT_REVIEW_QUESTIONS.length - 1;
  const hasOddCount = EXIT_REVIEW_QUESTIONS.length % 2 === 1;

  return (
    // TODO: add an `action` (a Server Action or API call) and a save button.
    <form className="space-y-5">
      <Panel title="Learner Name and Date">
        <div className="grid gap-4 md:grid-cols-2">
          <FilledField label="Learners Name" required>
            <input
              name="learnerName"
              type="text"
              required
              placeholder="Text"
              className={filledControlClass}
            />
          </FilledField>
          <FilledField label="Start Date:">
            <input
              name="startDate"
              type="date"
              className={filledControlClass}
            />
          </FilledField>
        </div>
      </Panel>

      <Panel title="Programme Evaluation">
        <div className="grid gap-4 md:grid-cols-2">
          {EXIT_REVIEW_QUESTIONS.map((question, index) => (
            <FilledField
              key={question.id}
              label={question.label}
              // A last question without a partner spans both columns.
              className={cn(
                hasOddCount && index === lastIndex && "md:col-span-2",
              )}
            >
              <textarea
                name={question.id}
                rows={1}
                placeholder="Text"
                // Grows with the text in browsers that support field-sizing.
                className={cn(
                  filledControlClass,
                  "resize-y [field-sizing:content]",
                )}
              />
            </FilledField>
          ))}
        </div>
      </Panel>

      <Panel title="Signature">
        <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-2.5">
          <div>
            <label className="flex items-center gap-2 text-sm text-neutral-900">
              <input
                type="checkbox"
                name="signed"
                aria-describedby="signature-statement"
                className="size-4 accent-neutral-900"
              />
              Signature
            </label>
            <p
              id="signature-statement"
              className="mt-1.5 text-xs text-neutral-500"
            >
              I agree that the information provided here is an accurate account
              of what has taken place.
            </p>
          </div>

          <div className="text-right">
            <p className="flex items-center justify-end gap-1.5 text-xs font-medium text-neutral-900">
              <UserRound className="size-3.5" aria-hidden="true" />
              {signature.signerName} ({signature.signerRole})
            </p>
            <p className="mt-1.5 text-xs text-neutral-500">
              {formatSignatureDate(signature.date)}
            </p>
          </div>
        </div>
      </Panel>

      <div className="flex justify-center">
        <Link
          href={cancelHref}
          className="inline-flex h-8 items-center rounded-md bg-neutral-900 px-4 text-xs font-medium text-white hover:bg-neutral-700"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
