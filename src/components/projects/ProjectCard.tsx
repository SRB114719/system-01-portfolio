import Link from "next/link";
import { ExternalLink, GitBranch } from "lucide-react";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col justify-between border-y border-border-subtle py-6 transition-colors hover:border-accent/60 hover:bg-surface/60 sm:px-3">
      <div>
        <ProjectSchematic slug={project.slug} />

        <h2 className="font-mono text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
          {project.title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.tagline ?? project.description}
        </p>

        <p className="mt-4 font-mono text-[11px] text-muted">
          {project.technologies.slice(0, 3).join(" · ")}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle/60 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          ↗ CASE STUDY
        </Link>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <GitBranch className="h-3.5 w-3.5" />
            GitHub
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>
        )}
      </div>
    </article>
  );
}
