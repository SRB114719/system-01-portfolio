"use client";

import { useState } from "react";
import { Download, FileWarning, Printer } from "lucide-react";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

type TrackId = "qe" | "de" | "unified";

type ResumeTracksProps = {
  hasQePdf: boolean;
  hasDePdf: boolean;
};

const TRACKS: {
  id: TrackId;
  code: string;
  title: string;
  subtitle: string;
  fileName?: string;
  focusSummary: string;
  featuredCategories: string[];
}[] = [
  {
    id: "qe",
    code: "TRACK_01",
    title: "Quality Engineering",
    subtitle: "Test Automation · API & UI QA · Release Readiness",
    fileName: "shrau-qe-resume.pdf",
    focusSummary:
      "Emphasizes Playwright browser automation, Pytest API/integration suites, structured test case design, defect triage, and release-readiness verification.",
    featuredCategories: ["Quality Engineering", "Programming", "Web & Cloud"],
  },
  {
    id: "de",
    code: "TRACK_02",
    title: "Data Engineering",
    subtitle: "ETL Pipelines · SQLAlchemy · Data Validation & Modeling",
    fileName: "shrau-de-resume.pdf",
    focusSummary:
      "Emphasizes relational schema design, SQLAlchemy ORM modeling, repeatable ETL workflows, data validation rules, and Python/SQL tooling.",
    featuredCategories: ["Data Engineering", "Programming", "Tools & Security"],
  },
  {
    id: "unified",
    code: "TRACK_03",
    title: "Unified Engineering Overview",
    subtitle: "Combined Quality Engineering & Data Engineering Profile",
    focusSummary:
      "Complete snapshot combining verification-first software engineering, relational data systems, and full-stack web delivery.",
    featuredCategories: [
      "Programming",
      "Quality Engineering",
      "Data Engineering",
      "Web & Cloud",
      "Tools & Security",
    ],
  },
];

export function ResumeTracks({ hasQePdf, hasDePdf }: ResumeTracksProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId>("qe");

  const activeTrack =
    TRACKS.find((track) => track.id === selectedTrack) ?? TRACKS[0];

  const publishedProjects = projects.filter((project) => project.published);
  const relevantSkillGroups = skillGroups.filter((group) =>
    activeTrack.featuredCategories.includes(group.category)
  );

  const isPdfAvailable = (id: TrackId) => {
    if (id === "qe") return hasQePdf;
    if (id === "de") return hasDePdf;
    return false;
  };

  return (
    <div className="space-y-10">
      {/* Track Selector Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {TRACKS.map((track) => {
          const isSelected = track.id === selectedTrack;
          const pdfReady = isPdfAvailable(track.id);

          return (
            <div
              key={track.id}
              className={`flex flex-col justify-between border p-6 transition-colors ${
                isSelected
                  ? "border-accent bg-elevated"
                  : "border-border-subtle bg-surface hover:border-accent/50"
              }`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-accent-warm">{track.code}</span>
                  {isSelected && <span className="text-accent">SELECTED</span>}
                </div>

                <h2 className="font-mono text-lg font-semibold text-foreground">
                  {track.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-accent">
                  {track.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {track.focusSummary}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-border-subtle pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  className={`w-full border px-3.5 py-2 font-mono text-xs font-medium tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-border-subtle bg-background text-foreground hover:border-accent/60 hover:text-accent"
                  }`}
                >
                  {isSelected ? "Previewing Track" : "Preview This Track"}
                </button>

                {track.fileName &&
                  (pdfReady ? (
                    <a
                      href={`/resume/${track.fileName}`}
                      download={track.fileName}
                      className="inline-flex w-full items-center justify-center gap-2 border border-accent/60 bg-background px-3.5 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent/15"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download {track.fileName}
                    </a>
                  ) : (
                    <div className="flex items-start gap-2 border border-dashed border-accent-warm/50 bg-background px-3 py-2 font-mono text-[10px] leading-relaxed text-accent-warm">
                      <FileWarning className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        [ PDF PENDING UPLOAD — DROP {track.fileName} IN
                        public/resume/ ]
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Print / Save-as-PDF Resume Preview */}
      <section className="border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-5">
          <div>
            <p className="font-mono text-xs tracking-widest text-accent-warm">
              LIVE_PREVIEW {"//"} {activeTrack.title.toUpperCase()}
            </p>
            <h3 className="mt-1 font-mono text-xl font-semibold text-foreground">
              Shrau — Computer Engineering Student
            </h3>
            <p className="font-mono text-xs text-muted">
              {activeTrack.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent print:hidden"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>

        <div className="space-y-6">
          {/* Summary */}
          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold tracking-widest text-accent">
              SUMMARY
            </h4>
            <p className="text-sm leading-relaxed text-foreground/90">
              {activeTrack.focusSummary}
            </p>
          </div>

          {/* Skills */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold tracking-widest text-accent">
              CORE_SKILLS
            </h4>
            <div className="space-y-2.5 text-sm">
              {relevantSkillGroups.map((group) => (
                <div
                  key={group.id}
                  className="flex flex-col gap-1 sm:flex-row sm:gap-3"
                >
                  <span className="shrink-0 font-mono text-xs font-semibold text-accent-warm sm:w-44">
                    {group.category}:
                  </span>
                  <span className="text-foreground/90">
                    {group.skills.map((skill) => skill.name).join(" · ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="mb-3 font-mono text-xs font-semibold tracking-widest text-accent">
              SELECTED_PROJECTS
            </h4>
            <div className="space-y-4">
              {publishedProjects.map((project) => (
                <div
                  key={project.slug}
                  className="border border-border-subtle bg-background/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-sm font-semibold text-foreground">
                      {project.title}
                    </p>
                    <span className="font-mono text-[11px] text-muted">
                      {project.category} · {project.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">
                    {project.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-accent">
                    {project.technologies.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold tracking-widest text-accent">
              EDUCATION
            </h4>
            <p className="font-mono text-sm font-medium text-foreground">
              B.E. / B.Tech in Computer Engineering (In Progress)
            </p>
            <p className="text-sm text-muted">
              Focus areas: Software Engineering, Database Management Systems,
              Data Structures, Computer Networks, and Operating Systems.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
