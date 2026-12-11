import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  MapPin,
  Paperclip,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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

const SPECS = [
  { label: "HANDLE", value: "SHRAU // SYSTEM 01" },
  { label: "TRACK", value: "Quality & Data Engineering" },
  { label: "DEGREE", value: "Computer Engineering" },
  { label: "STACK", value: "Python · SQL · TypeScript · Next.js" },
  { label: "STATUS", value: "OPEN FOR OPPORTUNITIES" },
] as const;

export default function AboutPage() {
  const milestones = experienceMilestones.filter((item) => item.published);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <header className="mb-12 space-y-3 border-b border-border-subtle pb-8">
        <p className="font-mono text-xs tracking-widest text-accent-warm">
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
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Column: Paperclip-Pinned Engineer ID Card */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="relative border border-border-subtle bg-surface p-5 shadow-sm">
            {/* Paperclip Pin Accent */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 right-6 inline-flex items-center gap-1 border border-border-subtle bg-elevated px-2.5 py-1 font-mono text-[10px] tracking-widest text-accent-warm"
            >
              <Paperclip className="h-3.5 w-3.5 -rotate-12" />
              ID_CARD // 01
            </div>

            {/* Portrait */}
            <div className="ascii-portrait-frame relative mt-2 aspect-[2145/2760] w-full overflow-hidden border border-border-subtle">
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

        {/* Right Column: Field Notes, Creative Corner & Chronological Log */}
        <div className="space-y-12 lg:col-span-8">
          {/* Engineering Approach */}
          <section className="space-y-5">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-widest text-accent">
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="border border-border-subtle bg-surface p-5"
                  >
                    <div className="mb-3 inline-flex border border-border-subtle bg-elevated p-2 text-accent">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mb-1.5 font-mono text-xs font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Creative Corner */}
          <section className="space-y-4">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-widest text-accent-warm">
                SECTION_02 {"//"} STUDIO_CRAFT
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Creative Corner
              </h2>
            </div>

            <div className="border border-border-subtle bg-surface p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs text-accent">
                <Sparkles className="h-4 w-4" />
                <span>UI SYSTEMS · TYPOGRAPHY · INTERACTION</span>
              </div>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Beyond test suites and relational schemas, I care deeply about
                visual craft — pairing utilitarian terminal interfaces, ASCII
                dithering, and editorial typography so technical tools feel
                intentional and memorable rather than generic. Press{" "}
                <kbd className="border border-border-subtle bg-background px-1.5 py-0.5 font-mono text-xs text-accent-warm">
                  I
                </kbd>{" "}
                anywhere on this site to flip between dark workstation and
                archival drafting-paper mode.
              </p>
            </div>
          </section>

          {/* Chronological Log */}
          <section className="space-y-6">
            <div className="border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] tracking-widest text-accent">
                SECTION_03 {"//"} TIMELINE
              </p>
              <h2 className="mt-1 font-serif text-3xl italic text-foreground">
                Chronological Log
              </h2>
            </div>

            <ol className="relative space-y-6 border-l border-border-subtle pl-6 sm:pl-8">
              {milestones.map((milestone) => {
                const isEducation = milestone.type === "Education";
                return (
                  <li key={milestone.id} className="relative">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-background sm:-left-[39px] ${
                        isEducation ? "bg-accent-warm" : "bg-accent"
                      }`}
                    />

                    <div className="border border-border-subtle bg-surface p-5 transition-colors hover:border-accent/60 sm:p-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <span
                          className={`border px-2.5 py-0.5 font-medium ${
                            isEducation
                              ? "border-accent-warm/40 bg-accent-warm/10 text-accent-warm"
                              : "border-accent/40 bg-accent/10 text-accent"
                          }`}
                        >
                          {milestone.type}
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

                      <p className="mb-4 text-sm leading-relaxed text-foreground/90">
                        {milestone.summary}
                      </p>

                      {milestone.highlights.length > 0 && (
                        <ul className="mb-4 space-y-2 text-sm text-muted">
                          {milestone.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {milestone.technologies &&
                        milestone.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {milestone.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-border-subtle bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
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
          <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-accent bg-accent/15 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-accent transition-colors hover:bg-accent/25"
            >
              Explore Project Archive
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 border border-border-subtle bg-surface px-5 py-2.5 font-mono text-xs font-medium tracking-wider text-foreground transition-colors hover:border-accent/60 hover:bg-elevated hover:text-accent"
            >
              Inspect Skills Matrix
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
