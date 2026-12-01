import { cn } from "@/lib/cn";

interface LogoProps {
  /** Shows only the mark, for the collapsed sidebar. */
  compact?: boolean;
  className?: string;
}

/**
 * Placeholder logo.
 * TODO: swap for the real asset, e.g. <Image src="/logo.svg" ... /> from next/image.
 */
export function Logo({ compact = false, className }: LogoProps) {
  return (
    <span
      aria-label="Prime"
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-md border-2 border-neutral-900 font-bold tracking-tight text-neutral-900",
        compact ? "w-9 text-base" : "px-3 text-lg",
        className,
      )}
    >
      {compact ? "P" : "Prime"}
    </span>
  );
}
