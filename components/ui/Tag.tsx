import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type TagTone = "meta" | "plain";
export type TagSize = "md" | "sm" | "xs";

export type TagProps = {
  children: ReactNode;
  /**
   * `meta` is the original: mono, uppercase, wide tracking — for short tech
   * names. `plain` keeps the pill shape but leaves the words in sentence case,
   * so longer labels (course names) stay readable.
   */
  tone?: TagTone;
  size?: TagSize;
  className?: string;
};

const tones: Record<TagTone, string> = {
  meta: "whitespace-nowrap border border-line bg-bg font-mono leading-none text-ink-muted",
  plain: "bg-accent-soft font-sans font-medium leading-snug text-ink",
};

const sizes: Record<TagSize, string> = {
  md: "px-2.5 py-1.5 text-xs",
  sm: "px-2.5 py-1 text-sm",
  xs: "px-2 py-1 text-2xs",
};

export function Tag({ children, tone = "meta", size = "md", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Convenience wrapper for the common "row of tech tags" case. */
export function TagList({
  items,
  tone = "meta",
  size = "md",
  className,
}: {
  items: string[];
  tone?: TagTone;
  size?: TagSize;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag tone={tone} size={size}>
            {item}
          </Tag>
        </li>
      ))}
    </ul>
  );
}

export default Tag;
