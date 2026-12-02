"use client";

import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/ui/avatar";

interface AvatarPickerProps {
  name: string;
  /** The current profile picture, if there is one. */
  currentUrl?: string;
}

/**
 * Profile picture with an upload button.
 * A newly chosen picture is previewed straight away and sent with the form as "avatar".
 */
export function AvatarPicker({ name, currentUrl }: AvatarPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Release the preview's memory when it is replaced or the page is left.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) setPreviewUrl(URL.createObjectURL(file));
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {previewUrl ? (
        // A local preview cannot go through next/image, which needs a real address.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={previewUrl}
          alt=""
          className="size-12 rounded-full object-cover"
        />
      ) : (
        <Avatar name={name} src={currentUrl} size={48} />
      )}
      <p className="text-sm font-semibold text-neutral-900">{name}</p>

      <input
        ref={inputRef}
        type="file"
        name="avatar"
        accept="image/jpeg,image/png"
        aria-label="Profile picture"
        onChange={handleChange}
        className="sr-only"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex h-7 items-center rounded-md bg-neutral-900 px-2.5 text-xs font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        Upload new profile picture
      </button>
    </div>
  );
}
