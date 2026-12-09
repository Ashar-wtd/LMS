"use client";

import { useState } from "react";
import { CircleArrowLeft, FileText, FolderOpen } from "lucide-react";
import { InlineSelect } from "@/components/ui/inline-select";
import { Panel } from "@/components/ui/panel";
import { SearchField } from "@/components/ui/search-field";
import { cn } from "@/lib/cn";
import type { ResourceFolder } from "@/types/resources";

const VIEW_OPTIONS = [
  { value: "icons", label: "Icons" },
  { value: "list", label: "List" },
];

const SORT_OPTIONS = [
  { value: "asc", label: "Name (ascending)" },
  { value: "desc", label: "Name (descending)" },
];

interface ResourceBrowserProps {
  /** The top folder, with everything under it. */
  root: ResourceFolder;
}

/**
 * "Centre Resources": folders to open and files to download. Opening a
 * folder, "Back", sorting and searching all happen in the browser.
 */
export function ResourceBrowser({ root }: ResourceBrowserProps) {
  // The folders opened so far, from the top one down. The last is showing.
  const [trail, setTrail] = useState([root]);
  const [view, setView] = useState("icons");
  const [sort, setSort] = useState("asc");
  const [query, setQuery] = useState("");

  const folder = trail[trail.length - 1];
  const isAtTop = trail.length === 1;
  const isList = view === "list";

  const wanted = query.trim().toLowerCase();
  const direction = sort === "asc" ? 1 : -1;
  /** The entries whose name matches the search, in the chosen order. */
  const arrange = <T extends { name: string }>(entries: T[]) =>
    entries
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => direction * a.name.localeCompare(b.name));
  const folders = arrange(folder.folders);
  const files = arrange(folder.files);
  const isEmpty = folders.length === 0 && files.length === 0;

  function open(next: ResourceFolder) {
    setTrail([...trail, next]);
    setQuery("");
  }

  function goBack() {
    setTrail(trail.slice(0, -1));
    setQuery("");
  }

  return (
    <Panel title="Centre Resources" headingLevel="h1">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <InlineSelect
              label="View:"
              value={view}
              onChange={setView}
              options={VIEW_OPTIONS}
            />
            <InlineSelect
              label="Sort:"
              value={sort}
              onChange={setSort}
              options={SORT_OPTIONS}
            />
          </div>
          <SearchField label="Search" value={query} onChange={setQuery} />
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <button
            type="button"
            onClick={goBack}
            // There is nowhere to go back to from the top folder.
            disabled={isAtTop}
            className="inline-flex items-center gap-2 rounded text-sm font-semibold text-neutral-900 hover:underline disabled:text-neutral-400 disabled:no-underline"
          >
            <CircleArrowLeft className="size-4" aria-hidden="true" />
            Back
          </button>
          {!isAtTop && (
            // Tells screen readers, and anyone lost, which folder is open.
            <p aria-live="polite" className="text-xs text-neutral-500">
              {trail
                .slice(1)
                .map(({ name }) => name)
                .join(" / ")}
            </p>
          )}
        </div>

        {isEmpty ? (
          <p className="py-4 text-xs text-neutral-500">
            {wanted
              ? "Nothing here matches your search."
              : "This folder is empty."}
          </p>
        ) : (
          <ul className={isList ? "space-y-2" : "flex flex-wrap gap-3"}>
            {folders.map((child) => (
              <li key={child.id}>
                <button
                  type="button"
                  onClick={() => open(child)}
                  aria-label={`Open the folder ${child.name}`}
                  className={cn(
                    "rounded-lg text-xs text-neutral-900 hover:bg-neutral-200",
                    isList
                      ? "flex items-center gap-2 px-1 py-0.5"
                      : "flex w-24 flex-col items-center gap-1 bg-neutral-100 px-2 py-3",
                  )}
                >
                  <FolderOpen
                    aria-hidden="true"
                    className={cn("fill-current", isList ? "size-4" : "size-7")}
                  />
                  <span className="break-words">{child.name}</span>
                </button>
              </li>
            ))}
            {files.map((file) => (
              // In the icon view a file takes a whole line, under the folders.
              <li key={file.url} className={isList ? undefined : "w-full"}>
                <a
                  href={file.url}
                  className="inline-flex items-center gap-2 px-1 py-0.5 text-xs text-neutral-900 underline underline-offset-2"
                >
                  <FileText className="size-4 shrink-0" aria-hidden="true" />
                  {file.name}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
