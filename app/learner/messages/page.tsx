import type { Metadata } from "next";
import { MessageCenter } from "@/components/trainer/messages/message-center";
import { getConversations } from "@/lib/mock/messages";

export const metadata: Metadata = {
  title: "Messages",
};

export default async function LearnerMessagesPage() {
  // TODO: load the signed-in learner's own conversations.
  const conversations = await getConversations();

  return (
    <>
      <h1 className="sr-only">Messages</h1>
      <MessageCenter initialConversations={conversations} />
    </>
  );
}
