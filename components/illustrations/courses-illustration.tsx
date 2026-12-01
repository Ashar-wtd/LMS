import type { SVGProps } from "react";

/**
 * Placeholder line drawing of a book and pencil.
 * TODO: replace with the illustration exported from the design as an SVG.
 */
export function CoursesIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 220 140"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {/* Ground line */}
      <path d="M8 112h44M60 112h6M154 112h10M172 112h40" />

      {/* Open book */}
      <path d="M110 58c-12-9-28-11-44-8v56c16-3 32-1 44 8 12-9 28-11 44-8V50c-16-3-32-1-44 8Z" />
      <path d="M110 58v56" />
      <path d="M76 66c9-1 17 0 24 3M76 78c9-1 17 0 24 3M76 90c9-1 17 0 24 3" />
      <path d="M120 69c7-3 15-4 24-3M120 81c7-3 15-4 24-3" />

      {/* Pencil */}
      <path d="m134 100 32-46 9 6-32 46-11 5 2-11Z" />
      <path d="m161 61 9 6M134 100l9 6" />

      {/* Sparkles */}
      <path d="M110 14v12M104 20h12" />
      <path d="M58 30v8M54 34h8" />
      <path d="M170 28v8M166 32h8" />
      <circle cx="84" cy="24" r="1.5" />
      <circle cx="142" cy="20" r="1.5" />
      <circle cx="188" cy="62" r="1.5" />
      <circle cx="36" cy="70" r="1.5" />
    </svg>
  );
}
