"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  FileText,
  FolderOpen,
  Minus,
  ScrollText,
  Terminal,
  X,
} from "lucide-react";

type DesktopModule = {
  id: string;
  fileName: string;
  label: string;
  route: string;
  type: string;
  summary: string;
  highlights: string[];
  icon: "about" | "projects" | "skills" | "resume" | "contact";
};

const DESKTOP_MODULES: DesktopModule[] = [
  {
    id: "about",
    fileName: "ABOUT.txt",
    label: "System Overview",
    route: "/about",
    type: "TEXT // PROFILE",
    summary:
      "Computer Engineering student focused on Quality Engineering, Data Engineering, and verification-first software systems.",
    highlights: [
      "Engineering philosophy: Verify Systematically, Design for Data Integrity, Build with Clarity",
      "Chronological timeline covering education and applied systems projects",
    ],
    icon: "about",
  },
  {
    id: "projects",
    fileName: "PROJECTS/",
    label: "Project Archive",
    route: "/projects",
    type: "DIR // CASE_STUDIES",
    summary:
      "Filterable archive of published engineering systems with structured technical case studies.",
    highlights: [
      "QuarantineCare Ops — Multi-role clinical triage workflow (Next.js, TypeScript)",
      "DZap Forensics — Digital forensics recovery & NIST SP 800-88 sanitization",
      "CheckoutGuard — FastAPI + Pytest + Playwright release-readiness platform",
    ],
    icon: "projects",
  },
  {
    id: "skills",
    fileName: "SKILLS.exe",
    label: "Capability Matrix",
    route: "/skills",
    type: "BIN // CAPABILITIES",
    summary:
      "Interactive technical matrix across 5 core domains with practical engineering context.",
    highlights: [
      "Programming, Quality Engineering, Data Engineering, Web & Cloud, Tools & Security",
      "Hover or click any skill to inspect real usage context",
    ],
    icon: "skills",
  },
  {
    id: "resume",
    fileName: "RESUME.pdf",
    label: "Resume Tracks",
    route: "/resume",
    type: "DOC // TRACKS",
    summary:
      "Role-targeted Quality Engineering and Data Engineering resume tracks with print/save-as-PDF preview.",
    highlights: [
      "Dedicated Quality Engineering and Data Engineering focus views",
      "Clean print-ready summary view with automatic PDF download detection",
    ],
    icon: "resume",
  },
  {
    id: "contact",
    fileName: "CONTACT.sh",
    label: "Comm Terminal",
    route: "/contact",
    type: "SCRIPT // COMMS",
    summary:
      "Direct channels for engineering opportunities, collaborations, and technical discussions.",
    highlights: [
      "GitHub profile link, LinkedIn slot, one-click email copy",
      "Client-validated quick message composer with mailto handoff",
    ],
    icon: "contact",
  },
];

function ModuleIcon({ icon }: { icon: DesktopModule["icon"] }) {
  switch (icon) {
    case "about":
      return <FileText className="h-5 w-5" />;
    case "projects":
      return <FolderOpen className="h-5 w-5" />;
    case "skills":
      return <Cpu className="h-5 w-5" />;
    case "resume":
      return <ScrollText className="h-5 w-5" />;
    case "contact":
      return <Terminal className="h-5 w-5" />;
  }
}

export function WorkstationDesktop() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [minimized, setMinimized] = useState(false);

  const activeModule =
    DESKTOP_MODULES.find((module) => module.id === activeId) ?? null;

  useEffect(() => {
    if (!activeId || minimized) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveId(null);
        setMinimized(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId, minimized]);

  const handleSelect = (id: string) => {
    if (activeId === id && !minimized) {
      setMinimized(true);
      return;
    }
    setActiveId(id);
    setMinimized(false);
  };

  return (
    <section
      aria-label="Workstation explorer"
      className="border-b border-[#22332E] bg-[#0B0F0E]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="font-mono text-xs tracking-widest text-[#7FE3B3]">
              WORKSTATION_EXPLORER {"//"} OPTIONAL_MODE
            </p>
            <p className="text-sm text-[#8FA69E]">
              Click any system module below for a quick preview, or use the top
              navigation bar at any time.
            </p>
          </div>
          {activeModule && minimized && (
            <button
              type="button"
              onClick={() => setMinimized(false)}
              className="rounded border border-[#7FE3B3]/50 bg-[#16221F] px-3 py-1 font-mono text-[11px] text-[#7FE3B3] transition-colors hover:border-[#7FE3B3]"
            >
              RESTORE: {activeModule.fileName}
            </button>
          )}
        </div>

        {/* Desktop Icon Dock */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {DESKTOP_MODULES.map((mod) => {
            const isActive = activeId === mod.id && !minimized;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelect(mod.id)}
                aria-expanded={isActive}
                className={`group flex flex-col items-start gap-2.5 rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3] ${
                  isActive
                    ? "border-[#7FE3B3] bg-[#16221F]"
                    : "border-[#22332E] bg-[#111917] hover:border-[#7FE3B3]/60 hover:bg-[#16221F]/70"
                }`}
              >
                <div
                  className={`rounded-md border p-2 transition-colors ${
                    isActive
                      ? "border-[#7FE3B3]/50 bg-[#0B0F0E] text-[#7FE3B3]"
                      : "border-[#22332E] bg-[#0B0F0E] text-[#8FA69E] group-hover:text-[#7FE3B3]"
                  }`}
                >
                  <ModuleIcon icon={mod.icon} />
                </div>
                <div className="space-y-0.5">
                  <p className="font-mono text-xs font-semibold text-[#E6F0EC] group-hover:text-[#7FE3B3]">
                    {mod.fileName}
                  </p>
                  <p className="font-mono text-[10px] tracking-wider text-[#8FA69E]">
                    {mod.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Lightweight Preview Window */}
        {activeModule && !minimized && (
          <div
            role="region"
            aria-label={`${activeModule.fileName} preview`}
            className="mt-5 overflow-hidden rounded-lg border border-[#7FE3B3]/40 bg-[#111917] shadow-xl"
          >
            {/* Window Bar */}
            <div className="flex items-center justify-between border-b border-[#22332E] bg-[#16221F] px-4 py-2.5">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="text-[#7FE3B3]">{activeModule.fileName}</span>
                <span className="hidden text-[#22332E] sm:inline">|</span>
                <span className="hidden text-[11px] text-[#F5B041] sm:inline">
                  {activeModule.type}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label={`Minimize ${activeModule.fileName} preview`}
                  className="rounded border border-[#22332E] bg-[#0B0F0E] p-1 text-[#8FA69E] transition-colors hover:border-[#F5B041]/60 hover:text-[#F5B041] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(null);
                    setMinimized(false);
                  }}
                  aria-label={`Close ${activeModule.fileName} preview`}
                  className="rounded border border-[#22332E] bg-[#0B0F0E] p-1 text-[#8FA69E] transition-colors hover:border-[#7FE3B3]/60 hover:text-[#E6F0EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Window Body */}
            <div className="flex flex-col justify-between gap-6 p-5 sm:flex-row sm:items-end sm:p-6">
              <div className="space-y-3">
                <p className="max-w-2xl text-sm leading-relaxed text-[#E6F0EC]">
                  {activeModule.summary}
                </p>
                <ul className="space-y-1.5 text-xs text-[#8FA69E] sm:text-sm">
                  {activeModule.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7FE3B3]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={activeModule.route}
                className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#7FE3B3] bg-[#7FE3B3]/15 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:bg-[#7FE3B3]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FE3B3]"
              >
                [ OPEN FULL MODULE
                <ArrowRight className="h-3.5 w-3.5" />]
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
