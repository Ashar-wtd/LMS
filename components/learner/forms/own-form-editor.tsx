"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ExitReviewFields } from "@/components/trainer/forms/exit-review-form";
import { QuestionGrid } from "@/components/trainer/forms/question-grid";
import {
  smallButtonClass,
  smallDangerButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import { OWN_FORMS, type OwnFormId } from "@/config/forms";
import { LEARNER_FEEDBACK_QUESTIONS } from "@/config/forms/learner-feedback";
import type { PlanSignatory } from "@/types/visits";

interface OwnFormEditorProps {
  formId: OwnFormId;
  /** Who signs the form. The learner can tick their own box. */
  signatories: PlanSignatory[];
  /** Where "Cancel" goes: the list of the form's saved copies. */
  listHref: string;
}

/**
 * One copy of a form, as the learner fills it in: the form's questions, the
 * signatures, then Save, Cancel and Delete.
 * TODO: nothing here is sent to a server yet. `handleSave` and `handleDelete`
 * are where the answers should be saved, or the copy deleted, through the API.
 */
export function OwnFormEditor({
  formId,
  signatories,
  listHref,
}: OwnFormEditorProps) {
  const [signedIds, setSignedIds] = useState(() =>
    signatories.filter((s) => s.isSigned).map((s) => s.id),
  );
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [message, setMessage] = useState("");

  // The browser checks the required answers before this runs.
  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "The form was not saved. Saving is not connected to a server yet.",
    );
  }

  function handleDelete() {
    setIsConfirmingDelete(false);
    setMessage(
      "The form was not deleted. Deleting is not connected to a server yet.",
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      {formId === "exit-review" ? (
        <ExitReviewFields />
      ) : (
        <Panel title="Training Feedback">
          <QuestionGrid questions={LEARNER_FEEDBACK_QUESTIONS} />
        </Panel>
      )}

      <Panel title="Signature">
        <div className="space-y-3">
          {signatories.map((signatory) => (
            <SignatureField
              key={signatory.id}
              signature={signatory}
              name={`signed-${signatory.id}`}
              disabled={!signatory.canSign}
              checked={signedIds.includes(signatory.id)}
              onChange={(isSigned) =>
                setSignedIds((ids) =>
                  isSigned
                    ? [...ids, signatory.id]
                    : ids.filter((id) => id !== signatory.id),
                )
              }
            />
          ))}
        </div>
      </Panel>

      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" className={smallButtonClass}>
          Save
        </button>
        <Link href={listHref} className={smallSecondaryButtonClass}>
          Cancel
        </Link>
        <p role="status" className="text-xs text-red-600">
          {message}
        </p>
        <button
          type="button"
          onClick={() => setIsConfirmingDelete(true)}
          className={`${smallDangerButtonClass} ml-auto`}
        >
          Delete
        </button>
      </div>

      <ConfirmDialog
        open={isConfirmingDelete}
        title="Delete form"
        message={`Delete this copy of “${OWN_FORMS[formId].name}”? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setIsConfirmingDelete(false)}
      />
    </form>
  );
}
