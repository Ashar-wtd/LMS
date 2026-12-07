import Link from "next/link";
import { ReportLink } from "@/components/trainer/reports/report-links";
import { primaryButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import { getLearnerPath } from "@/config/learner-portfolio";
import type { GeneratedActivity } from "@/types/templates";

interface GenerationReportProps {
  activities: GeneratedActivity[];
  /** Where "Continue" goes. */
  continueHref: string;
}

/** "Learning Activity Generation report": the activities created for each learner. */
export function GenerationReport({
  activities,
  continueHref,
}: GenerationReportProps) {
  return (
    <Panel title="Learning Activity Generation report" headingLevel="h1">
      <div className="space-y-4">
        <table className="w-full border-collapse text-center text-xs text-neutral-900">
          <thead>
            <tr className="border-y border-neutral-200 text-neutral-500">
              <th scope="col" className="px-3 py-2 text-left font-normal">
                Learner&apos;s Name
              </th>
              <th
                scope="col"
                className="border-l border-neutral-200 px-3 py-2 font-normal"
              >
                Learning Activity generated
              </th>
              <th
                scope="col"
                className="border-l border-neutral-200 px-3 py-2 font-normal"
              >
                Assigned By
              </th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity) => (
              <tr
                key={activity.learnerId}
                className="border-b border-neutral-200"
              >
                <td className="px-3 py-2.5 text-left">
                  <ReportLink href={getLearnerPath(activity.learnerId)}>
                    {activity.learnerName}
                  </ReportLink>
                </td>
                <td className="px-3 py-2.5">
                  <ReportLink
                    href={getLearnerPath(
                      activity.learnerId,
                      "learning-activities",
                    )}
                  >
                    {activity.activityCode}
                  </ReportLink>
                </td>
                <td className="px-3 py-2.5">{activity.assignedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* TODO: remove this note once assigning saves through the API. */}
        <p className="text-center text-xs text-neutral-500">
          This is a preview. Assignments are not saved to a server yet.
        </p>

        <div className="flex justify-center">
          <Link href={continueHref} className={primaryButtonClass}>
            Continue
          </Link>
        </div>
      </div>
    </Panel>
  );
}
