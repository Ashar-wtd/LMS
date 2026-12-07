"use client";

import { useId, useState } from "react";
import { smallButtonClass } from "@/components/ui/button-styles";
import { Panel } from "@/components/ui/panel";
import type { PortfolioDownloadInfo } from "@/types/witnesses";

interface DownloadPortfolioProps {
  info: PortfolioDownloadInfo;
}

/**
 * "Download Portfolio": the instructions, and a button that requests the
 * download or cancels a request that is waiting.
 * TODO: nothing is sent to a server yet. `handleToggle` is where the request
 * should be made or cancelled through the API.
 */
export function DownloadPortfolio({ info }: DownloadPortfolioProps) {
  const attachmentsId = useId();
  const [includeAttachments, setIncludeAttachments] = useState(false);
  const [isRequested, setIsRequested] = useState(info.hasPendingRequest);
  const [message, setMessage] = useState("");

  function handleToggle() {
    setIsRequested(!isRequested);
    setMessage(
      isRequested
        ? "The request is shown as cancelled. Nothing was sent, because downloads are not connected to a server yet."
        : "The request is shown as made. Nothing was sent and no email will arrive, because downloads are not connected to a server yet.",
    );
  }

  return (
    <Panel
      title="Instructions"
      action={
        <p className="text-sm text-neutral-900">
          This feature allows you to download a read-only copy of your current
          portfolio.
        </p>
      }
    >
      <ol className="list-decimal space-y-3 pl-5 text-sm text-neutral-900">
        <li>
          Decide whether you want to include file attachments with the download.
          <label
            htmlFor={attachmentsId}
            className="mt-2 flex items-start gap-2 font-semibold"
          >
            <input
              id={attachmentsId}
              type="checkbox"
              checked={includeAttachments}
              onChange={(event) => setIncludeAttachments(event.target.checked)}
              // The choice belongs to a request, so it is fixed once one is made.
              disabled={isRequested}
              className="mt-0.5 size-4 shrink-0 accent-neutral-900"
            />
            Include file attachments. Selecting this option may result in a
            longer processing and download time
          </label>
        </li>
        <li>
          Click the &apos;Request New Download&apos; button below to request a
          download. The request will be put in a queue and an email will be sent
          to you when the portfolio is ready for download. This could take up to
          12 business hours to process during peak usage times.
          <div className="-ml-5 mt-3 rounded-lg border border-neutral-300 px-4 py-4 text-center">
            <button
              type="button"
              onClick={handleToggle}
              className={smallButtonClass}
            >
              {isRequested ? "Cancel Download request" : "Request New Download"}
            </button>
            <p role="status" className="mt-2 text-xs text-red-600 empty:hidden">
              {message}
            </p>
          </div>
        </li>
        <li>
          When your portfolio is ready to download, the &apos;Download ZIP
          File&apos; button will appear above. Click the button to download the
          ZIP file within 7 days. After this time, it will be deleted and a new
          request will have to be made.
        </li>
        <li>
          Once downloaded, locate the ZIP file and extract it before viewing the
          contents. Do not attempt to open any of the files directly from the
          ZIP file. Please consult your operating system (e.g. Windows)
          documentation or third-party software instructions for extracting ZIP
          files.
        </li>
      </ol>
      <p className="mt-3 text-sm font-semibold text-neutral-900">
        NB. The current unzipped size of this portfolio is approximately{" "}
        {info.sizeMegabytes} megabytes. There is a limit of{" "}
        {info.dailyRequestLimit} download requests per day.
      </p>
    </Panel>
  );
}
