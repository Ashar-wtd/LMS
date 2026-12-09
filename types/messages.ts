export type Presence = "online" | "busy" | "offline";

export interface ChatMessage {
  id: string;
  /** "in" is from the other person, "out" is from the signed-in user. */
  direction: "in" | "out";
  text: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  sentAt: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  avatarUrl?: string;
  presence: Presence;
  /** Ready-made text such as "Last seen 7h ago". */
  lastSeenLabel: string;
  unreadCount: number;
  isResolved: boolean;
  /** Oldest first. */
  messages: ChatMessage[];
}

/** A message as listed in the top bar's message menu. */
export interface MessageSummary {
  id: string;
  senderName: string;
  text: string;
  /** ISO date and time, "YYYY-MM-DDTHH:mm". */
  sentAt: string;
}

/** What the top bar's message menu shows. */
export interface MessageMenuData {
  /** Number on the badge: messages not read yet. */
  unreadCount: number;
  /** The latest messages, newest first. */
  recent: MessageSummary[];
}

export type ConversationTab = "all" | "unread" | "unresolved";
