import Link from "next/link";
import { ChevronRight, File } from "lucide-react";
import type { FormCategory } from "@/config/trainer-forms";

interface FormCategoryLinksProps {
  categories: FormCategory[];
}

/** Row of links to each group of forms and templates. */
export function FormCategoryLinks({ categories }: FormCategoryLinksProps) {
  return (
    <ul className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <li key={category.href} className="w-full sm:w-auto">
          <Link
            href={category.href}
            className="flex items-center gap-3 rounded-lg border border-neutral-200 px-3 py-2.5 text-sm text-neutral-900 hover:border-neutral-300 hover:bg-neutral-50"
          >
            <File className="size-4 shrink-0" aria-hidden="true" />
            <span className="flex-1">{category.label}</span>
            <ChevronRight
              className="size-4 shrink-0 text-neutral-400"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
