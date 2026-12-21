import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type CardProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** Adds the hover lift for cards that open something. */
  interactive?: boolean;
  children: ReactNode;
};

export function Card({
  as: Tag = "div",
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-card border border-line bg-surface p-6 shadow-soft",
        // Interactive cards lift on hover. The lift is dropped under
        // prefers-reduced-motion (see globals.css) while the shadow stays.
        interactive &&
          "card-lift transition-[transform,border-color,box-shadow] hover:border-accent/40 hover:shadow-lift motion-safe:hover:-translate-y-[2px]",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Card;
