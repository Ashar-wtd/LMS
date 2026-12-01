import { cn } from "@/lib/cn";

interface BreadcrumbsProps {
  items: string[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-2 text-sm">
        {items.map((label, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              key={label}
              // On small screens only the current page is shown.
              className={cn(
                "items-center gap-2",
                isCurrent ? "flex" : "hidden sm:flex",
              )}
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden text-neutral-300 sm:inline"
                >
                  /
                </span>
              )}
              <span
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "truncate",
                  isCurrent
                    ? "font-medium text-neutral-900"
                    : "text-neutral-400",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
