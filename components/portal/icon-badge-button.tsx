import type { ReactNode } from "react";

interface IconBadgeButtonProps {
  label: string;
  /** Unread count. The badge is hidden when this is 0 or not set. */
  count?: number;
  children: ReactNode;
}

export function IconBadgeButton({
  label,
  count = 0,
  children,
}: IconBadgeButtonProps) {
  const hasBadge = count > 0;

  return (
    <button
      type="button"
      aria-label={hasBadge ? `${label}, ${count} unread` : label}
      className="relative rounded-md p-2 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
    >
      {children}
      {hasBadge && (
        <span
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-4 text-white"
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}
