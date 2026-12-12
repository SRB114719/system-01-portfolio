import Link from "next/link";
import { ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isCompleted = project.status === "Completed";

  return (
    <article className="group flex flex-col justify-between border-y border-border-subtle py-6 transition-colors hover:border-accent/60 hover:bg-surface/60 sm:px-3">
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
          <span className="text-muted uppercase">{project.category}</span>
          <span className={isCompleted ? "text-accent" : "text-accent-warm"}>
            ● {project.status.toUpperCase()}
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-mono text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
            {project.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <p className="font-mono text-[11px] leading-relaxed text-muted">
          {project.technologies.join(" · ")}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle/60 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          ↗ VIEW CASE STUDY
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
