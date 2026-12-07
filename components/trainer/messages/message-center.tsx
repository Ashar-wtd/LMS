"use client";

import { useState } from "react";
import { ChatPanel } from "@/components/trainer/messages/chat-panel";
import { ConversationList } from "@/components/trainer/messages/conversation-list";
import { cn } from "@/lib/cn";
import { getLocalIsoNow } from "@/lib/date";
import { filterConversations } from "@/lib/messages";
import type { Conversation, ConversationTab } from "@/types/messages";

interface MessageCenterProps {
  /** Conversations to start with. Changes made here stay in the browser. */
  initialConversations: Conversation[];
}

/** Two-pane messaging screen: conversations on the left, the open chat on the right. */
export function MessageCenter({ initialConversations }: MessageCenterProps) {
  const [conversations, setConversations] = useState(initialConversations);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialConversations[0]?.id ?? null,
  );
  const [tab, setTab] = useState<ConversationTab>("all");
  const [search, setSearch] = useState("");
  // On small screens only one pane fits, so track which one is showing.
  const [isChatOpenOnMobile, setIsChatOpenOnMobile] = useState(false);

  const selected = conversations.find(({ id }) => id === selectedId);

  function updateConversation(
    id: string,
    update: (conversation: Conversation) => Conversation,
  ) {
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === id ? update(conversation) : conversation,
      ),
    );
  }

  /** Opens a conversation and clears its unread count. */
  function handleSelect(id: string) {
    setSelectedId(id);
    setIsChatOpenOnMobile(true);
    updateConversation(id, (conversation) => ({
      ...conversation,
      unreadCount: 0,
    }));
  }

  /** TODO: send the message to the API. For now it is only added on screen. */
  function handleSend(text: string) {
    if (!selectedId) return;

    updateConversation(selectedId, (conversation) => ({
      ...conversation,
      messages: [
        ...conversation.messages,
        {
          id: crypto.randomUUID(),
          direction: "out",
          text,
          sentAt: getLocalIsoNow(),
          isRead: false,
        },
      ],
    }));
  }

  return (
    <div className="flex h-full min-h-[480px] overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <aside
        aria-label="Conversations"
        className={cn(
          "w-full shrink-0 border-neutral-200 md:block md:w-80 md:border-r",
          isChatOpenOnMobile && "hidden",
        )}
      >
        <ConversationList
          conversations={filterConversations(conversations, tab, search)}
          selectedId={selectedId}
          onSelect={handleSelect}
          tab={tab}
          onTabChange={setTab}
          search={search}
          onSearchChange={setSearch}
        />
      </aside>

      <section
        aria-label="Chat"
        className={cn(
          "min-w-0 flex-1 md:block",
          !isChatOpenOnMobile && "hidden",
        )}
      >
        {selected ? (
          <ChatPanel
            conversation={selected}
            onSend={handleSend}
            onBack={() => setIsChatOpenOnMobile(false)}
          />
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-neutral-500">
            Select a conversation to start messaging.
          </p>
        )}
      </section>
    </div>
  );
}
