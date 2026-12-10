import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { HeroCanvasWrapper } from "@/components/3d/HeroCanvasWrapper";
import { BootSequence } from "@/components/animations/BootSequence";
import { WorkstationDesktop } from "@/components/navigation/WorkstationDesktop";
import { InteractiveTerminal } from "@/components/terminal/InteractiveTerminal";
import { projects } from "@/data/projects";

const ASCII_BANNER = ` ____  _  _  ____  ____  ____  __  __    /   ___  _ 
/ ___)( \\/ )/ ___)(_  _)(  __)(  \\/  )  /   / _ \\/ |
\\___ \\ )  / \\___ \\  )(   ) _)  )    (  /   ( (_) ) |
(____/(__/  (____/ (__) (____)(_/\\/\\_)/     \\___/|_|`;

export default function Home() {
  const featuredProjects = projects.filter(
    (project) => project.published && project.featured
  );

  return (
    <>
      <BootSequence />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#22332E]">
        {/* Dedicated background layer for Session 3 Three.js wireframe terrain */}
        <div
          id="hero-3d-canvas"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <HeroCanvasWrapper />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Column: ASCII Identity, Intro, CTAs */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22332E] bg-[#111917]/90 px-3 py-1 font-mono text-[11px] tracking-widest text-[#7FE3B3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7FE3B3]" />
              WORKSTATION // ACTIVE
            </div>

            <div className="max-w-full overflow-x-auto rounded-lg border border-[#22332E] bg-[#111917]/80 p-3.5 sm:p-4">
              <pre
                aria-label="SYSTEM / 01"
                className="font-mono text-[9px] leading-tight text-[#7FE3B3] sm:text-xs"
              >
                {ASCII_BANNER}
              </pre>
            </div>

            <div className="space-y-3">
              <h1 className="font-mono text-3xl font-semibold tracking-tight text-[#E6F0EC] sm:text-4xl lg:text-5xl">
                Hi, I&apos;m Shrau.
              </h1>
              <p className="font-mono text-base text-[#7FE3B3] sm:text-lg">
                I build. I test. I explore.
              </p>
              <p className="font-mono text-xs tracking-wide text-[#F5B041] sm:text-sm">
                Computer Engineering Student · Quality Engineering | Data
                Engineering
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#8FA69E] sm:text-lg">
                Turning ideas into reliable, scalable and well-tested solutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-md border border-[#7FE3B3] bg-[#7FE3B3]/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:bg-[#7FE3B3]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#22332E] bg-[#111917] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#E6F0EC] transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F] hover:text-[#7FE3B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
              >
                System Overview
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Terminal */}
          <div className="min-w-0 lg:col-span-5">
            <InteractiveTerminal />
          </div>
        </div>
      </section>

      {/* Optional Workstation Explorer */}
      <WorkstationDesktop />

      {/* Featured Modules Preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs tracking-widest text-[#F5B041]">
              01 {"//"} FEATURED_MODULES
            </p>
            <h2 className="font-mono text-xl font-semibold text-[#E6F0EC] sm:text-2xl">
              Selected Engineering Systems
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-[#7FE3B3] transition-colors hover:text-[#E6F0EC]"
          >
            VIEW FULL ARCHIVE
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <Link
            href="/projects"
            className="group flex flex-col items-start justify-between gap-4 rounded-lg border border-dashed border-[#22332E] bg-[#111917] p-6 transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F] sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-md border border-[#22332E] bg-[#16221F] p-2.5 text-[#F5B041]">
                <Layers className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#F5B041] sm:text-sm">
                  [ STANDBY {"//"} MODULES INITIALIZING — VIEW ARCHIVE ]
                </p>
                <p className="text-sm text-[#8FA69E]">
                  Featured case studies will appear here automatically once
                  published in the project registry.
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-[#7FE3B3] transition-transform group-hover:translate-x-0.5">
              OPEN /projects
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-[#22332E] bg-[#111917] p-6 transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#7FE3B3]">{project.category}</span>
                    <span className="rounded border border-[#22332E] bg-[#0B0F0E] px-2 py-0.5 text-[#F5B041]">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="font-mono text-lg font-semibold text-[#E6F0EC] group-hover:text-[#7FE3B3]">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#8FA69E]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[#22332E] bg-[#0B0F0E] px-2 py-0.5 font-mono text-[11px] text-[#8FA69E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
