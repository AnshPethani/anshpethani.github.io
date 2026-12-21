import { ArrowUpRight } from "lucide-react";

import Section from "@/components/ui/Section";
import { publications } from "@/lib/data";

export function PublicationsSection() {
  return (
    <Section id="publications" heading="Publications" width="prose">
            <ol className="space-y-4">
        {publications.map((publication) => (
          <li key={publication.url} className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-7">
            <p className="label">
              {publication.year}
            </p>
            <h3 className="mt-2 text-lg leading-snug">
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-sm transition-colors hover:text-accent"
              >
                {publication.title}
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1.5 inline h-4 w-4 -translate-y-[1px] text-ink-muted transition-colors group-hover:text-accent"
                  strokeWidth={1.75}
                />
              </a>
            </h3>
            <p className="mt-2 text-base text-ink-muted">{publication.authors}</p>
            <p className="mt-1 text-base italic text-ink-muted">{publication.venue}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default PublicationsSection;
