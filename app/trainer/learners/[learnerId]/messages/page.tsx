import type { Metadata } from "next";
import { Suspense } from "react";
import { MessageCenter } from "@/components/trainer/messages/message-center";
import { getLearnerConversations } from "@/lib/mock/messages";

export const metadata: Metadata = {
  title: "Messages",
};

interface PageProps {
  params: Promise<{ learnerId: string }>;
}

export default function LearnerMessagesPage({ params }: PageProps) {
  return (
    <>
      <h1 className="sr-only">Messages</h1>
      {/* The learner comes from the URL, which is only known per request. */}
      <Suspense
        fallback={<p className="text-sm text-neutral-500">Loading messages…</p>}
      >
        <Messages params={params} />
      </Suspense>
    </>
  );
}

async function Messages({ params }: PageProps) {
  const { learnerId } = await params;
  const conversations = await getLearnerConversations(learnerId);

  return <MessageCenter initialConversations={conversations} />;
}
