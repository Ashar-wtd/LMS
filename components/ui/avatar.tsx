import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Presence } from "@/types/messages";

const PRESENCE_CLASSES: Record<Presence, string> = {
  online: "bg-green-500",
  busy: "bg-red-500",
  offline: "bg-neutral-300",
};

interface AvatarProps {
  name: string;
  /** Photo to show. Without it, the person's initials are shown. */
  src?: string;
  /** Adds a status dot in the corner. */
  presence?: Presence;
  /** Width and height in pixels. */
  size?: number;
}

/** Up to two initials: "Miranda Blue" becomes "MB". */
function getInitials(name: string): string {
  return name
    .split(/[\s_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function Avatar({ name, src, presence, size = 40 }: AvatarProps) {
  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          width={size}
          height={size}
          className="rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-full items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white"
        >
          {getInitials(name)}
        </span>
      )}
      {presence && (
        <span
          className={cn(
            "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-white",
            PRESENCE_CLASSES[presence],
          )}
        >
          <span className="sr-only">{presence}</span>
        </span>
      )}
    </span>
  );
}
