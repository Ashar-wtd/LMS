"use client";

import { useState, type FormEvent } from "react";
import { Mic, Plus, SendHorizontal } from "lucide-react";

interface MessageComposerProps {
  onSend: (text: string) => void;
}

const iconButtonClass =
  "rounded-md p-1.5 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-40";

export function MessageComposer({ onSend }: MessageComposerProps) {
  const [text, setText] = useState("");
  const trimmed = text.trim();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmed) return;

    onSend(trimmed);
    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 focus-within:border-neutral-900"
    >
      {/* TODO: open the attachment picker. */}
      <button
        type="button"
        aria-label="Add attachment"
        className={iconButtonClass}
      >
        <Plus className="size-5" aria-hidden="true" />
      </button>
      <input
        type="text"
        aria-label="Message"
        placeholder="Write your message..."
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="min-w-0 flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-500"
      />
      {/* TODO: start a voice recording. */}
      <button
        type="button"
        aria-label="Record voice message"
        className={iconButtonClass}
      >
        <Mic className="size-5" aria-hidden="true" />
      </button>
      <button
        type="submit"
        aria-label="Send message"
        disabled={!trimmed}
        className={iconButtonClass}
      >
        <SendHorizontal className="size-5" aria-hidden="true" />
      </button>
    </form>
  );
}
