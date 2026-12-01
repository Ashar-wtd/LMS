import { Search } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/cn";
import { formatTime, getLastMessage } from "@/lib/messages";
import type { Conversation, ConversationTab } from "@/types/messages";

const TABS: { id: ConversationTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "unresolved", label: "Unresolved" },
];

interface ConversationListProps {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  tab: ConversationTab;
  onTabChange: (tab: ConversationTab) => void;
  search: string;
  onSearchChange: (search: string) => void;
}

export function ConversationList({
  conversations,
  selectedId,
  onSelect,
  tab,
  onTabChange,
  search,
  onSearchChange,
}: ConversationListProps) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="p-4 pb-3">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500"
          />
          <input
            type="search"
            aria-label="Search conversations"
            placeholder="Search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-9 pr-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-neutral-900"
          />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter conversations"
        className="flex gap-5 border-b border-neutral-200 px-4"
      >
        {TABS.map(({ id, label }) => {
          const isActive = id === tab;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(id)}
              className={cn(
                "-mb-px border-b-2 px-1 pb-2 text-xs",
                isActive
                  ? "border-indigo-600 font-semibold text-neutral-900"
                  : "border-transparent text-neutral-500 hover:text-neutral-900",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <ul className="min-h-0 flex-1 overflow-y-auto">
        {conversations.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-neutral-500">
            No conversations found.
          </li>
        )}
        {conversations.map((conversation) => (
          <li key={conversation.id} className="border-b border-neutral-200">
            <ConversationRow
              conversation={conversation}
              isSelected={conversation.id === selectedId}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ConversationRowProps {
  conversation: Conversation;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

function ConversationRow({
  conversation,
  isSelected,
  onSelect,
}: ConversationRowProps) {
  const lastMessage = getLastMessage(conversation);

  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      aria-current={isSelected ? "true" : undefined}
      className={cn(
        "flex w-full items-center gap-3 border-l-2 px-4 py-3 text-left",
        isSelected
          ? "border-indigo-600 bg-indigo-50"
          : "border-transparent hover:bg-neutral-50",
      )}
    >
      <Avatar
        name={conversation.name}
        src={conversation.avatarUrl}
        presence={conversation.presence}
      />

      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm font-semibold text-neutral-900">
            {conversation.name}
          </span>
          {lastMessage && (
            <span className="shrink-0 text-xs text-neutral-500">
              {formatTime(lastMessage.sentAt)}
            </span>
          )}
        </span>
        <span className="mt-0.5 flex items-center justify-between gap-2">
          <span className="truncate text-xs text-neutral-600">
            {lastMessage?.text}
          </span>
          {conversation.unreadCount > 0 && (
            <span className="flex min-w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-semibold leading-5 text-white">
              {conversation.unreadCount}
              <span className="sr-only"> unread</span>
            </span>
          )}
        </span>
      </span>
    </button>
  );
}
