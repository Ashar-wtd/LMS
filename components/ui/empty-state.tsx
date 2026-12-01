import type { ReactNode } from "react";

interface EmptyStateProps {
  /** Picture shown above the title. */
  illustration?: ReactNode;
  title: string;
  description?: string;
  /** Button or link shown under the text. */
  action?: ReactNode;
}

/** Centred message for a page or section that has nothing to show yet. */
export function EmptyState({
  illustration,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-4 py-8 text-center">
      {illustration}
      <p className="mt-5 text-lg font-medium text-neutral-900">{title}</p>
      {description && (
        <p className="mt-2 text-xs text-neutral-700">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
