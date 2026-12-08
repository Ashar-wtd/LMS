import { FileText } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import type { PlanComment } from "@/types/visits";

interface CommentListProps {
  comments: PlanComment[];
}

/** Messages under "Feedback & Comments": who sent each one, when, and to whom. Shows nothing when there are none. */
export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) return null;

  return (
    <ul className="space-y-3 text-xs">
      {comments.map((comment) => (
        <li key={comment.id}>
          <p className="text-neutral-900">
            From: {comment.fromName} ({comment.fromRole}) on{" "}
            {formatDateTime(comment.sentAt)} To: {comment.toName} (
            {comment.toRole}) {comment.isRead ? "Read" : "Unread"}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap text-neutral-500">
            {comment.text}
          </p>
          {comment.attachmentNames?.map((name) => (
            <p
              key={name}
              className="mt-1 flex items-center gap-1.5 text-neutral-900"
            >
              <FileText className="size-3.5" aria-hidden="true" />
              {name}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}
