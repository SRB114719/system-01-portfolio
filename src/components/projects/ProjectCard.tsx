import Link from "next/link";
import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isCompleted = project.status === "Completed";

  return (
    <article className="group flex flex-col justify-between border border-border-subtle bg-surface p-6 transition-colors hover:border-accent/60 hover:bg-elevated">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="border border-border-subtle bg-background px-2.5 py-0.5 text-muted">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-medium ${
              isCompleted
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-accent-warm/40 bg-accent-warm/10 text-accent-warm"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-accent" : "bg-accent-warm"
              }`}
            />
            {project.status}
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

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-border-subtle bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 rounded-sm font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          View Case Study
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm font-mono text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
