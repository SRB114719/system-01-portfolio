import Link from "next/link";
import { ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isCompleted = project.status === "Completed";

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-[#22332E] bg-[#111917] p-6 transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="rounded border border-[#22332E] bg-[#0B0F0E] px-2.5 py-0.5 text-[#8FA69E]">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-medium ${
              isCompleted
                ? "border-[#7FE3B3]/40 bg-[#7FE3B3]/10 text-[#7FE3B3]"
                : "border-[#F5B041]/40 bg-[#F5B041]/10 text-[#F5B041]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-[#7FE3B3]" : "bg-[#F5B041]"
              }`}
            />
            {project.status}
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-mono text-lg font-semibold text-[#E6F0EC] transition-colors group-hover:text-[#7FE3B3]">
            {project.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#8FA69E]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#22332E] bg-[#0B0F0E] px-2 py-0.5 font-mono text-[11px] text-[#8FA69E]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#22332E] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:text-[#E6F0EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3] rounded-sm"
        >
          View Case Study
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8FA69E] transition-colors hover:text-[#E6F0EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3] rounded-sm"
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
