"use client";

import { Fragment, useState } from "react";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import type { InteractiveStage } from "@/data/projects";

type ProjectInspectorProps = {
  slug: string;
  stages: InteractiveStage[];
};

export function ProjectInspector({ slug, stages }: ProjectInspectorProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (stages.length === 0) {
    return null;
  }

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <section
      aria-label="Interactive system flow inspector"
      className="space-y-6"
    >
      {/* Figure Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 font-mono text-[11px] tracking-[0.2em]">
        <span className="text-accent">
          FIG. 01 {"//"} INTERACTIVE SYSTEM FLOW
        </span>
        <span className="text-muted">CLICK STAGE TO INSPECT TELEMETRY</span>
      </div>

      {/* Interactive Stage Stepper */}
      <div
        role="tablist"
        aria-label="System workflow stages"
        className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.16em]"
      >
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <Fragment key={stage.id}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-border-subtle">
                  →
                </span>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "font-semibold text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <span className={isActive ? "text-accent-warm" : "text-muted/70"}>
                  {stage.code}
                </span>{" "}
                <span>{stage.label}</span>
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

      {/* Synchronized Schematic + High-Contrast Telemetry Console */}
      <div className="grid grid-cols-1 gap-8 border-y border-border-subtle py-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Live Highlighted Schematic */}
        <div className="lg:col-span-6">
          <ProjectSchematic slug={slug} activeStageIndex={activeIndex} />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {activeStage.summary}
          </p>
        </div>

        {/* Right: Deterministic Dark Slate Telemetry Output */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="overflow-hidden border border-[#263531] bg-[#141918] text-[#E8F0ED] lg:col-span-6"
        >
          <div className="flex items-center justify-between border-b border-[#263531] bg-[#1B2321] px-4 py-2 font-mono text-[10px] tracking-[0.18em]">
            <span className="text-[#7FE3B3]">
              STAGE_{activeStage.code} {"//"} {activeStage.label}
            </span>
            <span className="text-[#7C938B]">DETERMINISTIC_LOG</span>
          </div>

          <div className="space-y-2 p-4 font-mono text-xs leading-relaxed">
            {activeStage.telemetry.map((line) => (
              <p
                key={line}
                className="break-words text-[#A7F3D0] first:text-[#7FE3B3] last:text-[#E8F0ED]"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
