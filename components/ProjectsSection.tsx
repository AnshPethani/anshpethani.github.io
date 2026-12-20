"use client";

import { ArrowUpRight } from "lucide-react";
import { useCallback, useId, useState } from "react";

import Card from "@/components/ui/Card";
import OverlayDialog from "@/components/ui/OverlayDialog";
import Section from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { featuredProjects, otherProjects, projects, type Project } from "@/lib/data";
import { useCloseOnDesktop } from "@/lib/useCloseOnDesktop";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links || project.links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {project.links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 rounded-sm font-mono text-sm uppercase tracking-label text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Results({ results, compact }: { results: string[]; compact?: boolean }) {
  return (
    <div>
      <p className="font-mono text-sm uppercase tracking-label text-ink-muted">Results</p>
      <ul className={cn("mt-3 space-y-2.5", compact ? "text-sm" : "text-base")}>
        {results.map((result) => (
          <li key={result} className="flex gap-3 text-ink-muted">
            <span
              aria-hidden="true"
              className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent/60"
            />
            <span>{result}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectDetail({
  project,
  headingId,
  headingLevel = "h3",
}: {
  project: Project;
  headingId?: string;
  headingLevel?: "h3" | "h4";
}) {
  const compact = project.tier === "other";
  const Heading = headingLevel;

  return (
    <>
      <p className="font-mono text-sm uppercase tracking-label text-ink-muted">{project.year}</p>
      <Heading id={headingId} className={cn("mt-3", compact ? "text-lg font-semibold" : "text-xl")}>
        {project.name}
      </Heading>

      {project.links && project.links.length > 0 ? (
        <div className="mt-3">
          <ProjectLinks project={project} />
        </div>
      ) : null}

      <div className={cn("mt-4 space-y-3 text-ink-muted", compact ? "text-sm" : "text-base")}>
        {project.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {project.results && project.results.length > 0 ? (
        <div className="mt-6">
          <Results results={project.results} compact={compact} />
        </div>
      ) : null}

      <TagList items={project.tech} className="mt-6" />
    </>
  );
}

function MobileProjectList({
  items,
  openName,
  onOpen,
}: {
  items: Project[];
  openName: string | null;
  onOpen: (name: string) => void;
}) {
  return (
    <ul className="space-y-3">
      {items.map((project) => (
        <li key={project.name}>
          <button
            type="button"
            onClick={() => onOpen(project.name)}
            aria-expanded={openName === project.name}
            aria-haspopup="dialog"
            className="flex w-full items-start justify-between gap-4 rounded-card border border-line bg-surface px-5 py-4 text-left transition-colors hover:border-accent"
          >
            <span className="min-w-0">
              <span className="block font-display text-lg font-medium text-ink">
                {project.name}
              </span>
              <span className="mt-2 block font-mono text-sm uppercase tracking-label text-ink-muted">
                {project.year}
              </span>
            </span>
            <span aria-hidden="true" className="mt-1 shrink-0 font-mono text-sm text-accent">
              View
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  const [openName, setOpenName] = useState<string | null>(null);
  const close = useCallback(() => setOpenName(null), []);
  useCloseOnDesktop(close);
  const headingId = useId();
  const openProject = projects.find((project) => project.name === openName) ?? null;

  return (
    <Section id="projects" heading="Projects">
      {/* Desktop: full cards. Below lg: name and year only, details in a dialog. */}
      <div className="hidden space-y-5 lg:block">
        {featuredProjects.map((project) => (
          <Card as="article" key={project.name} className="p-6 sm:p-8">
            <div className="max-w-prose">
              <ProjectDetail project={project} />
            </div>
          </Card>
        ))}
      </div>
      <div className="lg:hidden">
        <MobileProjectList items={featuredProjects} openName={openName} onOpen={setOpenName} />
      </div>

      <h3 className="mt-14 font-mono text-sm font-normal uppercase tracking-label-wide text-ink-muted">
        Other Projects
      </h3>
      <div className="mt-5 hidden gap-5 lg:grid lg:grid-cols-2">
        {otherProjects.map((project) => (
          <Card as="article" key={project.name} className="flex flex-col p-5">
            <ProjectDetail project={project} headingLevel="h4" />
          </Card>
        ))}
      </div>
      <div className="mt-5 lg:hidden">
        <MobileProjectList items={otherProjects} openName={openName} onOpen={setOpenName} />
      </div>

      {openProject ? (
        <OverlayDialog titleId={headingId} closeLabel="Close project details" onClose={close}>
          <ProjectDetail project={openProject} headingId={headingId} />
        </OverlayDialog>
      ) : null}
    </Section>
  );
}

export default ProjectsSection;
