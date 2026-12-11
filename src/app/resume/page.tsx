import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { ResumeTracks } from "@/components/resume/ResumeTracks";

export const metadata: Metadata = {
  title: "Resume — SYSTEM / 01",
  description:
    "Role-targeted Quality Engineering and Data Engineering resume tracks and print-ready preview.",
};

export default function ResumePage() {
  const resumeDir = path.join(process.cwd(), "public", "resume");
  const hasQePdf = fs.existsSync(path.join(resumeDir, "shrau-qe-resume.pdf"));
  const hasDePdf = fs.existsSync(path.join(resumeDir, "shrau-de-resume.pdf"));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-widest text-accent-warm">
          05 {"//"} RESUME_TRACKS
        </p>
        <h1 className="font-pixel text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Resume &amp; Role Tracks
        </h1>
        <p className="max-w-2xl font-serif text-lg italic text-muted sm:text-xl">
          Select a Quality Engineering, Data Engineering, or Unified overview
          track below, or print/save the live summary directly as a PDF.
        </p>
      </header>

      <ResumeTracks hasQePdf={hasQePdf} hasDePdf={hasDePdf} />
    </div>
  );
}
