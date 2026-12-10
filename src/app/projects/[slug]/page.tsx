import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { projects } from "@/data/projects";

type CaseStudyProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects
    .filter((project) => project.published)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && item.published);

  if (!project) {
    return {
      title: "Module Not Found — SYSTEM / 01",
    };
  }

  return {
    title: `${project.title} — SYSTEM / 01`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && item.published);

  if (!project) {
    notFound();
  }

  const isCompleted = project.status === "Completed";

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Top Back Link */}
      <div className="mb-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#8FA69E] transition-colors hover:text-[#7FE3B3]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Archive
        </Link>
      </div>

      {/* Header */}
      <header className="mb-10 space-y-5 border-b border-[#22332E] pb-8">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="rounded border border-[#22332E] bg-[#111917] px-2.5 py-1 text-[#8FA69E]">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-medium ${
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

        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="font-mono text-3xl font-semibold tracking-tight text-[#E6F0EC] sm:text-4xl">
            {project.title}
          </h1>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#7FE3B3]/60 bg-[#16221F] px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#7FE3B3] transition-colors hover:border-[#7FE3B3] hover:bg-[#7FE3B3]/15"
            >
              <GitBranch className="h-4 w-4" />
              View Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* Case Study Sections */}
      <div className="space-y-8">
        {/* 01 // OVERVIEW */}
        <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
          <h2 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
            01 {"//"} OVERVIEW
          </h2>
          <p className="text-base leading-relaxed text-[#E6F0EC]">
            {project.description}
          </p>
        </section>

        {/* 02 // PROBLEM_STATEMENT */}
        {project.problem && (
          <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
            <h2 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
              02 {"//"} PROBLEM_STATEMENT
            </h2>
            <p className="text-sm leading-relaxed text-[#8FA69E] sm:text-base">
              {project.problem}
            </p>
          </section>
        )}

        {/* 03 // OBJECTIVES */}
        {project.objectives && project.objectives.length > 0 && (
          <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
              03 {"//"} OBJECTIVES
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#E6F0EC] sm:text-base">
              {project.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7FE3B3]" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 04 // ARCHITECTURE & WORKFLOW */}
        {project.architecture && (
          <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
            <h2 className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
              04 {"//"} ARCHITECTURE &amp; WORKFLOW
            </h2>
            <p className="text-sm leading-relaxed text-[#8FA69E] sm:text-base">
              {project.architecture}
            </p>
          </section>
        )}

        {/* 05 // TECH_STACK */}
        <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
          <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
            05 {"//"} TECH_STACK
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#22332E] bg-[#16221F] px-3 py-1.5 font-mono text-xs text-[#7FE3B3]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 06 // IMPLEMENTATION & CHALLENGES */}
        {project.challenges && project.challenges.length > 0 && (
          <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
              06 {"//"} IMPLEMENTATION &amp; CHALLENGES
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#8FA69E] sm:text-base">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B041]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 07 // OUTCOMES */}
        {project.results && project.results.length > 0 && (
          <section className="rounded-lg border border-[#22332E] bg-[#111917] p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-[#F5B041]">
              07 {"//"} OUTCOMES
            </h2>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[#E6F0EC] sm:text-base">
              {project.results.map((result) => (
                <li key={result} className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7FE3B3]" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Bottom Back Link */}
      <div className="mt-12 border-t border-[#22332E] pt-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#7FE3B3] transition-colors hover:text-[#E6F0EC]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Archive
        </Link>
      </div>
    </article>
  );
}
