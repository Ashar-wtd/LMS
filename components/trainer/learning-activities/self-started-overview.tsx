import { Plus } from "lucide-react";
import {
  ActivityBasics,
  type ActivityBasicsValue,
} from "@/components/trainer/learning-activities/activity-basics";
import { CriteriaSummary } from "@/components/trainer/templates/criteria-summary";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import type { CriteriaGroup } from "@/lib/criteria-tree";

interface SelfStartedOverviewProps {
  basics: ActivityBasicsValue;
  onBasicsChange: (basics: ActivityBasicsValue) => void;
  methodOptions: string[];
  /** The criteria chosen so far, grouped by outcome. One card is shown for each. */
  criteriaGroups: CriteriaGroup[];
  /** Page that explains the criteria, which each one links to. */
  criteriaHref: string;
  /** Opens the "Set Criteria" pop-up. */
  onSetCriteria: () => void;
}

/**
 * Top panel of a learning activity the learner started themselves: its
 * method, date and title, and the criteria they have mapped it to.
 */
export function SelfStartedOverview({
  basics,
  onBasicsChange,
  methodOptions,
  criteriaGroups,
  criteriaHref,
  onSetCriteria,
}: SelfStartedOverviewProps) {
  return (
    <Panel
      title="Start New Learning Activity"
      action={
        <button
          type="button"
          onClick={onSetCriteria}
          aria-haspopup="dialog"
          className={smallButtonClass}
        >
          Set Criteria
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
      }
    >
      <div className="space-y-3">
        <ActivityBasics
          value={basics}
          onChange={onBasicsChange}
          methodOptions={methodOptions}
        />

        {criteriaGroups.length > 0 && (
          <ul className="grid gap-3 lg:grid-cols-2">
            {criteriaGroups.map((group) => (
              <li
                key={group.id}
                className="rounded-lg border border-neutral-200 p-3"
              >
                <CriteriaSummary
                  // The tree's labels already start with the criterion's number.
                  criteria={group.criteria.map(({ id, label }) => ({
                    id,
                    code: "",
                    text: label,
                  }))}
                  tags={group.tags}
                  href={criteriaHref}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
