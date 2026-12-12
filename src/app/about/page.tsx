import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Paperclip } from "lucide-react";
import { experienceMilestones } from "@/data/experience";

export const metadata: Metadata = {
  title: "About — SYSTEM / 01",
  description:
    "About Shrau — Computer Engineering student focused on Quality Engineering, Data Engineering, and reliable software systems.",
};

const PILLARS = [
  {
    code: "01",
    title: "Verify Systematically",
    description:
      "Quality is built in, not bolted on. I design clear test cases, automated API/UI checks, and release gates that catch regressions early.",
  },
  {
    code: "02",
    title: "Design for Data Integrity",
    description:
      "Reliable systems depend on clean schemas, explicit constraints, and repeatable validation pipelines that keep downstream data trustworthy.",
  },
  {
    code: "03",
    title: "Build with Clarity",
    description:
      "I favor readable architecture, strict typing, and well-scoped modules so software stays easy to reason about, debug, and evolve.",
  },
] as const;

const SPECS = [
  { label: "HANDLE", value: "SHRAU // SYSTEM 01" },
  { label: "TRACK", value: "Quality & Data Engineering" },
  { label: "DEGREE", value: "Computer Engineering" },
  { label: "STACK", value: "Python · SQL · TypeScript · Next.js" },
  { label: "STATUS", value: "● OPEN FOR OPPORTUNITIES" },
] as const;

export default function AboutPage() {
  const milestones = experienceMilestones.filter((item) => item.published);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="mb-12 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-[0.2em] text-accent-warm">
          04 {"//"} SYSTEM_DOSSIER
        </p>
        <h1 className="font-pixel text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Engineer Profile &amp; Field Notes
        </h1>
        <p className="max-w-3xl font-serif text-xl italic text-muted sm:text-2xl">
          Where verification-first software engineering meets clean editorial
          craft.
        </p>
      </header>

      {/* Two-Column Studio Dossier Spread */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left Column: Registration-Mark Engineer ID Card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="group relative p-4">
            {/* Crisp L-Shaped Registration Marks (┌ ┐ └ ┘) */}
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

            {/* Top Pinned Metadata */}
            <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-muted">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Paperclip className="h-3 w-3 -rotate-12" />
                ID_CARD {"//"} 01
              </span>
              <span>ASCII_LINE</span>
            </div>

            {/* Portrait */}
            <div className="ascii-portrait-frame relative aspect-[2145/2760] w-full overflow-hidden">
              <Image
                src="/images/shrau-ascii.png"
                alt="ASCII portrait of Shrau"
                width={2145}
                height={2760}
                sizes="(max-width: 1024px) 80vw, 320px"
                className="ascii-portrait-img h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="ascii-portrait-tint pointer-events-none absolute inset-0"
              />
            </div>

            {/* Identity Block */}
            <div className="mt-4 space-y-3 border-t border-border-subtle pt-4">
              <div>
                <h2 className="font-pixel text-2xl font-bold text-foreground">
                  Shrau
                </h2>
                <p className="mt-0.5 font-mono text-[11px] tracking-wider text-accent">
                  Computer Engineering {"//"} Quality &amp; Data Engineering
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent-warm" />
                  Mumbai, IN
                </p>
              </div>

              {/* Quick System Specs */}
              <dl className="space-y-2 border-t border-border-subtle pt-3 font-mono text-[11px]">
                {SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="text-right text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>

        {/* Right Column: Open-Hairline Field Notes, Creative Corner & Chronological Log */}
        <div className="space-y-12 lg:col-span-8">
          {/* Engineering Approach */}
          <section className="space-y-6">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                SECTION_01 {"//"} FIELD_NOTES
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Engineering Approach
              </h2>
            </div>

            <p className="text-base leading-relaxed text-muted">
              I&apos;m a Computer Engineering student focused on{" "}
              <span className="font-medium text-foreground">
                Quality Engineering
              </span>{" "}
              and{" "}
              <span className="font-medium text-foreground">
                Data Engineering
              </span>
              . I enjoy building software systems that are not only functional,
              but also observable, rigorously tested, and backed by clean,
              predictable data models.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-t border-border-subtle pt-4"
                >
                  <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-accent-warm">
                    {pillar.code} {"//"} PRINCIPLE
                  </p>
                  <h3 className="mb-1.5 font-mono text-xs font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Creative Corner */}
          <section className="space-y-4">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent-warm">
                SECTION_02 {"//"} STUDIO_CRAFT
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Creative Corner
              </h2>
            </div>

            <div className="space-y-3 border-b border-border-subtle pb-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent">
                UI SYSTEMS / TYPOGRAPHY / INTERACTION
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Beyond test suites and relational schemas, I care deeply about
                visual craft — pairing utilitarian terminal interfaces, ASCII
                line-art dithering, and editorial typography so technical tools
                feel intentional and memorable rather than generic. Press{" "}
                <span className="font-mono text-xs text-accent">[I]</span>{" "}
                anywhere on this site to flip between dark workstation and
                archival drafting-paper mode.
              </p>
            </div>
          </section>

          {/* Chronological Log */}
          <section className="space-y-6">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                SECTION_03 {"//"} TIMELINE
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Chronological Log
              </h2>
            </div>

            <ol className="relative space-y-8 border-l border-border-subtle pl-6 sm:pl-8">
              {milestones.map((milestone) => {
                const isEducation = milestone.type === "Education";
                return (
                  <li
                    key={milestone.id}
                    className="relative border-b border-border-subtle/70 pb-7 last:border-b-0"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-background sm:-left-[38px] ${
                        isEducation ? "bg-accent-warm" : "bg-accent"
                      }`}
                    />

                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em]">
                      <span
                        className={
                          isEducation ? "text-accent-warm" : "text-accent"
                        }
                      >
                        ● {milestone.type.toUpperCase()}
                      </span>
                      <span className="text-muted">{milestone.period}</span>
                    </div>

                    <h3 className="font-mono text-base font-semibold text-foreground sm:text-lg">
                      {milestone.title}
                    </h3>
                    <p className="mb-3 font-mono text-xs text-muted">
                      {milestone.organization}
                      {milestone.location ? ` · ${milestone.location}` : ""}
                    </p>

                    <p className="mb-3 text-sm leading-relaxed text-foreground/90">
                      {milestone.summary}
                    </p>

                    {milestone.highlights.length > 0 && (
                      <ul className="mb-3 space-y-1.5 text-sm text-muted">
                        {milestone.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5"
                          >
                            <span className="font-mono text-xs text-accent">
                              —
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {milestone.technologies &&
                      milestone.technologies.length > 0 && (
                        <p className="pt-1 font-mono text-[11px] text-muted">
                          {milestone.technologies.join(" · ")}
                        </p>
                      )}
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Editorial Next Actions */}
          <div className="flex flex-wrap items-center gap-6 border-t border-border-subtle pt-8 font-mono text-xs tracking-[0.16em]">
            <Link
              href="/projects"
              className="group relative pb-1 font-semibold text-accent transition-colors hover:text-foreground"
            >
              <span>↗ EXPLORE PROJECT ARCHIVE</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-accent"
              />
            </Link>
            <Link
              href="/skills"
              className="group relative pb-1 text-foreground transition-colors hover:text-accent"
            >
              <span>↗ INSPECT SKILLS MATRIX</span>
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
