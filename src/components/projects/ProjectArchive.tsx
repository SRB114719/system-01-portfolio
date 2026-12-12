"use client";

import { Fragment, useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectSpineShelf } from "@/components/projects/ProjectSpineShelf";

type FilterOption = "ALL" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "ALL",
  "Quality Engineering",
  "Data Engineering",
  "Other",
];

type ProjectArchiveProps = {
  publishedProjects: Project[];
};

export function ProjectArchive({ publishedProjects }: ProjectArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");

  const getCount = (filter: FilterOption) => {
    if (filter === "ALL") return publishedProjects.length;
    return publishedProjects.filter((project) => project.category === filter)
      .length;
  };

  const filteredProjects =
    activeFilter === "ALL"
      ? publishedProjects
      : publishedProjects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <div className="space-y-12">
      {/* Interactive Book / Dossier Spine Shelf */}
      <ProjectSpineShelf publishedProjects={publishedProjects} />

      {/* Slash-Separated Inline Category Filter Bar */}
      <div className="space-y-8">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-border-subtle py-3.5 font-mono text-xs tracking-[0.16em]"
        >
          {FILTER_OPTIONS.map((filter, idx) => {
            const isActive = activeFilter === filter;
            const count = getCount(filter);

            return (
              <Fragment key={filter}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-border-subtle">
                    /
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative pb-1 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? "font-semibold text-accent"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <span>{filter}</span>{" "}
                  <span className={isActive ? "text-accent-warm" : "text-muted/70"}>
                    [{count}]
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-accent"
                    />
                  )}
                </button>
              </Fragment>
            );
          })}
        </div>

        {/* Filtered Open Plates or Standby State */}
        {filteredProjects.length === 0 ? (
          <div className="space-y-2 border-y border-border-subtle py-8">
            <p className="font-mono text-xs font-semibold tracking-widest text-accent-warm">
              ● STANDBY {"//"} NO PUBLISHED MODULES IN{" "}
              {activeFilter.toUpperCase()} YET
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Modules in this domain are currently being documented and
              verified. Select another filter or return to{" "}
              <strong className="text-foreground">ALL</strong> to inspect active
              systems.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
