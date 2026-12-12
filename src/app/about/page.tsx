import type { Metadata } from "next";
import Link from "next/link";
import { EngineerIdCard } from "@/components/about/EngineerIdCard";
import { experienceMilestones } from "@/data/experience";

export const metadata: Metadata = {
  title: "About — SYSTEM / 01",
  description:
    "About Shrau — Computer Engineering student focused on Quality Engineering, Data Engineering, and reliable software systems.",
};

const QUICK_SPECS = [
  { label: "FOCUS", value: "Quality Engineering / Data Engineering" },
  { label: "STACK", value: "Python · SQL · FastAPI · Playwright · Next.js" },
  { label: "BASE", value: "Mumbai, IN (19.07°N)" },
  { label: "STATUS", value: "● Open for internships & engineering roles" },
] as const;

export default function AboutPage() {
  const milestones = experienceMilestones.filter((item) => item.published);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Compact Header */}
      <header className="mb-12 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-[0.2em] text-accent-warm">
          04 {"//"} DOSSIER
        </p>
        <h1 className="font-pixel text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Shrau
        </h1>
        <p className="max-w-2xl font-serif text-xl italic leading-relaxed text-foreground/90 sm:text-2xl">
          Computer Engineering student building verification-first software and
          clean data pipelines. I care equally about automated rigor under the
          hood and sharp, restrained interfaces on top.
        </p>
      </header>

      {/* Two-Column Scannable Dossier */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left: Interactive Hover-Parallax & Click-Reactive ASCII ID Card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <EngineerIdCard />
        </aside>

        {/* Right: Crisp Spec Grid + Compact Milestone Timeline */}
        <div className="space-y-12 lg:col-span-8">
          {/* 4-Row Key-Value Spec Grid */}
          <section aria-label="Engineering specifications">
            <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-accent">
              01 {"//"} SPECS
            </p>
            <dl className="divide-y divide-border-subtle border-y border-border-subtle font-mono text-xs">
              {QUICK_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline"
                >
                  <dt className="tracking-[0.18em] text-muted sm:col-span-3">
                    {row.label}
                  </dt>
                  <dd className="text-foreground sm:col-span-9">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Compact Chronological Log */}
          <section className="space-y-6">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                02 {"//"} TIMELINE
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Chronological Log
              </h2>
            </div>

            <ol className="relative space-y-6 border-l border-border-subtle pl-6 sm:pl-8">
              {milestones.map((milestone) => {
                const isEducation = milestone.type === "Education";
                return (
                  <li
                    key={milestone.id}
                    className="relative border-b border-border-subtle/70 pb-6 last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-background sm:-left-[38px] ${
                        isEducation ? "bg-accent-warm" : "bg-accent"
                      }`}
                    />

                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em]">
                      <span
                        className={
                          isEducation ? "text-accent-warm" : "text-accent"
                        }
                      >
                        ● {milestone.type.toUpperCase()}
                      </span>
                      <span className="text-muted">{milestone.period}</span>
                    </div>

                    <h3 className="font-mono text-base font-semibold text-foreground">
                      {milestone.title}
                    </h3>
                    <p className="mb-2 font-mono text-[11px] text-muted">
                      {milestone.organization}
                    </p>

                    <p className="text-sm leading-relaxed text-muted">
                      {milestone.summary}
                    </p>

                    {milestone.technologies &&
                      milestone.technologies.length > 0 && (
                        <p className="mt-2.5 font-mono text-[11px] text-foreground/80">
                          {milestone.technologies.slice(0, 4).join(" · ")}
                        </p>
                      )}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Editorial Next Links */}
          <div className="flex flex-wrap items-center gap-6 border-t border-border-subtle pt-6 font-mono text-xs tracking-[0.18em]">
            <Link
              href="/projects"
              className="group relative pb-1 font-semibold text-accent transition-colors hover:text-foreground"
            >
              <span>↗ EXPLORE WORK</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-accent"
              />
            </Link>
            <Link
              href="/resume"
              className="group relative pb-1 text-foreground transition-colors hover:text-accent"
            >
              <span>↗ RESUME TRACKS</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
