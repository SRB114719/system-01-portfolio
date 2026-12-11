"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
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
    <div className="space-y-10">
      {/* Interactive Book / Dossier Spine Shelf */}
      <ProjectSpineShelf publishedProjects={publishedProjects} />

      {/* Category Filter Tabs */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            const count = getCount(filter);

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-xs tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "border-accent bg-elevated text-accent"
                    : "border-border-subtle bg-surface text-muted hover:border-accent/50 hover:text-foreground"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-accent/15 text-accent"
                      : "bg-background text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filtered Grid or Standby State */}
        {filteredProjects.length === 0 ? (
          <div className="flex flex-col items-start gap-3 border border-dashed border-border-subtle bg-surface p-8">
            <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-wider text-accent-warm">
              <Layers className="h-4 w-4" />
              <span>
                [ STANDBY {"//"} NO PUBLISHED MODULES IN{" "}
                {activeFilter.toUpperCase()} YET ]
              </span>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              Modules in this domain are currently being documented and
              verified. Select another filter or return to{" "}
              <strong className="text-foreground">ALL</strong> to inspect active
              systems.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
