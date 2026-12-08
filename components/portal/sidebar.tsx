"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import {
  ChevronRight,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { Logo } from "@/components/portal/logo";
import { NavIcon } from "@/components/portal/nav-icon";
import { cn } from "@/lib/cn";
import { isNavItemActive } from "@/lib/navigation";
import type { NavItem } from "@/types/navigation";

interface SidebarProps {
  items: NavItem[];
  /** Where the logo goes: the portal's first page. */
  homeHref: string;
  /** Icon-only mode. Applies from the `lg` breakpoint up. */
  collapsed: boolean;
  onToggleCollapsed: () => void;
  /** Called after a link is followed, so the mobile drawer can close. */
  onNavigate?: () => void;
  className?: string;
}

export function Sidebar({
  items,
  homeHref,
  collapsed,
  onToggleCollapsed,
  onNavigate,
  className,
}: SidebarProps) {
  const labelClass = cn("truncate", collapsed && "lg:sr-only");
  const navListProps = { items, collapsed, labelClass, onNavigate };

  return (
    <aside
      className={cn(
        "flex w-52 shrink-0 flex-col border-r border-neutral-200 bg-white transition-[width] duration-200",
        collapsed && "lg:w-[72px]",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-16 items-center justify-between gap-2 px-4",
          collapsed && "lg:h-auto lg:flex-col lg:gap-2 lg:px-0 lg:pt-3.5",
        )}
      >
        <Link href={homeHref} onClick={onNavigate}>
          <span className={cn("block", collapsed && "lg:hidden")}>
            <Logo />
          </span>
          <span className={cn("hidden", collapsed && "lg:block")}>
            <Logo compact />
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="hidden rounded-md p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 lg:inline-flex"
        >
          {collapsed ? (
            <PanelLeftOpen className="size-5" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-4">
        {/*
          The active item depends on the URL. On pages whose URL is only known
          at request time, Next.js needs that part inside Suspense, and shows
          the list without a highlight until the URL is available.
        */}
        <Suspense fallback={<SidebarNavList {...navListProps} pathname="" />}>
          <CurrentSidebarNavList {...navListProps} />
        </Suspense>
      </nav>

      <div className="p-3">
        <button
          type="button"
          title={collapsed ? "Ask Anything?" : undefined}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-100 px-3 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-200"
        >
          <MessagesSquare className="size-4 shrink-0" aria-hidden="true" />
          <span className={labelClass}>Ask Anything?</span>
        </button>
      </div>
    </aside>
  );
}

interface SidebarNavListProps {
  items: NavItem[];
  collapsed: boolean;
  labelClass: string;
  onNavigate?: () => void;
  /** Current URL path, used to highlight the active item. */
  pathname: string;
}

function SidebarNavList({
  items,
  pathname,
  ...itemProps
}: SidebarNavListProps) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <SidebarItem
          key={item.href}
          item={item}
          active={isNavItemActive(item, pathname)}
          {...itemProps}
        />
      ))}
    </ul>
  );
}

/** SidebarNavList for the page the user is on. */
function CurrentSidebarNavList(props: Omit<SidebarNavListProps, "pathname">) {
  const pathname = usePathname();
  return <SidebarNavList {...props} pathname={pathname} />;
}

interface SidebarItemProps {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  labelClass: string;
  onNavigate?: () => void;
}

function SidebarItem({
  item,
  active,
  collapsed,
  labelClass,
  onNavigate,
}: SidebarItemProps) {
  const [open, setOpen] = useState(active);
  const children = item.children ?? [];
  const hasSubmenu = item.children !== undefined;

  const rowClass = cn(
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
    collapsed && "lg:justify-center lg:px-0",
    active
      ? "bg-neutral-900 text-white"
      : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900",
  );

  const content = (
    <>
      <NavIcon name={item.icon} className="size-[18px] shrink-0" />
      <span className={cn(labelClass, "flex-1 text-left")}>{item.label}</span>
      {hasSubmenu && (
        <ChevronRight
          aria-hidden="true"
          className={cn(
            "size-4 shrink-0 transition-transform",
            open && children.length > 0 && "rotate-90",
            collapsed && "lg:hidden",
          )}
        />
      )}
    </>
  );

  // Items without sub-links (yet) behave as plain links.
  if (children.length === 0) {
    return (
      <li>
        <Link
          href={item.href}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          title={collapsed ? item.label : undefined}
          className={rowClass}
        >
          {content}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        title={collapsed ? item.label : undefined}
        className={rowClass}
      >
        {content}
      </button>

      {open && (
        <ul className={cn("mt-1 space-y-1 pl-9", collapsed && "lg:hidden")}>
          {children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="block rounded-md px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
