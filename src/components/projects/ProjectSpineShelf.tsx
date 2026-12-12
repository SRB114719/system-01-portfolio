"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, GitBranch, Plus } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectSpineShelfProps = {
  publishedProjects: Project[];
};

const SLOT_ID = "__new-module-slot__";
const SPINE_TILTS = ["-rotate-2", "rotate-0", "rotate-2", "-rotate-1"] as const;

export function ProjectSpineShelf({
  publishedProjects,
}: ProjectSpineShelfProps) {
  const orderedProjects = [...publishedProjects].sort((a, b) => {
    const order = ["checkoutguard", "dzap-forensics", "quarantinecare-ops"];
    const ai = order.indexOf(a.slug);
    const bi = order.indexOf(b.slug);
    if (ai === -1 && bi === -1) return 0;
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  const [selectedSlug, setSelectedSlug] = useState<string>(
    orderedProjects[0]?.slug ?? SLOT_ID
  );

  const selectedProject =
    orderedProjects.find((p) => p.slug === selectedSlug) ?? null;

  return (
    <section
      aria-label="Interactive project dossier spine shelf"
      className="border-y border-border-subtle py-7"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.18em]">
        <span className="text-accent-warm">
          DOSSIER_SHELF {"//"} SELECT_SPINE
        </span>
        <span className="text-muted">HOVER OR CLICK TO INSPECT</span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Typographic Book/Dossier Spines */}
        <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-start md:gap-3 lg:col-span-5">
          {orderedProjects.map((project, index) => {
            const isActive = selectedSlug === project.slug;
            const tiltClass = SPINE_TILTS[index % SPINE_TILTS.length];
            const code = String(index + 1).padStart(2, "0");

            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => setSelectedSlug(project.slug)}
                onMouseEnter={() => setSelectedSlug(project.slug)}
                onFocus={() => setSelectedSlug(project.slug)}
                aria-pressed={isActive}
                className={`group flex items-center justify-between border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:h-72 md:w-20 md:flex-col md:px-2 md:py-4 ${
                  isActive
                    ? "border-accent bg-elevated text-accent md:-translate-y-2 md:rotate-0"
                    : `border-border-subtle bg-surface text-foreground hover:border-accent/60 hover:bg-elevated/70 md:hover:-translate-y-1.5 ${tiltClass}`
                }`}
              >
                <span className="font-mono text-[10px] tracking-widest text-accent-warm">
                  {code}
                </span>

                <span className="font-pixel text-sm font-semibold tracking-wider uppercase md:rotate-180 md:[writing-mode:vertical-rl]">
                  {project.title}
                </span>

                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === "Completed"
                      ? "bg-accent"
                      : "bg-accent-warm"
                  }`}
                />
              </button>
            );
          })}

          {/* Open Slot Spine */}
          <button
            type="button"
            onClick={() => setSelectedSlug(SLOT_ID)}
            onMouseEnter={() => setSelectedSlug(SLOT_ID)}
            onFocus={() => setSelectedSlug(SLOT_ID)}
            aria-pressed={selectedSlug === SLOT_ID}
            className={`group flex items-center justify-between border border-dashed px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:h-64 md:w-16 md:flex-col md:px-2 md:py-4 ${
              selectedSlug === SLOT_ID
                ? "border-accent-warm bg-elevated text-accent-warm md:-translate-y-2"
                : "border-border-subtle bg-transparent text-muted hover:border-accent-warm/60 hover:text-foreground md:hover:-translate-y-1"
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px] tracking-widest md:rotate-180 md:[writing-mode:vertical-rl]">
              [ + NEW_MODULE // SLOT ]
            </span>
            <span className="font-mono text-[10px]">--</span>
          </button>
        </div>

        {/* Right: Open Hairline Dossier Preview Plate */}
        <div className="flex flex-col justify-between border-t border-border-subtle pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {selectedProject ? (
            <>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em]">
                  <span className="text-muted uppercase">
                    {selectedProject.category}
                  </span>
                  <span
                    className={
                      selectedProject.status === "Completed"
                        ? "text-accent"
                        : "text-accent-warm"
                    }
                  >
                    ● {selectedProject.status.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h2 className="font-pixel text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {selectedProject.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {selectedProject.problem ?? selectedProject.description}
                  </p>
                </div>

                <p className="font-mono text-xs leading-relaxed text-foreground/85">
                  {selectedProject.technologies.join(" · ")}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-4">
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  className="group relative pb-0.5 font-mono text-xs font-semibold tracking-widest text-accent transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>↗ OPEN CASE STUDY</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  />
                </Link>

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    Repository
                    <ExternalLink className="h-3 w-3 opacity-75" />
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="font-mono text-[11px] tracking-widest text-accent-warm">
                  ● RESERVE_SLOT {"//"} ACTIVE
                </span>
                <h2 className="font-pixel text-2xl font-bold tracking-tight text-foreground">
                  Next Engineering Module
                </h2>
                <p className="text-sm leading-relaxed text-muted">
                  Reserved for upcoming Data Engineering pipelines and Quality
                  Engineering automation frameworks. Any entry set to{" "}
                  <code className="font-mono text-xs text-accent">
                    published: true
                  </code>{" "}
                  in{" "}
                  <code className="font-mono text-xs text-foreground">
                    src/data/projects.ts
                  </code>{" "}
                  automatically mounts onto this shelf.
                </p>
              </div>
              <p className="border-t border-border-subtle pt-4 font-mono text-[11px] text-muted">
                STATUS: READY FOR DEPLOYMENT
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
