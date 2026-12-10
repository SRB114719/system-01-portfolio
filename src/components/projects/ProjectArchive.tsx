"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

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
    <div className="space-y-8">
      {/* Category Filter Tabs */}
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
              className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 font-mono text-xs tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3] ${
                isActive
                  ? "border-[#7FE3B3] bg-[#16221F] text-[#7FE3B3]"
                  : "border-[#22332E] bg-[#111917] text-[#8FA69E] hover:border-[#7FE3B3]/50 hover:text-[#E6F0EC]"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-[#7FE3B3]/15 text-[#7FE3B3]"
                    : "bg-[#0B0F0E] text-[#8FA69E]"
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
        <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-[#22332E] bg-[#111917] p-8">
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-wider text-[#F5B041]">
            <Layers className="h-4 w-4" />
            <span>
              [ STANDBY {"//"} NO PUBLISHED MODULES IN {activeFilter.toUpperCase()} YET ]
            </span>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#8FA69E]">
            Modules in this domain are currently being documented and verified.
            Select another filter or return to <strong className="text-[#E6F0EC]">ALL</strong> to inspect active systems.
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
  );
}
