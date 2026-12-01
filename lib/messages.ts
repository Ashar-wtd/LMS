import type {
  ChatMessage,
  Conversation,
  ConversationTab,
} from "@/types/messages";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Conversations on the chosen tab whose name contains the search text. */
export function filterConversations(
  conversations: Conversation[],
  tab: ConversationTab,
  search: string,
): Conversation[] {
  const query = search.trim().toLowerCase();

  return conversations.filter((conversation) => {
    if (tab === "unread" && conversation.unreadCount === 0) return false;
    if (tab === "unresolved" && conversation.isResolved) return false;
    return conversation.name.toLowerCase().includes(query);
  });
}

/** The most recent message in a conversation, if it has any. */
export function getLastMessage(
  conversation: Conversation,
): ChatMessage | undefined {
  return conversation.messages[conversation.messages.length - 1];
}

/** Time part of an ISO date and time: "2025-04-25T12:25" becomes "12:25". */
export function formatTime(iso: string): string {
  return iso.slice(11, 16);
}

/** Day label for a date divider: "2025-04-25" becomes "25 April". */
export function formatDayLabel(isoDate: string): string {
  const [, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]}`;
}

/** Messages split into days, oldest first, for showing a divider per day. */
export function groupMessagesByDay(
  messages: ChatMessage[],
): { date: string; messages: ChatMessage[] }[] {
  const groups: { date: string; messages: ChatMessage[] }[] = [];

  for (const message of messages) {
    const date = message.sentAt.slice(0, 10);
    const lastGroup = groups[groups.length - 1];

    if (lastGroup?.date === date) {
      lastGroup.messages.push(message);
    } else {
      groups.push({ date, messages: [message] });
    }
  }
  return groups;
}

/** The current local date and time as "YYYY-MM-DDTHH:mm". */
export function getLocalIsoNow(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` +
    `T${pad(now.getHours())}:${pad(now.getMinutes())}`
  );
}
