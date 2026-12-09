const buttonClass =
  "relative rounded-md p-2 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900";

interface IconBadgeProps {
  /** Unread count. The badge is hidden when this is 0. */
  count: number;
}

/** Red count bubble for the corner of an icon button. Its parent must be `relative`. */
export function IconBadge({ count }: IconBadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      aria-hidden="true"
      className="absolute right-0.5 top-0.5 flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-4 text-white"
    >
      {count > 9 ? "9+" : count}
    </span>
  );
}

/** Accessible name for an icon button with a count, e.g. "Messages, 3 unread". */
export function getBadgeLabel(label: string, count: number): string {
  return count > 0 ? `${label}, ${count} unread` : label;
}

export { buttonClass as iconBadgeButtonClass };
