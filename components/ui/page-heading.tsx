import { BackLink } from "@/components/ui/back-link";

interface PageHeadingProps {
  title: string;
  /** Where the back arrow goes, and how it is read out. */
  backHref: string;
  backLabel: string;
}

/** A page's title with the round back arrow before it. */
export function PageHeading({ title, backHref, backLabel }: PageHeadingProps) {
  return (
    <div className="flex items-center gap-3">
      <BackLink href={backHref} label={backLabel} />
      <h1 className="text-xl font-bold text-neutral-900">{title}</h1>
    </div>
  );
}
