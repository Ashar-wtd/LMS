"use client";

import Link from "next/link";
import { useCallback, useId, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  getBadgeLabel,
  IconBadge,
  iconBadgeButtonClass,
} from "@/components/portal/icon-badge-button";
import { useDismiss } from "@/hooks/use-dismiss";

/** One row of the list. The whole row is a link. */
export interface TopbarMenuItem {
  key: string;
  href: string;
  content: ReactNode;
}

interface TopbarMenuProps {
  /** Name of the button, e.g. "Tasks". The count is read out with it. */
  label: string;
  /** Number on the button's red badge. The badge is hidden at 0. */
  count: number;
  icon: ReactNode;
  items: TopbarMenuItem[];
  /** Shown instead of the list when there are no items. */
  emptyText: string;
  /** The link under the list, which opens the full page. */
  allLabel: string;
  allHref: string;
}

/**
 * Top bar icon button with a count, which opens a short list and a link to
 * the full page. Escape or a click outside closes it.
 */
export function TopbarMenu({
  label,
  count,
  icon,
  items,
  emptyText,
  allLabel,
  allHref,
}: TopbarMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, open, close);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={getBadgeLabel(label, count)}
        aria-expanded={open}
        aria-controls={panelId}
        className={iconBadgeButtonClass}
      >
        {icon}
        <IconBadge count={count} />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-50 mt-2 w-64 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg"
        >
          {items.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-neutral-500">
              {emptyText}
            </p>
          ) : (
            <ul>
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-between gap-3 rounded-md px-3 py-2.5 hover:bg-neutral-100"
                  >
                    {item.content}
                    <ChevronRight
                      className="size-4 shrink-0 text-neutral-400"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <Link
            href={allHref}
            onClick={close}
            className="flex items-center justify-center gap-1.5 rounded-md px-3 py-2.5 text-xs font-medium text-blue-600 hover:bg-neutral-100"
          >
            {allLabel}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
