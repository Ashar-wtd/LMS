import type { ReactNode } from "react";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { DetailField } from "@/components/ui/detail-field";
import { formatShortDate } from "@/lib/format";
import type { PlanVisit } from "@/types/templates";

const FACE_TO_FACE = "Face-to-face visit";

interface PlanVisitSummaryProps {
  visit: PlanVisit;
}

/** Read-only "Schedules and Appointments": this visit beside the next planned one. */
export function PlanVisitSummary({ visit }: PlanVisitSummaryProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <VisitColumn title="This Plan Of Activity/action Visit">
        <DetailField label="Title">{visit.title}</DetailField>
        <DetailField label="Date">{formatShortDate(visit.date)}</DetailField>
        <DetailField label="Type">
          <VisitTypeBox isFaceToFace={visit.isFaceToFace} />
        </DetailField>
        <DetailField label="Learner Status">{visit.learnerStatus}</DetailField>
        <DetailField label="Outcome">{visit.outcome ?? "Not Set"}</DetailField>
      </VisitColumn>

      <VisitColumn title="Set Next Planned Visit">
        <DetailField label="Visit Type">{visit.next.visitType}</DetailField>
        <DetailField label="Type">
          <VisitTypeBox isFaceToFace={visit.next.isFaceToFace} />
        </DetailField>
        <DetailField label="Location">{visit.next.location}</DetailField>
        <div className="grid grid-cols-2 gap-4">
          <DetailField label="Start Date">
            {formatShortDate(visit.next.startDate)}
          </DetailField>
          <DetailField label="End Date">
            {formatShortDate(visit.next.endDate)}
          </DetailField>
          <DetailField label="Start Time:">{visit.next.startTime}</DetailField>
          <DetailField label="End Time">{visit.next.endTime}</DetailField>
        </div>
      </VisitColumn>
    </div>
  );
}

function VisitColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="text-sm font-medium text-neutral-900">{title}</h2>
      <dl className="mt-3 space-y-4">{children}</dl>
    </section>
  );
}

/** Read-only "Face-to-face visit" tick box. */
function VisitTypeBox({ isFaceToFace }: { isFaceToFace: boolean }) {
  return (
    <CheckboxGroup
      legend="Visit type"
      hideLegend
      options={[FACE_TO_FACE]}
      selected={isFaceToFace ? [FACE_TO_FACE] : []}
    />
  );
}
