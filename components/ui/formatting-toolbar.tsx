import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  ChevronDown,
  Image as ImageIcon,
  Italic,
  Link,
  List,
  ListOrdered,
  Strikethrough,
  Type,
  Underline,
} from "lucide-react";

const ICONS = [
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ListOrdered,
  List,
  ImageIcon,
  Link,
];

/**
 * The formatting bar the design draws at the foot of a text box: text size,
 * colour, bold, alignment, lists, picture and link. It is a picture of the
 * bar only, greyed out, for text that can no longer be changed.
 * TODO: make the buttons work once a rich text editor library is added.
 */
export function FormattingToolbar() {
  return (
    // Hidden from screen readers: none of it can be used.
    <div
      aria-hidden="true"
      className="flex flex-wrap items-center gap-x-3 gap-y-2 text-neutral-400"
    >
      <span className="flex items-center gap-1 text-xs">
        14
        <ChevronDown className="size-3" />
      </span>
      <Type className="size-3.5" />
      <span className="size-3.5 rounded-full bg-neutral-400" />
      {ICONS.map((Icon, index) => (
        <Icon key={index} className="size-3.5" />
      ))}
    </div>
  );
}
