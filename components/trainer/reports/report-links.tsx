import type { ReactNode } from "react";
import Link from "next/link";
import { ProgressMeter } from "@/components/ui/progress-meter";

const linkClass = "text-blue-600 hover:underline";

interface ReportLinkProps {
  href: string;
  children: ReactNode;
}

/** Blue text link used inside report tables. */
export function ReportLink({ href, children }: ReportLinkProps) {
  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

interface LearnerLinkProps {
  learnerId: string;
  name: string;
}

/** Learner name linking to the learner's page. */
export function LearnerLink({ learnerId, name }: LearnerLinkProps) {
  // TODO: point this at the real learner page.
  return (
    <ReportLink href={`/trainer/learners/${learnerId}`}>{name}</ReportLink>
  );
}

interface ProgressBreakdownLinkProps {
  learnerId: string;
  learnerName: string;
  progressPercent: number;
  targetPercent: number;
}

/** Progress and target bars that link to the learner's progress breakdown. */
export function ProgressBreakdownLink({
  learnerId,
  learnerName,
  progressPercent,
  targetPercent,
}: ProgressBreakdownLinkProps) {
  return (
    // TODO: point this at the real progress breakdown page.
    <Link
      href={`/trainer/learners/${learnerId}/progress`}
      aria-label={`Progress breakdown for ${learnerName}`}
      className="inline-flex flex-col gap-1.5 rounded-md p-1 hover:bg-neutral-100"
    >
      <ProgressMeter label="Progress" value={progressPercent} />
      <ProgressMeter label="Target" value={targetPercent} />
    </Link>
  );
}
