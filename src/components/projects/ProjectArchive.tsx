"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import type { Project, ProjectDomain } from "@/data/projects";

type FilterOption = "ALL" | ProjectDomain;

const FILTER_OPTIONS: FilterOption[] = [
  "ALL",
  "QA & BACKEND",
  "FORENSICS",
  "FULL STACK",
];

type ProjectArchiveProps = {
  publishedProjects: Project[];
};

export function ProjectArchive({ publishedProjects }: ProjectArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [hoveredSlug, setHoveredSlug] = useState<string>(
    publishedProjects[0]?.slug ?? ""
  );

  const filteredProjects =
    activeFilter === "ALL"
      ? publishedProjects
      : publishedProjects.filter((project) => project.domain === activeFilter);

  const activePreview =
    filteredProjects.find((project) => project.slug === hoveredSlug) ??
    filteredProjects[0] ??
    null;

  return (
    <div className="space-y-10">
      {/* Subtle Slash-Separated Domain Filter */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border-subtle pb-4 font-mono text-[11px] tracking-[0.18em]"
      >
        {FILTER_OPTIONS.map((filter, idx) => {
          const isActive = activeFilter === filter;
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
                className={`relative pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "font-semibold text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {filter}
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

      {/* Two-Column Editorial Split */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Oversized Numbered Project Index Rows */}
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {filteredProjects.map((project) => {
            const isSelected = activePreview?.slug === project.slug;
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onFocus={() => setHoveredSlug(project.slug)}
                className={`group flex flex-col justify-between gap-3 py-7 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:items-baseline sm:px-3 ${
                  isSelected ? "bg-surface/45" : "hover:bg-surface/35"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs tracking-[0.2em] ${
                      isSelected ? "text-accent" : "text-muted"
                    }`}
                  >
                    {project.index} /
                  </span>
                  <h2
                    className={`font-pixel text-2xl font-bold tracking-tight uppercase transition-colors sm:text-4xl ${
                      isSelected
                        ? "text-accent"
                        : "text-foreground group-hover:text-accent"
                    }`}
                  >
                    {project.title}
                  </h2>
                </div>

                <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] sm:justify-end">
                  <span className="text-muted">{project.domain}</span>
                  <span
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      isSelected
                        ? "translate-x-0.5 text-accent"
                        : "text-muted group-hover:translate-x-0.5 group-hover:text-accent"
                    }`}
                  >
                    ↗
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Right: Sticky Live Telemetry Viewport */}
        {activePreview && (
          <aside
            aria-label="Live project preview"
            className="lg:sticky lg:top-24"
          >
            <div className="relative p-5">
              {/* Crisp L-Shaped Registration Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 font-mono text-sm leading-none text-accent/80"
              >
                ┌
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 font-mono text-sm leading-none text-accent/80"
              >
                ┐
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 font-mono text-sm leading-none text-accent/80"
              >
                └
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 font-mono text-sm leading-none text-accent/80"
              >
                ┘
              </span>

              {/* Viewport Header */}
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-border-subtle pb-2.5 font-mono text-[10px] tracking-[0.2em]">
                <span className="text-accent">
                  FIG. 00 {"//"} LIVE PREVIEW
                </span>
                <span className="text-muted">
                  {activePreview.index} · {activePreview.year}
                </span>
              </div>

              {/* Live Architectural Schematic */}
              <div className="border-b border-border-subtle/70 pb-4">
                <ProjectSchematic slug={activePreview.slug} />
              </div>

              {/* 1-Line Editorial Thesis */}
              <p className="mt-4 font-serif text-lg italic leading-snug text-foreground/95">
                {activePreview.thesis}
              </p>

              {/* 3 Key-Value Telemetry Metrics */}
              <dl className="mt-5 divide-y divide-border-subtle/70 border-y border-border-subtle font-mono text-[11px]">
                {activePreview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-baseline justify-between gap-3 py-2.5"
                  >
                    <dt className="tracking-[0.16em] text-muted">
                      {metric.label}
                    </dt>
                    <dd className="text-right text-foreground">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Direct Handoff */}
              <div className="mt-5 flex items-center justify-between font-mono text-xs tracking-[0.18em]">
                <Link
                  href={`/projects/${activePreview.slug}`}
                  className="group relative pb-0.5 font-semibold text-accent transition-colors hover:text-foreground"
                >
                  <span>↗ OPEN CASE STUDY</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-accent"
                  />
                </Link>
                <span className="text-[10px] text-muted">
                  ● {activePreview.status.toUpperCase()}
                </span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
