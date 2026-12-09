"use client";

import { useState } from "react";
import { CommentList } from "@/components/trainer/comments/comment-list";
import {
  smallButtonClass,
  smallSecondaryButtonClass,
} from "@/components/ui/button-styles";
import { LongTextField } from "@/components/ui/long-text-field";
import { getLocalIsoNow } from "@/lib/date";
import type { PlanComment } from "@/types/visits";

interface CommentBoxProps {
  comments: PlanComment[];
  /** Whoever is signed in, who the new comments are from. */
  sender: CommentParty;
  /** Who the new comments are to. */
  recipient: CommentParty;
}

/** Someone a comment is from or to. */
export interface CommentParty {
  name: string;
  /** E.g. "Trainer". */
  role: string;
}

/**
 * The comments so far, and a box to send another one.
 * TODO: nothing is sent to a server yet. `handleSend` is where the comment
 * should go to the API.
 */
export function CommentBox({
  comments: initialComments,
  sender,
  recipient,
}: CommentBoxProps) {
  const [comments, setComments] = useState(initialComments);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");

  function handleSend() {
    const text = draft.trim();
    if (!text) {
      setMessage("Write a comment before sending.");
      return;
    }

    setComments([
      ...comments,
      {
        id: `new-${comments.length + 1}`,
        fromName: sender.name,
        fromRole: sender.role,
        toName: recipient.name,
        toRole: recipient.role,
        sentAt: getLocalIsoNow(),
        isRead: false,
        text,
      },
    ]);
    setDraft("");
    setMessage(
      "The comment is listed here only. Sending is not connected to a server yet.",
    );
  }

  return (
    <div className="space-y-3">
      <CommentList comments={comments} />
      <LongTextField
        label="New comment"
        hideLabel
        name="comment"
        value={draft}
        onChange={setDraft}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={handleSend} className={smallButtonClass}>
          Send
        </button>
        <button
          type="button"
          // Clears what was typed. The page's own "Cancel" is the way out.
          onClick={() => {
            setDraft("");
            setMessage("");
          }}
          className={smallSecondaryButtonClass}
        >
          Cancel
        </button>
        <p role="status" className="text-xs text-red-600">
          {message}
        </p>
      </div>
    </div>
  );
}
