import type { Metadata } from "next";
import { ProjectArchive } from "@/components/projects/ProjectArchive";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — SYSTEM / 01",
  description:
    "Engineering project archive covering Quality Engineering, Data Engineering, and applied systems.",
};

export default function ProjectsPage() {
  const publishedProjects = projects.filter((project) => project.published);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-widest text-accent-warm">
          02 {"//"} PROJECT_ARCHIVE
        </p>
        <h1 className="font-pixel text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Engineering Systems &amp; Case Studies
        </h1>
        <p className="max-w-2xl font-serif text-lg italic text-muted sm:text-xl">
          Published systems and active builds focused on verification,
          reliability, structured data workflows, and practical engineering.
        </p>
      </header>

      <ProjectArchive publishedProjects={publishedProjects} />
    </div>
  );
}
