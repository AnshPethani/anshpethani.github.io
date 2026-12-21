import type { ReactNode } from "react";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/cn";

export type SectionProps = {
  /** Anchor target, also used to tie the heading to the section landmark. */
  id: string;
  heading: string;
  /**
   * Narrows the text column for text-heavy sections. The container itself stays
   * at content width either way, so every section — and the hero — shares one
   * left edge instead of re-centering per section.
   */
  width?: "prose" | "content";
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  heading,
  width = "content",
  className,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn("pb-8 pt-14", className)}>
      <Container width="content">
        <div className={cn(width === "prose" && "max-w-prose")}>
          <h2 id={headingId} className="flex items-center gap-3 text-2xl">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            {heading}
          </h2>
          <div className="mt-6">{children}</div>
        </div>
      </Container>
    </section>
  );
}

export default Section;
