"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useId, useState } from "react";

import OverlayDialog from "@/components/ui/OverlayDialog";
import Section from "@/components/ui/Section";
import { Tag, TagList } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { featuredProjects, otherProjects, projects, type Project } from "@/lib/data";

/** How many tech tags a card shows before collapsing the rest into "+N". */
const CARD_TAG_LIMIT = 4;

/** Card tags drop parenthetical detail; the dialog shows the full tag. */
function shortTag(tag: string) {
  return tag.replace(/\s*\(.*\)$/, "");
}

/** "GitHub" and/or "Demo", so cards with several demo videos stay on one line. */
function linkKinds(project: Project) {
  const kinds = new Set<string>();
  for (const link of project.links ?? []) {
    kinds.add(/github/i.test(link.label) ? "GitHub" : "Demo");
  }
  return Array.from(kinds);
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links || project.links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {project.links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-medium text-ink shadow-soft transition-colors hover:border-accent/50 hover:text-accent"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function ProjectDetail({ project, headingId }: { project: Project; headingId: string }) {
  return (
    <>
      <p className="label">{project.year}</p>
      <h3 id={headingId} className="mt-2 text-xl sm:text-2xl">
        {project.name}
      </h3>

      {project.links && project.links.length > 0 ? (
        <div className="mt-5">
          <ProjectLinks project={project} />
        </div>
      ) : null}

      <div className="mt-6 space-y-3 text-base text-ink-muted">
        {project.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {project.results && project.results.length > 0 ? (
        <div className="mt-7 rounded-card bg-bg p-5">
          <p className="label">Results</p>
          <ul className="mt-3 space-y-2.5 text-base text-ink-muted">
            {project.results.map((result) => (
              <li key={result} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <TagList items={project.tech} className="mt-7" />
    </>
  );
}

function ProjectCard({
  project,
  expanded,
  onOpen,
}: {
  project: Project;
  expanded: boolean;
  onOpen: () => void;
}) {
  const shown = project.tech.slice(0, CARD_TAG_LIMIT).map(shortTag);
  const kinds = linkKinds(project);
  const hidden = project.tech.length - shown.length;
  const compact = project.tier === "other";

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-expanded={expanded}
      aria-haspopup="dialog"
      className={cn(
        "card-lift group flex h-full w-full flex-col rounded-card border border-line bg-surface text-left shadow-soft",
        "transition-[transform,border-color,box-shadow] hover:border-accent/40 hover:shadow-lift motion-safe:hover:-translate-y-[2px]",
        "p-5",
      )}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="label">{project.year}</span>
        {kinds.length > 0 ? (
          <span className="whitespace-nowrap text-xs font-medium text-ink-subtle">
            {kinds.join(" · ")}
          </span>
        ) : null}
      </span>

      <span
        className={cn(
          "mt-3 block font-display font-semibold text-ink",
          compact ? "text-base leading-snug" : "text-lg leading-snug",
        )}
      >
        {project.name}
      </span>

      <span className="mt-auto block pt-5">
        <span className="flex flex-wrap gap-1">
          {shown.map((item) => (
            <Tag key={item} size="xs">
              {item}
            </Tag>
          ))}
          {hidden > 0 ? <Tag size="xs">+{hidden}</Tag> : null}
        </span>
        <span className="mt-5 flex items-center gap-1.5 text-sm font-medium text-accent">
          View details
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={1.75}
          />
        </span>
      </span>
    </button>
  );
}

function ProjectGrid({
  items,
  openName,
  onOpen,
  className,
}: {
  items: Project[];
  openName: string | null;
  onOpen: (name: string) => void;
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((project) => (
        <li key={project.name}>
          <ProjectCard
            project={project}
            expanded={openName === project.name}
            onOpen={() => onOpen(project.name)}
          />
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  const [openName, setOpenName] = useState<string | null>(null);
  const close = useCallback(() => setOpenName(null), []);
  const headingId = useId();
  const openProject = projects.find((project) => project.name === openName) ?? null;

  // Arrows only move within the group the card came from, in grid order
  // (top left first, bottom right last).
  const group = openProject?.tier === "other" ? otherProjects : featuredProjects;
  const index = openProject ? group.indexOf(openProject) : -1;
  const prev = index > 0 ? group[index - 1] : undefined;
  const next = index >= 0 && index < group.length - 1 ? group[index + 1] : undefined;

  return (
    <Section id="projects" heading="Projects">
      <ProjectGrid items={featuredProjects} openName={openName} onOpen={setOpenName} />

      <h3 className="mt-16 text-lg">Other projects</h3>
      <ProjectGrid
        items={otherProjects}
        openName={openName}
        onOpen={setOpenName}
        className="mt-5"
      />

      {openProject ? (
        <OverlayDialog
          titleId={headingId}
          closeLabel="Close project details"
          onClose={close}
          breakpoint="all"
          size="lg"
          nav={{
            itemKey: openProject.name,
            position: `${index + 1} of ${group.length}`,
            onPrev: prev ? () => setOpenName(prev.name) : undefined,
            onNext: next ? () => setOpenName(next.name) : undefined,
            prevLabel: prev ? `Previous project: ${prev.name}` : undefined,
            nextLabel: next ? `Next project: ${next.name}` : undefined,
          }}
        >
          <ProjectDetail project={openProject} headingId={headingId} />
        </OverlayDialog>
      ) : null}
    </Section>
  );
}

export default ProjectsSection;
