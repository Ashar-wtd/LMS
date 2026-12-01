"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, CheckCheck } from "lucide-react";
import { MessageComposer } from "@/components/trainer/messages/message-composer";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/cn";
import { formatDayLabel, formatTime, groupMessagesByDay } from "@/lib/messages";
import type { ChatMessage, Conversation } from "@/types/messages";

interface ChatPanelProps {
  conversation: Conversation;
  onSend: (text: string) => void;
  /** Returns to the conversation list on small screens. */
  onBack: () => void;
}

export function ChatPanel({ conversation, onSend, onBack }: ChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const messageCount = conversation.messages.length;

  // Keep the newest message in view when the chat opens or a message is added.
  useEffect(() => {
    const element = scrollRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [conversation.id, messageCount]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to conversations"
          className="rounded-md p-1.5 text-neutral-700 hover:bg-neutral-100 md:hidden"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <Avatar name={conversation.name} src={conversation.avatarUrl} />
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-neutral-900">
            {conversation.name}
          </h2>
          <p className="text-xs text-neutral-600">
            {conversation.lastSeenLabel}
          </p>
        </div>
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-label={`Messages with ${conversation.name}`}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-neutral-50 px-4 py-4"
      >
        {/* The spacer pushes a short conversation to the bottom of the pane. */}
        <div className="flex-1" />
        {groupMessagesByDay(conversation.messages).map((group) => (
          <section key={group.date} className="space-y-3 pb-3">
            <p className="py-1 text-center text-xs text-neutral-500">
              {formatDayLabel(group.date)}
            </p>
            {group.messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </section>
        ))}
      </div>

      <div className="p-4">
        <MessageComposer onSend={onSend} />
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isOutgoing = message.direction === "out";

  return (
    <div className={cn("flex", isOutgoing ? "justify-end" : "justify-start")}>
      <p
        className={cn(
          "flex max-w-[80%] flex-wrap items-end gap-x-2 rounded-2xl px-3 py-2 text-xs",
          isOutgoing
            ? "bg-indigo-600 text-white"
            : "border border-neutral-200 bg-white text-neutral-900",
        )}
      >
        <span className="sr-only">{isOutgoing ? "You: " : "Them: "}</span>
        <span className="break-words">{message.text}</span>
        <span
          className={cn(
            "ml-auto flex items-center gap-1 text-[10px]",
            isOutgoing ? "text-indigo-200" : "text-neutral-500",
          )}
        >
          {formatTime(message.sentAt)}
          {message.isRead && (
            <>
              <CheckCheck className="size-3" aria-hidden="true" />
              <span className="sr-only">Read</span>
            </>
          )}
        </span>
      </p>
    </div>
  );
}
