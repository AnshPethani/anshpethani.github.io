import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import { education } from "@/lib/data";

/**
 * One slim row per school inside a single card. Coursework is a plain
 * dot-separated line rather than pills, which keeps each row short.
 */
export function EducationSection() {
  return (
    <Section id="education" heading="Education">
      <ol className="divide-y divide-line rounded-card border border-line bg-surface shadow-soft">
        {education.map((school) => (
          <li key={school.institution} className="px-6 py-5 sm:px-8">
            <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg">
                {school.url ? (
                  <ExternalLink href={school.url} className="no-underline hover:underline">
                    {school.institution}
                  </ExternalLink>
                ) : (
                  school.institution
                )}
              </h3>
              <p className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1">
                <span className="label whitespace-nowrap">{school.period}</span>
                <span className="whitespace-nowrap rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                  {school.grade}
                </span>
              </p>
            </div>

            <p className="mt-1 text-base text-ink-muted">{school.degree}</p>

            <p className="mt-2 text-sm text-ink-subtle">
              <span className="sr-only">Coursework </span>
              {school.coursework.join(" · ")}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default EducationSection;
