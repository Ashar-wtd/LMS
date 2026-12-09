"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, UserRound } from "lucide-react";
import { SetStatusDialog } from "@/components/portal/set-status-dialog";
import { useDismiss } from "@/hooks/use-dismiss";
import { cn } from "@/lib/cn";
import type { PortalUser, UserMenuItem } from "@/types/navigation";

const itemClass =
  "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm text-neutral-800 hover:bg-neutral-100";

interface UserMenuProps {
  user: PortalUser;
  items: UserMenuItem[];
}

export function UserMenu({ user, items }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(containerRef, open, close);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-neutral-100"
      >
        <span className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-neutral-900 text-white">
          {user.avatarUrl ? (
            <Image src={user.avatarUrl} alt="" width={32} height={32} />
          ) : (
            <UserRound className="size-4" aria-hidden="true" />
          )}
        </span>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-sm font-semibold text-neutral-900">
            {user.name}
          </span>
          <span className="block text-xs text-neutral-500">{user.role}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 text-neutral-600 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label="Account"
          className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-neutral-200 bg-white p-1 shadow-lg"
        >
          {items.map((item) => {
            const arrow = (
              <ChevronRight
                className="size-4 text-neutral-400"
                aria-hidden="true"
              />
            );

            return (
              <li key={item.label} role="none">
                {"href" in item ? (
                  <Link
                    href={item.href}
                    role="menuitem"
                    onClick={close}
                    className={itemClass}
                  >
                    {item.label}
                    {arrow}
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    aria-haspopup="dialog"
                    onClick={() => {
                      close();
                      setIsStatusOpen(true);
                    }}
                    className={itemClass}
                  >
                    {item.label}
                    {arrow}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Only rendered while open, so it starts from the saved status each time. */}
      {isStatusOpen && (
        <SetStatusDialog onClose={() => setIsStatusOpen(false)} />
      )}
    </div>
  );
}
