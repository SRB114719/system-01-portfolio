import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Database, ShieldCheck } from "lucide-react";
import { experienceMilestones } from "@/data/experience";

export const metadata: Metadata = {
  title: "About — SYSTEM / 01",
  description:
    "About Shrau — Computer Engineering student focused on Quality Engineering, Data Engineering, and reliable software systems.",
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Verify Systematically",
    description:
      "Quality is built in, not bolted on. I design clear test cases, automated API/UI checks, and release gates that catch regressions early.",
  },
  {
    icon: Database,
    title: "Design for Data Integrity",
    description:
      "Reliable systems depend on clean schemas, explicit constraints, and repeatable validation pipelines that keep downstream data trustworthy.",
  },
  {
    icon: CheckCircle2,
    title: "Build with Clarity",
    description:
      "I favor readable architecture, strict typing, and well-scoped modules so software stays easy to reason about, debug, and evolve.",
  },
] as const;

export default function AboutPage() {
  const milestones = experienceMilestones.filter((item) => item.published);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="mb-12 space-y-3 border-b border-[#22332E] pb-8">
        <p className="font-mono text-xs tracking-widest text-[#F5B041]">
          04 {"//"} SYSTEM_OVERVIEW
        </p>
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-[#E6F0EC] sm:text-4xl">
          About Shrau
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[#8FA69E] sm:text-lg">
          I&apos;m a Computer Engineering student focused on{" "}
          <span className="text-[#E6F0EC]">Quality Engineering</span> and{" "}
          <span className="text-[#E6F0EC]">Data Engineering</span>. I enjoy
          building software systems that are not only functional, but also
          observable, rigorously tested, and backed by clean data models.
        </p>
      </header>

      {/* Engineering Philosophy */}
      <section className="mb-14 space-y-6">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-widest text-[#7FE3B3]">
            ENGINEERING_PHILOSOPHY
          </p>
          <h2 className="font-mono text-xl font-semibold text-[#E6F0EC]">
            How I Approach Systems
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-lg border border-[#22332E] bg-[#111917] p-6"
              >
                <div className="mb-4 inline-flex rounded-md border border-[#22332E] bg-[#16221F] p-2.5 text-[#7FE3B3]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-mono text-sm font-semibold text-[#E6F0EC]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#8FA69E]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vertical Milestone Timeline */}
      <section className="space-y-8">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-widest text-[#F5B041]">
            TIMELINE // MILESTONES
          </p>
          <h2 className="font-mono text-xl font-semibold text-[#E6F0EC]">
            Education &amp; Engineering Journey
          </h2>
        </div>

        <ol className="relative space-y-8 border-l border-[#22332E] pl-6 sm:pl-8">
          {milestones.map((milestone) => {
            const isEducation = milestone.type === "Education";
            return (
              <li key={milestone.id} className="relative">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0B0F0E] sm:-left-[39px] ${
                    isEducation ? "bg-[#F5B041]" : "bg-[#7FE3B3]"
                  }`}
                />

                <div className="rounded-lg border border-[#22332E] bg-[#111917] p-6 transition-colors hover:border-[#7FE3B3]/50">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span
                      className={`rounded border px-2.5 py-0.5 font-medium ${
                        isEducation
                          ? "border-[#F5B041]/40 bg-[#F5B041]/10 text-[#F5B041]"
                          : "border-[#7FE3B3]/40 bg-[#7FE3B3]/10 text-[#7FE3B3]"
                      }`}
                    >
                      {milestone.type}
                    </span>
                    <span className="text-[#8FA69E]">{milestone.period}</span>
                  </div>

                  <h3 className="font-mono text-lg font-semibold text-[#E6F0EC]">
                    {milestone.title}
                  </h3>
                  <p className="mb-3 font-mono text-xs text-[#8FA69E]">
                    {milestone.organization}
                    {milestone.location ? ` · ${milestone.location}` : ""}
                  </p>

                  <p className="mb-4 text-sm leading-relaxed text-[#E6F0EC]/90">
                    {milestone.summary}
                  </p>

                  {milestone.highlights.length > 0 && (
                    <ul className="mb-4 space-y-2 text-sm text-[#8FA69E]">
                      {milestone.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7FE3B3]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {milestone.technologies && milestone.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {milestone.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#22332E] bg-[#0B0F0E] px-2 py-0.5 font-mono text-[11px] text-[#8FA69E]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Next Actions */}
      <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-[#22332E] pt-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md border border-[#7FE3B3] bg-[#7FE3B3]/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7FE3B3] transition-colors hover:bg-[#7FE3B3]/25"
        >
          Explore Project Archive
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 rounded-md border border-[#22332E] bg-[#111917] px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-[#E6F0EC] transition-colors hover:border-[#7FE3B3]/60 hover:bg-[#16221F] hover:text-[#7FE3B3]"
        >
          Inspect Skills Matrix
        </Link>
      </div>
    </div>
  );
}
