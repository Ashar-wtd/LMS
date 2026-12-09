import { MessageCircle, UserRound } from "lucide-react";
import { TopbarMenu } from "@/components/portal/topbar-menu";
import { formatDateTime } from "@/lib/format";
import type { MessageMenuData } from "@/types/messages";

interface MessageMenuProps {
  data: MessageMenuData;
  /** The Messages page, which every row opens. */
  messagesHref: string;
}

/**
 * Top bar button that opens a short list of the latest messages.
 * TODO: each row opens the Messages page. Open the row's own conversation
 * once the page can be linked to one.
 */
export function MessageMenu({ data, messagesHref }: MessageMenuProps) {
  return (
    <TopbarMenu
      label="Messages"
      count={data.unreadCount}
      icon={<MessageCircle className="size-5" aria-hidden="true" />}
      emptyText="No recent messages."
      allLabel="Show All Messages"
      allHref={messagesHref}
      items={data.recent.map((message) => ({
        key: message.id,
        href: messagesHref,
        content: (
          <span className="flex min-w-0 items-start gap-2.5">
            <span
              aria-hidden="true"
              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-900"
            >
              <UserRound className="size-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-neutral-700">
                {message.senderName}
              </span>
              <span className="mt-0.5 block text-xs font-semibold text-neutral-900">
                {message.text}
              </span>
              <span className="mt-0.5 block text-xs text-neutral-700">
                {formatDateTime(message.sentAt)}
              </span>
            </span>
          </span>
        ),
      }))}
    />
  );
}
