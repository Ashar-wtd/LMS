import { PillLink } from "@/components/ui/pill-button";

interface TemplateListActionsProps {
  /** Template name, so each link can be told apart by screen readers. */
  name: string;
  viewHref: string;
  assignHref: string;
}

/** "View" and "Assign to learners" links for a row of a template list. */
export function TemplateListActions({
  name,
  viewHref,
  assignHref,
}: TemplateListActionsProps) {
  return (
    <div className="flex justify-center gap-1.5">
      <PillLink href={viewHref} aria-label={`View ${name}`}>
        View
      </PillLink>
      <PillLink href={assignHref} aria-label={`Assign ${name} to learners`}>
        Assign to learners
      </PillLink>
    </div>
  );
}
