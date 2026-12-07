import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const TONE_CLASSES = {
  neutral: "bg-neutral-200 text-neutral-700",
  success: "bg-green-100 text-green-700",
  danger: "bg-red-100 text-red-600",
  warning: "bg-amber-100 text-amber-800",
  info: "bg-sky-100 text-sky-700",
  accent: "bg-violet-100 text-violet-700",
} as const;

export type PillTone = keyof typeof TONE_CLASSES;

interface PillProps {
  tone?: PillTone;
  children: ReactNode;
}

/** Small rounded label for a status or value. */
export function Pill({ tone = "neutral", children }: PillProps) {
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium",
        TONE_CLASSES[tone],
      )}
    >
      {children}
    </span>
  );
}
