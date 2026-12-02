import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface BackLinkProps {
  href: string;
  /** Read by screen readers, e.g. "Back to dashboard". */
  label: string;
}

/** Round black back arrow shown beside a page title. */
export function BackLink({ href, label }: BackLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white hover:bg-neutral-700"
    >
      <ArrowLeft className="size-3.5" aria-hidden="true" />
    </Link>
  );
}
