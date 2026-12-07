const base =
  "inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:pointer-events-none disabled:opacity-50";

/** Classes for the main black button, and the outlined one beside it. */
export const primaryButtonClass = `${base} bg-neutral-900 text-white hover:bg-neutral-700`;
export const secondaryButtonClass = `${base} border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-100`;

/** Classes for the small black buttons used in title bars and toolbars. */
export const smallButtonClass =
  "inline-flex h-7 items-center gap-1.5 rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:pointer-events-none disabled:opacity-40";

/** Classes for the small outlined button that sits beside a small black one. */
export const smallSecondaryButtonClass =
  "inline-flex h-7 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

/** Classes for a small red button that removes something. */
export const smallDangerButtonClass =
  "inline-flex h-7 items-center gap-1.5 rounded-md bg-red-500 px-2.5 text-xs font-medium text-white hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";
