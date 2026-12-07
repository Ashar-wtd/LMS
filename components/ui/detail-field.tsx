import type { ReactNode } from "react";

interface DetailFieldProps {
  label: string;
  children: ReactNode;
}

/** Bold label with a read-only value underneath. Place several inside a <dl>. */
export function DetailField({ label, children }: DetailFieldProps) {
  return (
    <div>
      <dt className="text-xs font-semibold text-neutral-900">{label}</dt>
      <dd className="mt-1.5 text-xs text-neutral-500">{children}</dd>
    </div>
  );
}
