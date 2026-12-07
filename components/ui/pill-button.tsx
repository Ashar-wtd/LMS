import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type PillTone = "dark" | "light";

/** Classes shared by the pill button and the pill link. */
function getPillClass(tone: PillTone, className?: string): string {
  return cn(
    "inline-block whitespace-nowrap rounded-full px-3 py-0.5 text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:pointer-events-none disabled:opacity-40",
    tone === "dark"
      ? "bg-neutral-900 text-white hover:bg-neutral-700"
      : "bg-white text-neutral-900 hover:bg-neutral-200",
    className,
  );
}

interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** "light" is for use on a dark background. */
  tone?: PillTone;
}

/** Small rounded button used for row actions such as Edit and Delete. */
export function PillButton({
  tone = "dark",
  type = "button",
  className,
  ...props
}: PillButtonProps) {
  return (
    <button type={type} className={getPillClass(tone, className)} {...props} />
  );
}

interface PillLinkProps {
  href: string;
  children: ReactNode;
  /** Read by screen readers when the visible text alone is not enough. */
  "aria-label"?: string;
}

/** The same pill as PillButton, for row actions that open a page. */
export function PillLink({ href, children, ...props }: PillLinkProps) {
  return (
    <Link href={href} className={getPillClass("dark")} {...props}>
      {children}
    </Link>
  );
}
