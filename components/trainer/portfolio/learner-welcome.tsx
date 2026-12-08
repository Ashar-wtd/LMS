import Link from "next/link";
import { CircleHelp } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import type { LearnerPortfolio } from "@/types/learner-portfolio";

const linkClass =
  "font-semibold underline underline-offset-2 hover:no-underline";

interface LearnerWelcomeProps {
  learnerName: string;
  safeguarding: LearnerPortfolio["safeguarding"];
  /** The portal's help page, opened by the question mark. */
  helpHref: string;
}

/** Top of the learner's own dashboard: a greeting and how to reach the safeguarding team. */
export function LearnerWelcome({
  learnerName,
  safeguarding,
  helpHref,
}: LearnerWelcomeProps) {
  const firstName = learnerName.split(" ")[0];

  return (
    <header>
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-neutral-900">
          Welcome {firstName}
        </h1>
        <Link
          href={helpHref}
          aria-label="Help Centre"
          className="rounded-full text-neutral-900 hover:text-neutral-600"
        >
          <CircleHelp className="size-5" aria-hidden="true" />
        </Link>
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-900">
        If you are concerned or worried you can talk to one of our safeguarding
        team:
        <a href={`mailto:${safeguarding.email}`} className={linkClass}>
          Email: {safeguarding.email}
        </a>
        <a href={`tel:${safeguarding.phone}`} className={linkClass}>
          Phone: {safeguarding.phone}
        </a>
      </p>
    </header>
  );
}

interface PrimaryTrainerCardProps {
  trainer: LearnerPortfolio["primaryTrainer"];
}

/** The learner's trainer, shown beside the tabs of their dashboard. */
export function PrimaryTrainerCard({ trainer }: PrimaryTrainerCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-neutral-200 px-3 py-2">
      <Avatar name={trainer.name} src={trainer.avatarUrl} size={36} />
      <p className="text-xs text-neutral-500">
        <span className="block font-semibold text-neutral-900">
          {trainer.name}
        </span>
        Primary Trainer
        <span
          className={
            trainer.isOnline ? "block text-green-700" : "block text-neutral-500"
          }
        >
          {trainer.isOnline ? "Online" : "Offline"}
        </span>
      </p>
    </div>
  );
}
