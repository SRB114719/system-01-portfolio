import type { Metadata } from "next";
import { ProjectArchive } from "@/components/projects/ProjectArchive";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — SYSTEM / 01",
  description:
    "Interactive engineering exhibition covering Quality Engineering, Digital Forensics, and Full-Stack systems.",
};

export default function ProjectsPage() {
  const publishedProjects = projects.filter((project) => project.published);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 space-y-2 border-b border-border-subtle pb-7">
        <p className="font-mono text-xs tracking-[0.22em] text-accent">
          02 {"//"} ARCHIVE
        </p>
        <h1 className="font-pixel text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          SELECTED SYSTEMS
        </h1>
      </header>

      <ProjectArchive publishedProjects={publishedProjects} />
    </div>
  );
}
