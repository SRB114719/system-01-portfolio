import type { Metadata } from "next";
import { SkillsExplorer } from "@/components/skills/SkillsExplorer";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills — SYSTEM / 01",
  description:
    "Technical capabilities across Programming, Quality Engineering, Data Engineering, Web & Cloud, and Tools & Security.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-10 space-y-3 border-b border-[#22332E] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#F5B041]">
          03 {"//"} CAPABILITY_MATRIX
        </p>
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-[#E6F0EC] sm:text-4xl">
          Technical Skills &amp; Engineering Domains
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#8FA69E]">
          Organized by discipline rather than arbitrary scores. Hover or select
          any capability to inspect how I apply it across engineering projects.
        </p>
      </header>

      <SkillsExplorer groups={skillGroups} />
    </div>
  );
}
