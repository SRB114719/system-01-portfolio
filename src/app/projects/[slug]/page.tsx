import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectInspector } from "@/components/projects/ProjectInspector";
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
    description: project.thesis,
  };
}

export default async function ProjectCaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const publishedProjects = projects.filter((item) => item.published);
  const currentIndex = publishedProjects.findIndex(
    (item) => item.slug === slug
  );

  if (currentIndex === -1) {
    notFound();
  }

  const project = publishedProjects[currentIndex];
  const nextProject =
    publishedProjects[(currentIndex + 1) % publishedProjects.length];

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Back Index Link */}
      <div className="mb-8">
        <Link
          href="/projects"
          className="font-mono text-xs tracking-[0.2em] text-muted transition-colors hover:text-accent"
        >
          ← 02 / ARCHIVE
        </Link>
      </div>

      {/* Monumental Editorial Header */}
      <header className="mb-14 space-y-6">
        <div className="space-y-4">
          <h1 className="font-pixel text-4xl leading-none font-bold tracking-tight text-foreground uppercase sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="max-w-3xl font-serif text-2xl italic leading-snug text-foreground/90 sm:text-3xl">
            {project.thesis}
          </p>
        </div>

        {/* 5-Column Hairline Metadata Strip */}
        <dl className="grid grid-cols-2 gap-6 border-y border-border-subtle py-5 font-mono text-xs sm:grid-cols-3 lg:grid-cols-5">
          <div>
            <dt className="mb-1 text-[10px] tracking-[0.2em] text-muted">
              INDEX
            </dt>
            <dd className="text-accent">
              {project.index} / {project.domain}
            </dd>
          </div>

          <div>
            <dt className="mb-1 text-[10px] tracking-[0.2em] text-muted">
              ROLE
            </dt>
            <dd className="text-foreground">{project.role}</dd>
          </div>

          <div>
            <dt className="mb-1 text-[10px] tracking-[0.2em] text-muted">
              YEAR
            </dt>
            <dd className="text-foreground">{project.year}</dd>
          </div>

          <div>
            <dt className="mb-1 text-[10px] tracking-[0.2em] text-muted">
              STACK
            </dt>
            <dd className="text-foreground">
              {project.technologies.slice(0, 3).join(" · ")}
            </dd>
          </div>

          <div>
            <dt className="mb-1 text-[10px] tracking-[0.2em] text-muted">
              SOURCE
            </dt>
            <dd>
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent transition-colors hover:text-foreground"
                >
                  ↗ GITHUB
                </a>
              ) : (
                <span className="text-muted">● {project.status.toUpperCase()}</span>
              )}
            </dd>
          </div>
        </dl>
      </header>

      {/* Exhibition Plates */}
      <div className="space-y-16">
        {/* FIG. 01 // INTERACTIVE SYSTEM FLOW */}
        <ProjectInspector
          slug={project.slug}
          stages={project.interactiveStages}
        />

        {/* FIG. 02 // ARCHITECTURAL PLATE */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[11px] tracking-[0.2em]">
            <span className="text-accent">
              FIG. 02 {"//"} ARCHITECTURE &amp; SCOPE
            </span>
            <span className="text-muted">SYSTEM PLATE</span>
          </div>

          <div className="border-b border-border-subtle pb-8">
            {project.image && (
              <div className="mb-6 overflow-hidden border border-border-subtle">
                <Image
                  src={project.image}
                  alt={`${project.title} architectural screenshot`}
                  width={1600}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}

            <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent-warm">
                  PROBLEM &amp; DESIGN
                </p>
                {project.problem && (
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {project.problem}
                  </p>
                )}
                {project.architecture && (
                  <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {project.architecture}
                  </p>
                )}
              </div>

              {project.objectives && project.objectives.length > 0 && (
                <div className="space-y-3 border-t border-border-subtle pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    CORE OBJECTIVES
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                    {project.objectives.map((objective, idx) => (
                      <li key={objective} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-accent">
                          0{idx + 1}
                        </span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <p className="mt-6 font-mono text-[11px] tracking-wider text-muted">
              CAP. 02 — System boundaries, typed domain contracts, and primary
              engineering objectives.
            </p>
          </div>
        </section>

        {/* FIG. 03 // VERIFICATION & OUTCOMES PLATE */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3 font-mono text-[11px] tracking-[0.2em]">
            <span className="text-accent">
              FIG. 03 {"//"} VERIFICATION &amp; OUTCOMES
            </span>
            <span className="text-muted">TELEMETRY PLATE</span>
          </div>

          <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-8 pt-2 lg:grid-cols-12">
            {/* Key Metrics */}
            <dl className="divide-y divide-border-subtle/70 font-mono text-xs lg:col-span-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline justify-between gap-3 py-3 first:pt-0"
                >
                  <dt className="text-[10px] tracking-[0.18em] text-muted">
                    {metric.label}
                  </dt>
                  <dd className="text-right text-accent">{metric.value}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-3 py-3">
                <dt className="text-[10px] tracking-[0.18em] text-muted">
                  FULL STACK
                </dt>
                <dd className="text-right text-foreground">
                  {project.technologies.join(" · ")}
                </dd>
              </div>
            </dl>

            {/* Challenges & Outcomes */}
            <div className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-5 sm:grid-cols-2 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {project.challenges && project.challenges.length > 0 && (
                <div className="space-y-3">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent-warm">
                    ENGINEERING CHALLENGES
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
                    {project.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-accent-warm">
                          —
                        </span>
                        <span>{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.results && project.results.length > 0 && (
                <div className="space-y-3">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-accent">
                    VERIFIED OUTCOMES
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                    {project.results.map((result) => (
                      <li key={result} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-accent">●</span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <p className="font-mono text-[11px] tracking-wider text-muted">
            CAP. 03 — Verification gates, implementation constraints, and
            delivered outcomes.
          </p>
        </section>
      </div>

      {/* Continuous Footer Handoff: NEXT MODULE -> */}
      <footer className="mt-16 border-t border-border-subtle pt-8">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex flex-col justify-between gap-3 py-4 transition-colors hover:bg-surface/40 sm:flex-row sm:items-end sm:px-3"
        >
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted">
              NEXT MODULE →
            </p>
            <p className="mt-2 font-pixel text-3xl font-bold tracking-tight text-foreground uppercase transition-colors group-hover:text-accent sm:text-5xl">
              {nextProject.index} / {nextProject.title}
            </p>
          </div>
          <span className="font-mono text-xs tracking-[0.18em] text-accent">
            {nextProject.domain} ↗
          </span>
        </Link>
      </footer>
    </article>
  );
}
