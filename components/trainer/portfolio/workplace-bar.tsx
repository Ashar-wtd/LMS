import Link from "next/link";
import type { LearnerPortfolio } from "@/types/learner-portfolio";

type WorkplaceBarProps = Pick<
  LearnerPortfolio,
  "workplace" | "mentorName" | "phoneNumber" | "email"
>;

const linkClass = "underline underline-offset-2 hover:no-underline";

/** Black strip with the learner's workplace and mentor contact details. */
export function WorkplaceBar({
  workplace,
  mentorName,
  phoneNumber,
  email,
}: WorkplaceBarProps) {
  return (
    <dl className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-lg bg-neutral-900 px-5 py-3 text-xs font-semibold text-white">
      <div className="flex gap-1">
        <dt>Workplace :</dt>
        <dd>
          {/* TODO: point this at the real workplace page. */}
          <Link
            href={`/trainer/workplaces/${workplace.id}`}
            className={linkClass}
          >
            {workplace.name}
          </Link>
        </dd>
      </div>
      <div className="flex gap-1">
        <dt>Mentor name :</dt>
        <dd>{mentorName}</dd>
      </div>
      <div className="flex gap-1">
        <dt>Phone number:</dt>
        <dd>
          {phoneNumber ? (
            <a href={`tel:${phoneNumber}`} className={linkClass}>
              {phoneNumber}
            </a>
          ) : (
            "None"
          )}
        </dd>
      </div>
      <div className="flex gap-1">
        <dt>Email:</dt>
        <dd>
          {email ? (
            <a href={`mailto:${email}`} className={linkClass}>
              {email}
            </a>
          ) : (
            "None"
          )}
        </dd>
      </div>
    </dl>
  );
}
