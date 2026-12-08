import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FileText } from "lucide-react";
import { CommentList } from "@/components/trainer/comments/comment-list";
import {
  PlanTaskCard,
  TaskField,
} from "@/components/trainer/templates/plan-task-card";
import { PlanVisitSummary } from "@/components/trainer/templates/plan-visit-summary";
import { BackLink } from "@/components/ui/back-link";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { CollapsibleBlock } from "@/components/ui/collapsible-block";
import { Panel } from "@/components/ui/panel";
import { SignatureField } from "@/components/ui/signature-field";
import {
  getLearnerUnitPath,
  getLearningActivityPath,
  getPanelPath,
} from "@/config/learner-portfolio";
import { formatOptionalDate } from "@/lib/format";
import { getLearnerPlan } from "@/lib/mock/visits";

export const metadata: Metadata = {
  title: "Plan Of Activity/action",
};

interface PageProps {
  params: Promise<{ learnerId: string; planId: string }>;
}

export default function PlanPage({ params }: PageProps) {
  return (
    // The learner and the plan come from the URL, which is only known per request.
    <Suspense
      fallback={<p className="text-sm text-neutral-500">Loading plan…</p>}
    >
      <Plan params={params} />
    </Suspense>
  );
}

/** A saved plan, read-only. TODO: a plan that is not signed yet needs the editable form. */
async function Plan({ params }: PageProps) {
  const { learnerId, planId } = await params;
  const plan = await getLearnerPlan(learnerId, planId);
  if (!plan) notFound();

  const backHref = getPanelPath(learnerId, "plans");
  const signedNote = plan.signatories.some(({ isSigned }) => isSigned) && (
    <p className="text-xs text-green-700">
      This plan of activity/action has already been signed.
    </p>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <BackLink href={backHref} label="Back to the learner's plans" />
        <h1 className="text-xl font-bold text-neutral-900">
          Plan Of Activity/action
        </h1>
      </div>

      <Panel title="Schedules and Appointments" action={signedNote}>
        <PlanVisitSummary visit={plan.visit} />
      </Panel>

      <Panel title="Plan Of Activity/Action" action={signedNote}>
        <div className="space-y-5">
          <CollapsibleBlock title="Tasks">
            {plan.tasks.length === 0 ? (
              <p className="text-xs text-neutral-500">No tasks were set.</p>
            ) : (
              <div className="space-y-3">
                {plan.tasks.map((task) => (
                  <PlanTaskCard
                    key={task.id}
                    task={task}
                    instructionsLabel="Details of Planned Learning Activity"
                    unitHref={getLearnerUnitPath(learnerId, task.unit.id)}
                    extraFields={
                      <>
                        <TaskField label="Start Date">
                          {formatOptionalDate(task.startDate) || "Not set"}
                        </TaskField>
                        <TaskField label="Due Date">
                          {formatOptionalDate(task.dueDate) || "Not set"}
                        </TaskField>
                      </>
                    }
                    action={
                      <Link
                        href={getLearningActivityPath(
                          learnerId,
                          task.activityRef,
                        )}
                        className={smallButtonClass}
                      >
                        Go to Learning Activity
                      </Link>
                    }
                  />
                ))}
              </div>
            )}
          </CollapsibleBlock>

          <PlanSection title="Attachments">
            {plan.attachments.length === 0 ? (
              <p>Nothing Attached</p>
            ) : (
              <ul className="space-y-1">
                {plan.attachments.map((file) => (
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
          </PlanSection>

          <PlanSection title="Feedback & Comments">
            {plan.comments.length === 0 ? (
              <p>No comments</p>
            ) : (
              <CommentList comments={plan.comments} />
            )}
          </PlanSection>

          <PlanSection title="Issues Arising">
            <p>{plan.issues || "No issues"}</p>
          </PlanSection>

          <section>
            <h2 className="text-sm font-semibold text-neutral-900">
              Signatures
            </h2>
            <div className="mt-2 space-y-3">
              {plan.signatories.map((signatory) => (
                <SignatureField
                  key={signatory.id}
                  signature={signatory}
                  name={`signed-${signatory.id}`}
                  checked={signatory.isSigned}
                  disabled
                />
              ))}
            </div>
          </section>

          <div className="flex justify-center">
            <Link href={backHref} className={smallSecondaryButtonClass}>
              Cancel
            </Link>
          </div>
        </div>
      </Panel>
    </div>
  );
}

/** A titled, read-only part of the plan. */
function PlanSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-neutral-900">{title}</h2>
      <div className="mt-2 text-xs text-neutral-500">{children}</div>
    </section>
  );
}
