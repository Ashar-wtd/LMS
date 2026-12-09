import type { Conversation, MessageMenuData } from "@/types/messages";

const PLACEHOLDER_TEXT = "Enter your message description here...";

/** A conversation holding one incoming placeholder message. */
function sampleConversation(
  details: Pick<Conversation, "id" | "name" | "presence"> &
    Partial<Conversation>,
  text = PLACEHOLDER_TEXT,
): Conversation {
  return {
    lastSeenLabel: "Last seen 7h ago",
    unreadCount: 0,
    isResolved: true,
    messages: [
      {
        id: `${details.id}-1`,
        direction: "in",
        text,
        sentAt: "2025-04-25T12:25",
        isRead: true,
      },
    ],
    ...details,
  };
}

/**
 * Sample conversations copied from the design.
 * TODO: replace with a call to the messaging API.
 */
export async function getConversations(): Promise<Conversation[]> {
  return [
    sampleConversation({
      id: "1",
      name: "X_AE_A-13b",
      presence: "online",
      messages: [
        {
          id: "1-1",
          direction: "in",
          text: "You viewed X_AE_A-13b",
          sentAt: "2025-04-25T11:20",
          isRead: true,
        },
        {
          id: "1-2",
          direction: "out",
          text: "Hey, what's up? How are you doing? am looking to make a deal with you.",
          sentAt: "2025-04-25T11:25",
          isRead: true,
        },
      ],
    }),
    sampleConversation(
      { id: "2", name: "Pippins McGray", presence: "offline" },
      "Please call me back when you are free.",
    ),
    sampleConversation({
      id: "3",
      name: "McKinsey Vermillion",
      presence: "online",
      unreadCount: 8,
      isResolved: false,
    }),
    sampleConversation({
      id: "4",
      name: "Benedict Combersmacks",
      presence: "busy",
    }),
    sampleConversation({ id: "5", name: "Saylor Twift", presence: "online" }),
    sampleConversation({ id: "6", name: "Miranda Blue", presence: "offline" }),
  ];
}

/**
 * Conversations shown when Messages is opened from a learner's portfolio.
 * Every learner id returns the same sample as the main Messages page.
 * TODO: replace with a call to the messaging API for that learner.
 */
export async function getLearnerConversations(
  learnerId: string,
): Promise<Conversation[]> {
  return learnerId ? getConversations() : [];
}

/**
 * The latest messages for the top bar, copied from the design.
 * TODO: replace with a call to the messaging API for the signed-in user.
 */
export async function getMessageMenuData(): Promise<MessageMenuData> {
  const sample = {
    senderName: "John Doe",
    text: "Learning activity added to portfolio",
    sentAt: "2025-03-10T19:24",
  };

  return {
    unreadCount: 3,
    recent: ["1", "2", "3"].map((id) => ({ ...sample, id })),
  };
}
